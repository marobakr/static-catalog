# Static Pages

Use these rules when implementing a static page in this repository.

## File Placement

- Create each new page as a new HTML file inside `app/`.
- Do not place page-specific markup in `app/index.html` unless the task explicitly targets the home page.
- Keep the shared page shell consistent with the existing project by including the standard body container, nudge, header, footer, SVG symbols, and scripts partials when needed.
- Use HTML5 elements such as `main`, `section`, `header`, `nav`, `article`, `aside`, and `footer` to express page structure.

## Markup

- Keep content, hierarchy, headings, labels, and interactive states accessible and semantic.
- Every page section must have a unique, stable, semantic `id` (for example, `id="sustainability-assurance"`).
- Use the section ID as the ownership boundary for that section's markup, styles, and behavior.
- Reuse existing project utility classes, component classes, and partials before creating new ones.
- Preserve existing Liferay field metadata and class hooks when extending an existing page or component.
- Treat Figma-only metadata such as `data-node-id` as temporary traceability data; remove it from production HTML after implementation.
- Do not generate or retain Figma node IDs in future static-page markup unless the user explicitly requests them.
- Use relative asset paths that work from the generated page location.

## Styling

- Always use SCSS. Do not add page styling in inline `style` attributes or standalone CSS files.
- Reuse the project’s SCSS variables, mixins, functions, breakpoints, utility classes, and component patterns.
- When custom page styling is required, create a dedicated file in `app/styles/scss/components/` named after the HTML page, for example:
	- `app/about.html`
	- `app/styles/scss/components/_about.scss`
- Import the new component stylesheet through the project’s existing SCSS import chain.
- Start every custom selector with the owning page or section ID, for example `#sustainability-assurance .sustainability-assurance-card`.
- Do not add unscoped generic selectors such as `.card`, `.title`, `.active`, `.container`, or `.icon` for page-specific styling.
- Put custom rules in the SCSS file named after the HTML page and keep them scoped to that page/section ID so they cannot affect other pages.
- Prefer responsive, mobile-first SCSS using the project’s existing breakpoint mixins.

## JavaScript Scope

- Scope every page-specific function to the page or section root ID before querying or mutating the DOM.
- Prefer `document.getElementById('section-id')` followed by `root.querySelector()` or `root.querySelectorAll()`.
- Do not use unscoped document-level class queries such as `document.querySelectorAll('.active')` for page behavior.
- Keep selectors and event listeners inside the owning section; do not mutate matching elements elsewhere on the site.
- Use unique IDs for controls and `data-*` attributes for relationships between triggers and targets.

## Validation

- Run the project build after creating or changing a static page.
- Check the generated HTML for valid nesting, missing assets, responsive behavior, and accessible interactive elements.
- Keep page-specific assets under the appropriate `app/images/`, `app/fonts/`, or `app/svgs/` directory.
