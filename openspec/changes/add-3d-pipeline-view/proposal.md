## Why

The portfolio reads like a terminal and already has an n8n-style workflow view, but it is flat, and it doesn't stand out from other developer portfolios. A 3D version of the workflow ("the live pipeline") makes the site memorable and backs up the "AI Workflow Developer" title. Because it reuses the existing CMS content and section components, it adds no second source of content to maintain.

## What Changes

- Add a fourth view, `3d`, to the existing view switcher (`default | terminal | workflow`) on the home page, opened from a toolbar button on desktop-width screens.
- Render the workflow graph in 3D: the same 9 section nodes and edges as the workflow view, as glowing blocks joined by tube wires over a dot-grid floor, with small box-shaped "packets" moving along the wires.
- Clicking a node (or picking it with the keyboard) moves the camera to it, plays an "execute" effect, and opens that section in the same dialog the workflow view uses.
- Add an "Execute workflow" guided tour: one packet travels from `whoami` to `Say hello`, the camera follows it, and each section opens in turn until the visitor stops the tour.
- Add an RFID-gate effect on the Projects node, and a finale once all 9 nodes have been executed: every wire lights up and Say hello moves to the front.
- Show a terminal-style boot log with a progress bar while the 3D view loads.
- Fall back to the default view when WebGL is unavailable or the screen is narrower than the `lg` breakpoint, and honour `prefers-reduced-motion`.
- Refactor so both the 2D and 3D views share the graph definition (nodes, edges, parent path) and the section dialog. The workflow view's visible behaviour does not change.
- Load the 3D code only when the view is opened, so the default page's bundle and first load stay as they are.

## Capabilities

### New Capabilities
- `pipeline-3d-view`: The 3D view of the portfolio: how it is entered and left, the graph scene and its interactions, the guided tour, progress and finale, the loading state, fallbacks, accessibility, and its impact on page performance.

### Modified Capabilities
<!-- None: openspec/specs/ is empty, and the workflow view's behaviour is unchanged by the refactor. -->

## Impact

- **New dependencies:** `three`, `@react-three/fiber@^8`, `@react-three/drei@^9`, `@react-three/postprocessing@^2` (the versions that support React 18). Pick a `three` version that drei 9 supports.
- `src/pages/index.tsx`: new `3d` view value, toolbar button, lazy-loaded scene, and fallbacks.
- `src/components/core/workflow-view.tsx`: graph data and the dialog move out into shared modules; the view itself keeps working the same.
- New: `src/lib/workflow-graph.ts`, `src/components/core/section-dialog.tsx`, `src/components/three/*`.
- `gatsby-node.ts`: a null loader for three.js packages during HTML builds, and the webpack alias widened from `@/lib/utils` to `@/lib`.
- `src/styles/global.css`: small additions for the loading overlay and the 3D toolbar state.
- Content stays in the CMS (`src/markdowns/home/index.md`). No backend, Netlify function, or CMS schema changes.
- Out of scope for this change (possible follow-ups): a 3D GitHub contribution skyline (needs a new Netlify function and token), a live Spotify node, and a mobile 3D layout.
