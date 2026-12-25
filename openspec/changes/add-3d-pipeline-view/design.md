# Design

## Context

See `proposal.md` for the motivation and `specs/pipeline-3d-view/spec.md` for the required behaviour.

Current state that shapes the approach:

- **Stack:** Gatsby 5.14, React 18.2, Tailwind 4, TypeScript, deployed on Netlify (Node 18). All content comes from one Decap CMS markdown file read with `useStaticQuery`.
- **Views:** `src/pages/index.tsx` holds a `view` state (`"default" | "terminal" | "workflow"`) that starts as `"default"`. This means only the default view is rendered on the server. The workflow view is hidden below `lg` with CSS, and the default content is shown there instead.
- **Workflow view:** `src/components/core/workflow-view.tsx` defines `NODES` (key, label, command, icon, iconColor, x, y, trigger), `EDGES`, `PARENT`, `litEdges()`, the `seen` set, and a `<dialog>` with `renderSection()`, the INPUT side panel and prev/next buttons. All of this sits inside one component.
- **Webpack aliases:** `gatsby-node.ts` aliases only `@/components` and `@/lib/utils`, while `tsconfig.json` maps `@/*`. A new `@/lib/<file>` import would type-check and then fail to build.
- **Theme:** zinc background `oklch(0.145 0.005 285)`, primary green `#4ade80`, secondary yellow, Source Code Pro font, and an animated dashed wire (`.wf-wire`) that respects `prefers-reduced-motion`.

## Goals / Non-Goals

**Goals:**
- One graph definition and one section dialog, shared by the 2D and 3D views.
- Everything in the scene is generated in code: no GLB models, textures or Blender work in this change.
- The 3D code is a separate, lazily loaded chunk. The default page's HTML and first load are unchanged.
- 60 fps on a mid-range laptop with integrated graphics, with graceful downgrade below that.

**Non-Goals:**
- A mobile or touch-first 3D layout (narrow screens keep the default view).
- 3D GitHub skyline, live Spotify node, sound.
- Free roaming (WASD/fly controls). The camera is driven by node selection and the tour, with limited orbiting.
- Making 3D the default landing view. This change only makes it available.
- Changing the workflow view's look or behaviour.

## Decisions

### 1. React Three Fiber v8 rather than plain three.js
Use `@react-three/fiber@^8` with `@react-three/drei@^9` and `@react-three/postprocessing@^2`.
- **Why:** the scene has to work alongside React state (`seen`, `selected`, the dialog) and the existing React section components. R3F keeps all of this in one React tree, and drei provides `CameraControls`, `Text`, `useProgress`, `PerformanceMonitor` and `Instances`.
- **Why v8:** fiber 8.18 requires `react >=18 <19`. Fiber v9 needs React 19, and Gatsby 5 is built for React 18.
- **Alternative:** plain three.js in a `useEffect`. Rejected because the React ↔ scene syncing would have to be written by hand, with no real size saving once controls and text are added.

### 2. Shared graph module and dialog
- `src/lib/workflow-graph.ts`: `NodeKey`, `FlowNode`, `NODES`, `EDGES`, `PARENT`, `nodeByKey`, `litEdges()`, `pathTo(key)`. Each node keeps its 2D `x, y` and gains a 3D `position: [x, y, z]`. The 3D positions are derived from the 2D layout (`x/100`, `-y/100`, plus a small z offset per column for depth), so both views keep the same shape.
- `src/components/core/section-dialog.tsx`: the `<dialog>`, `renderSection()`, the INPUT side panel and prev/next buttons, taken out of `workflow-view.tsx`. It is controlled through props (`selected`, `onSelect`, `onClose`) and keeps the native `showModal()` behaviour. It takes an optional `onNext` override so the tour can hook into the next button.
- `src/components/core/use-workflow-progress.ts`: `selected`, `seen` and the `open/close` handlers, shared by both views.
- **Why:** this meets the spec's "cannot drift apart" requirement, and the 3D view gets the CMS content, accessibility and focus handling of the dialog for free.

### 3. Lazy loading and SSR safety
- `index.tsx` renders `<SceneView>` through `React.lazy(() => import("@/components/three/scene-view"))` inside `<Suspense fallback={<BootLog />}>`, and only when `view === "3d"`. Since `view` starts as `"default"`, the server never renders it.
- In `gatsby-node.ts`, for the `build-html` and `develop-html` stages, add a `loaders.null()` rule for `/node_modules\/(three|@react-three|three-stdlib|troika-.*|camera-controls|postprocessing|maath)\//`. These packages read `window`/`self` when imported, which breaks Gatsby's HTML build. Nulling them is safe because the scene never renders on the server.
- Widen the alias to `"@/lib": path.resolve(__dirname, "src/lib")` (this still covers `@/lib/utils`).
- **Alternative:** `@loadable/component`. Rejected because `React.lazy` is enough for a component that only renders on the client.

### 4. Choosing the view: capability checks and fallbacks
- A small, eagerly loaded `src/lib/webgl.ts` (`hasWebGL()`) tests for a WebGL2 or WebGL context once after mount. The 3D toolbar button renders only when this returns true, and with `hidden lg:inline-flex`, the same as the workflow button.
- Below `lg`, CSS shows the default content instead of the scene, the same approach the workflow view uses. To avoid running a hidden canvas, a `matchMedia('(min-width: 1024px)')` hook also prevents `<SceneView>` from mounting when the screen is narrow.
- An error boundary around the lazy scene, plus a `webglcontextlost` listener, calls `setView("default")`.

