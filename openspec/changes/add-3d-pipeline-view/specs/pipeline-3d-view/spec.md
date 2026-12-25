# Spec Delta

## Purpose

An optional 3D view of the portfolio that shows the site's sections as an animated workflow graph. Visitors can explore it or take a guided tour, and every section still opens as readable HTML content.

## ADDED Requirements

### Requirement: Entering and leaving the 3D view
The home page SHALL offer a `3d` view alongside the default, terminal and workflow views. On screens at or above the `lg` breakpoint, a toolbar button SHALL open it, and an `exit` control SHALL return to the default view.

#### Scenario: Open the 3D view from the toolbar
- **WHEN** a visitor on a desktop-width screen clicks the 3D toolbar button
- **THEN** the page shows the 3D view and the title bar reads `~/ pipeline`

#### Scenario: Leave the 3D view
- **WHEN** a visitor in the 3D view clicks `exit`
- **THEN** the page shows the default view

#### Scenario: Narrow screens
- **WHEN** the screen is narrower than the `lg` breakpoint
- **THEN** the 3D toolbar button is not shown, and the default view is shown even if the 3D view was selected

### Requirement: Fallback without WebGL
The page SHALL show the default view instead of the 3D view when the browser cannot create a WebGL context, and SHALL NOT show the 3D toolbar button in that case.

#### Scenario: WebGL unavailable
- **WHEN** a visitor opens the page in a browser where WebGL is disabled or unsupported
- **THEN** no 3D button appears and the default view works normally

#### Scenario: Scene fails while running
- **WHEN** the 3D scene throws an error or loses its WebGL context
- **THEN** the page switches to the default view without a blank screen

### Requirement: Graph matches the workflow view
The 3D scene SHALL show the same section nodes, labels, icon colours and connections as the 2D workflow view, built from one shared definition so the two views cannot drift apart.

#### Scenario: Same nodes and edges
- **WHEN** a visitor compares the 3D view with the workflow view
- **THEN** both show the 9 nodes (whoami, About, Skills, Experiences, Projects, Certificates, Testimonials, GitHub, Say hello) with the same connections

### Requirement: Opening a section from a node
Activating a node SHALL move the camera to it, show an "execute" effect on it, and open that section in a dialog with the same content, input label and prev/next navigation as the workflow view's dialog.

#### Scenario: Click a node
- **WHEN** a visitor clicks the Projects node
- **THEN** the camera moves to the node, the node shows its execute effect, and a dialog opens with the projects list from the CMS

#### Scenario: Close the dialog
- **WHEN** the visitor closes the dialog (close button, Escape, or a click on the backdrop)
- **THEN** the 3D scene is visible and can be used again

#### Scenario: Content comes from the CMS
- **WHEN** a project is added or hidden in the CMS and the site is rebuilt
- **THEN** the 3D view's Projects dialog shows the updated list without any 3D-specific edits

### Requirement: Keyboard access to nodes
Every node SHALL be reachable and activatable by keyboard, with a visible indication of the focused node, and each focusable control SHALL have an accessible name.

#### Scenario: Tab through nodes
- **WHEN** a keyboard user presses Tab in the 3D view
- **THEN** focus moves through the nodes in workflow order, the focused node is highlighted in the scene, and Enter opens its section

### Requirement: Highlighting the path to a node
When a node is selected, the scene SHALL highlight the wires on its path from the `whoami` trigger, matching the workflow view's lit-path rule.

#### Scenario: Path lights up
- **WHEN** a visitor opens the Testimonials node
- **THEN** the wires whoami → About → Skills → Experiences → Testimonials are highlighted and the other wires are not

### Requirement: Flowing packets
The scene SHALL show small box-shaped packets moving along the wires while the view is idle, and packets passing into the Projects node SHALL go through a visible RFID-gate scan effect.

#### Scenario: Idle animation
- **WHEN** the 3D view is open and no dialog is shown
- **THEN** packets move continuously along the wires

#### Scenario: RFID gate scan
- **WHEN** a packet reaches the Projects node
- **THEN** the gate at that node flashes as the packet passes through

### Requirement: Execute workflow guided tour
The 3D view SHALL offer an "Execute workflow" control that runs a tour: a packet travels the graph from whoami to Say hello in workflow order, the camera follows it, and each node's section opens in turn. The visitor SHALL be able to stop the tour at any time.

#### Scenario: Run the tour
- **WHEN** a visitor clicks "Execute workflow"
- **THEN** the camera follows a packet to each node in order, and each node opens its section before the tour moves on

#### Scenario: Advance during the tour
- **WHEN** a section is open during the tour and the visitor presses the dialog's next button
- **THEN** the tour moves on to the next node

#### Scenario: Stop the tour
- **WHEN** the visitor presses Escape, clicks a stop control, or clicks a different node during the tour
- **THEN** the tour stops and the camera stays where it is, or moves to the clicked node

### Requirement: Progress counter and finale
The 3D view SHALL show how many nodes have been executed out of the total. Once every node has been executed, it SHALL play a finale in which all wires light up and the Say hello node is brought into focus.

#### Scenario: Counter increments
- **WHEN** a visitor opens a node for the first time
- **THEN** the counter goes up by one and that node shows a done marker

#### Scenario: Finale
- **WHEN** the last unexecuted node is opened and its dialog is closed
- **THEN** every wire lights up and the camera brings Say hello into focus

### Requirement: Loading state
While the 3D view's code and assets load, the page SHALL show a terminal-style boot log with a progress indicator, styled like the rest of the site.

#### Scenario: Slow connection
- **WHEN** a visitor opens the 3D view and its code takes time to download
- **THEN** a boot log with a progress bar is shown until the scene is ready

### Requirement: Reduced motion
When the visitor's system asks for reduced motion, the 3D view SHALL replace camera flights with instant cuts, and SHALL stop packet animation and other continuous motion.

#### Scenario: Reduced motion enabled
- **WHEN** a visitor with `prefers-reduced-motion: reduce` opens a node
- **THEN** the camera cuts to the node without animation, and packets are not animated

### Requirement: No cost to the default page
The 3D view's code SHALL be downloaded only when a visitor opens the 3D view. The default page's server-rendered HTML, SEO metadata and initial JavaScript SHALL NOT include it.

#### Scenario: Default page load
- **WHEN** a visitor loads the home page and never opens the 3D view
- **THEN** no three.js code is downloaded

#### Scenario: Production build
- **WHEN** the site is built for production
- **THEN** the build succeeds and the generated HTML contains the default view's content

### Requirement: Rendering pauses when not visible
The 3D scene SHALL stop rendering frames while a section dialog is open or the browser tab is hidden, and SHALL resume when it is visible again.

#### Scenario: Dialog open
- **WHEN** a section dialog is open over the 3D scene
- **THEN** the scene stops rendering new frames until the dialog closes
