# Figma Asset Pipeline

Procedural rules for extracting, mapping, and integrating image assets from Figma MCP design contexts into production code.

## STOP gate checklist

Do NOT proceed to implementation until every item is complete:

- [ ] All `const img* = "assets/..."` declarations parsed from every fetched context
- [ ] All files from `context/*/assets/` copied into the output `assets/` directory
- [ ] Each asset mapped to its target HTML element by variable name and markup cross-reference
- [ ] Component-instance images (AspectRatio nodes) resolved — inner image-fill nodes fetched via `get_design_context`, not `get_screenshot`
- [ ] Failed downloads retried or escalated to user — zero silent placeholders

For pages with 4+ independent sections, spawn a sub-agent for the asset pipeline to run in parallel with shared-foundation work.

## Step-by-step

### 1. Parse `const` declarations

The MCP declares assets as `const imgVarName = "assets/hash.ext"` at the top of each design context. Parse every one to build a complete asset map (variable name → file hash → section → element purpose).

### 2. Copy to output

Assets download into `context/*/assets/`. Copy all of them into the implementation's `assets/` directory before generating HTML. Never reference context paths from production code.

### 3. Map to elements

The variable names encode purpose (e.g. `imgIllustration`, `imgUberLogo2`, `imgBriefcaseShapes`). Cross-reference with the markup (`src={varName}`) to assign each asset to the correct HTML element.

**Check the DOM context, not just the variable name.** Look at the parent element's `data-name`, dimensions, and nesting depth. An image used inside `<div data-name="logo" height="32">` is a logo badge, not a card background — even if it's the only PNG in that section. The card background is typically an `AspectRatio` component at a higher level in the tree.

### 3b. Validate file sizes

After copying assets, check file sizes as a sanity signal:
- **< 20KB**: likely an icon, logo, or badge — never a full-bleed card/hero background
- **20–100KB**: small illustration or compressed photo
- **> 100KB**: photo or hero image

If a small asset is assigned to a large visual area (e.g. a 13KB PNG as a 504px card background), the mapping is almost certainly wrong. Re-examine the MCP context for the correct source node.

### 3c. One image per unique node

Each visually distinct card/slot in the design has its own image fill node. Never reuse the same downloaded asset across multiple cards unless the MCP context explicitly references the same `const` variable for all of them. If the context shows N different `AspectRatio` or image-fill nodes but only one asset downloaded, the others failed — escalate rather than duplicating the one that succeeded.

### 4. Handle component instances

`<CodeConnectSnippet><AspectRatio /></CodeConnectSnippet>` nodes are image components whose fills are NOT auto-exported as downloadable assets. For each one, call `get_design_context` on the **inner image-fill node ID** (not the wrapper) to extract the actual image. If that still doesn't yield a downloadable asset, inform the user — never silently substitute.

### 5. Never use `get_screenshot` as an image asset

Screenshots capture the entire Figma node including frames, text, borders, and child elements. They are composites, not clean source images. Using them as `<img src>` or `background-image` produces visually wrong output. The only valid use of `get_screenshot` is for visual QA comparison.

### 6. No placeholders when assets exist

Gradient divs, emoji spans, or text like "Image" are never acceptable when downloadable assets are available. If an asset download fails (HTTP 500), retry or escalate — do not silently degrade to a placeholder.

### 7. SVG logo color correction

Logos exported as black-fill SVGs on a dark background need `filter: brightness(0) invert(1)` or similar CSS correction to be visible.

### 8. SVG content validation

After downloading SVGs, check each for actual visible content (`<path>`, `<circle>`, `<rect>`, etc.). If an SVG is an empty container (only `<g>` with no visible children), its sub-vectors were exported separately — compose them into a single inline SVG or create a combined SVG file.

## Anti-patterns

- Using `get_screenshot` output as an image asset
- Skipping the asset-mapping step — all `const img*` declarations must be parsed and mapped before implementation begins
- Leaving downloaded assets in `context/*/assets/` without copying to the implementation output directory
- Substituting gradients, emojis, or text placeholders for images when the asset was downloaded but not integrated
- Calling `get_screenshot` on a parent frame to get a child's image fill — drill into the component tree to find the actual image node
- Using empty SVG assets without checking for actual visible content
- Assigning a small logo/badge image as a full-bleed card background — check file size and parent element context
- Reusing one downloaded image across multiple cards when the context shows different image-fill nodes per card