### 5. Scene composition (`src/components/three/`)
- `scene-view.tsx`: `<Canvas dpr={[1, 1.5]} gl={{ antialias: true }} camera={{ fov: 40 }}>`, background and fog in the theme's zinc, `<PerformanceMonitor>` (drops bloom and lowers dpr when slow), the HTML overlay (counter, Execute/Stop button, hints), and an accessible node list.
- `floor.tsx`: a dot-grid plane done with a small shader that matches the workflow canvas's `radial-gradient` dots, fading into the fog.
- `graph-node.tsx`: a rounded box (drei `RoundedBox`). The trigger node gets a pill-shaped side to match its 2D shape. The emissive colour is the node's `iconColor`, and the label uses drei `<Text>` in self-hosted Source Code Pro. The node has idle, hovered, focused, selected, seen and executing states, with spring-eased scale and emissive changes.
- `wire.tsx`: a `TubeGeometry` along a `CubicBezierCurve3` built from the same control-point rule as the 2D `edgePath()`. The base is grey, and the lit path uses a dash shader that moves along the tube's UV, recreating `.wf-wire`.
- `packets.tsx`: one `InstancedMesh` of small boxes (cardboard colour, with a green emissive tag stripe). Each instance has an edge index and a `t` value, advanced in `useFrame`. One draw call covers all packets.
- `rfid-gate.tsx`: a thin arch at the Projects node's input. Its emissive and ring scale pulse when a packet's `t` crosses the threshold on edges that end at `projects`.
- `camera-rig.tsx`: drei `<CameraControls>` with limited polar/azimuth angles and distance. `focus(key)` calls `setLookAt(...)` with a smooth transition, or with `false` when the visitor prefers reduced motion. It also provides `overview()` and `follow(curve, t)` for the tour.
- `effects.tsx`: `EffectComposer` with Bloom (luminance threshold set so only emissive parts glow) and a light vignette.

### 6. Talking to the DOM, and accessibility
- Node selection goes through `use-workflow-progress`. The scene's `onClick` and the HTML node list both call the same `open(key)`.
- Keyboard: a visually hidden but focusable `<ul>` of `<button>`s ("Open Projects", …) sits above the canvas in workflow order. On focus it calls `setFocused(key)` so the scene highlights the node, and Enter/Space calls `open(key)`. This gives correct tab order and screen-reader names without putting DOM elements in 3D space.
- The canvas gets `aria-hidden="true"`. All meaning lives in the HTML.

### 7. Guided tour as a small state machine
`use-tour.ts` has the states `idle → travelling(edgeFrom, edgeTo) → showing(key) → travelling … → done`.
- `travelling`: a dedicated tour packet moves along `pathTo` order (the workflow order in `NODES`). The camera calls `follow()` every frame, and the move takes about 1.2 s per edge.
- `showing`: open the dialog, wait for the visitor (next button → advance, close/Escape → stop).
- With reduced motion, skip `travelling` and step straight from one dialog to the next.
- Clicking any node or the Stop button sends `stop`.

### 8. Frame-loop control
Use `frameloop="always"` while idle and visible. When the dialog is open, or `document.visibilityState === "hidden"`, call `setFrameloop("never")`, and switch back to `"always"` afterwards. With reduced motion, use `"demand"` and call `invalidate()` on state changes.

### 9. Loading state
`BootLog` is a plain DOM component that is not in the lazy chunk, so it can render as the Suspense fallback. It prints lines such as `$ ./boot-pipeline.sh`, `loading renderer… ok`, `compiling shaders… ok`, with a `[████░░░░] 48%` bar. Inside the scene, drei `useProgress` drives the bar, which covers the font and any shader compilation. The overlay fades out on the first rendered frame.

### 10. Finale
When `seen.size === NODES.length` and the dialog closes, all edges are marked lit, packets speed up briefly, and the camera calls `focus("hello")`. Then the Say hello node pulses. With reduced motion this is a cut plus a static lit state.

## Risks / Trade-offs

- **[Bundle size]** three.js, fiber, drei and postprocessing come to a few hundred KB gzipped → kept out of the main chunk by lazy loading, drei imported per module, and the chunk size checked in `public/` after the build.
- **[Gatsby HTML build breaks on browser-only modules]** → null-loader rule, plus `npm run build` locally and a Netlify branch deploy before merging.
- **[3D text legibility]** → only short labels are in 3D, and all paragraphs stay in the HTML dialog.
- **[Motion sickness or disorientation]** → limited orbiting, short smooth camera moves, cuts for reduced motion, and an always-visible `exit`.
- **[Weak GPUs]** → `PerformanceMonitor` turns off bloom and lowers dpr, and instancing keeps draw calls low (about 30 meshes in total).
- **[Refactor regresses the workflow view]** → land the refactor as its own group and check the workflow view by hand (nodes, lit path, counter, dialog prev/next) before starting on the 3D work.
- **[React.lazy plus Suspense under Gatsby 5 SSR]** → never rendered on the server, because the view state starts as `"default"`.
- **[No automated test setup in the repo]** → verification relies on `npm run typecheck`, `npm run build`, and checks in the browser with `gatsby develop`. Each task in `tasks.md` names the check it needs.

## Migration Plan

- This only adds a view, so there's no data migration. Deploy through the usual Netlify build, and check the branch deploy before merging.
- Rollback: remove the 3D toolbar button, or revert the merge. The shared-module refactor can stay, because it doesn't change behaviour.

## Open Questions

- Exact 3D depth offsets, bloom strength and tour timing. These are visual tuning choices to settle in the browser, and they don't change the specs or tasks.
- Toolbar button label (`3d`, `▲ 3d` or a `Box` icon). This is a cosmetic choice, made during implementation.
