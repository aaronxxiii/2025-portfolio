# Tasks

## 1. Shared graph and dialog refactor (no visible change)

- [x] 1.1 Widen the webpack alias in `gatsby-node.ts` from `@/lib/utils` to `@/lib`, and verify that `npm run typecheck` and `npm run build` still pass
- [x] 1.2 Move `NodeKey`, `FlowNode`, `NODES`, `EDGES`, `PARENT`, `nodeByKey` and `litEdges()` into `src/lib/workflow-graph.ts`, add `pathTo(key)` and a 3D `position` for each node, and verify that `npm run typecheck` passes with `workflow-view.tsx` importing from it
- [x] 1.3 Move `selected`/`seen`/`open`/`close` state into `src/components/core/use-workflow-progress.ts`, and verify that the workflow view still counts "x/9 nodes executed" correctly in `npm run develop`
- [x] 1.4 Move the dialog (header, INPUT panel, `renderSection()`, prev/next) into `src/components/core/section-dialog.tsx` with an optional `onNext` prop, and verify by hand that in the workflow view every node opens, prev/next walks all 9 nodes, and Escape and a backdrop click close the dialog
- [x] 1.5 Verify that the lit path still matches the old behaviour (open Testimonials → whoami→About→Skills→Experiences→Testimonials lit) and commit the refactor separately

## 2. 3D view setup, lazy loading and fallbacks

- [ ] 2.1 Install `three`, `@react-three/fiber@^8`, `@react-three/drei@^9`, `@react-three/postprocessing@^2` and `@types/three` (all at versions drei 9 supports), and verify that `npm ls @react-three/fiber three` shows no peer-dependency errors
- [ ] 2.2 Add a `build-html`/`develop-html` `loaders.null()` rule for the three.js-related packages in `gatsby-node.ts`, and verify that `npm run build` passes once a scene file imports them
- [ ] 2.3 Add `src/lib/webgl.ts` (`hasWebGL()`) and a min-width-1024px media hook, and verify in the browser that `hasWebGL()` returns false when WebGL is turned off in Chrome flags
- [ ] 2.4 Add `"3d"` to the `View` union in `src/pages/index.tsx`, with a desktop-only toolbar button (shown only when WebGL is available), the `~/ pipeline` title, and `exit`, and verify the button is hidden below `lg` and when WebGL is off
- [ ] 2.5 Create `src/components/three/scene-view.tsx` with a placeholder Canvas, load it through `React.lazy` + `Suspense` with a `BootLog` fallback, wrap it in an error boundary that falls back to `"default"`, and verify in the DevTools Network tab that no three.js chunk loads until the 3D button is clicked
- [ ] 2.6 Build `BootLog` (terminal lines plus a `useProgress` progress bar, fading out on the first frame), and verify it shows with "Slow 3G" throttling
- [ ] 2.7 Run `npm run build` followed by `npm run serve`, and verify that `public/index.html` contains the default view's content and that the 3D chunk is a separate file

## 3. Pipeline scene

- [ ] 3.1 Add the Canvas setup (dpr `[1, 1.5]`, zinc background/fog, `PerformanceMonitor`) and the dot-grid `floor.tsx`, and verify the floor looks like the workflow canvas's dot background
- [ ] 3.2 Build `graph-node.tsx` (rounded box, pill-shaped trigger, `iconColor` emissive, Source Code Pro `<Text>` label, hover/focus/selected/seen states), and verify that all 9 nodes render with the right labels and colours
- [ ] 3.3 Build `wire.tsx` (tube along a cubic Bézier using the `edgePath()` control-point rule, plus a moving-dash lit shader), and verify that all 10 edges render and that only `litEdges(selected)` animate
- [ ] 3.4 Build `camera-rig.tsx` with limited `CameraControls` and `focus(key)`/`overview()`, and verify that clicking a node moves the camera to it smoothly, with no clipping or flipping
- [ ] 3.5 Connect node clicks to `use-workflow-progress` and `SectionDialog`, add the "execute" pulse, and verify that opening each node shows the same CMS content as the workflow view and that closing it returns to the scene
- [ ] 3.6 Add the HTML overlay counter ("x/9 nodes executed") and done markers on nodes, and verify that the counter goes up only on a node's first visit
- [ ] 3.7 Add the visually hidden focusable node list (workflow order, `Open <label>` names) that controls focus highlighting, and verify that Tab cycles all 9 nodes with a visible highlight and that Enter opens each one
- [ ] 3.8 Add `effects.tsx` (selective bloom plus vignette, turned off by `PerformanceMonitor` when slow), and verify ≥55 fps in the Chrome Performance panel on a laptop with integrated graphics

## 4. Packets, RFID gate, tour and finale

- [ ] 4.1 Build `packets.tsx` as a single `InstancedMesh` of box packets moving along the edge curves, and verify that packets flow on every edge and that the renderer shows one draw call for them (`gl.info.render.calls`)
- [ ] 4.2 Build `rfid-gate.tsx` at the Projects input so it flashes when a packet passes, and verify by eye that it fires for packets on the skills→projects edge
- [ ] 4.3 Build `use-tour.ts` (idle/travelling/showing/done), the Execute/Stop overlay button and the `onNext` hook, and verify the full tour from whoami to Say hello, with next advancing and Escape, Stop or a node click ending the tour
- [ ] 4.4 Add the finale (all wires lit, packets speed up, focus on Say hello) when the counter reaches 9/9 and the dialog closes, and verify it plays once after every node has been visited
- [ ] 4.5 Add frame-loop pausing while the dialog is open or the tab is hidden, and verify with the React DevTools profiler, or a `useFrame` counter logged to the console, that no frames render while the dialog is open

## 5. Reduced motion, resilience and integration checks

- [ ] 5.1 Respect `prefers-reduced-motion` (camera cuts, no packet animation, `frameloop="demand"`, tour without travel), and verify with DevTools "Emulate CSS prefers-reduced-motion: reduce"
- [ ] 5.2 Handle `webglcontextlost` and errors thrown by the scene by falling back to the default view, and verify with `WEBGL_lose_context.loseContext()` in the console
- [ ] 5.3 Check the whole page: switching between default, terminal, workflow and 3D views keeps working, the workflow view is unchanged, resizing below `lg` while in 3D shows the default content, and `npm run typecheck` and `npm run build` pass
- [ ] 5.4 Deploy a Netlify branch deploy and verify the 3D view, the lazy chunk, and the default page's Lighthouse performance score (no drop compared with `main`)

## Workflow follow-up

- Possible follow-up changes: a 3D GitHub contribution skyline (needs a Netlify function and token), a live Spotify node, and a mobile 3D layout.
- Archive the change with `/opsx:archive` after it is merged.
