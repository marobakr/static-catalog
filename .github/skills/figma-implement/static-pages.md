# Static Pages

Use these rules when implementing a static page in this repository.

## File Placement

- Create each new page as a new HTML file inside `app/`.
- Do not place page-specific markup in `app/index.html` unless the task explicitly targets the home page.
- Keep the shared page shell consistent with the existing project by including the standard body container, nudge, header, footer, SVG symbols, and scripts partials when needed.
- Use HTML5 elements such as `main`, `section`, `header`, `nav`, `article`, `aside`, and `footer` to express page structure.

## Markup

- Keep content, hierarchy, headings, labels, and interactive states accessible and semantic.
- Reuse existing project utility classes, component classes, and partials before creating new ones.
- Preserve existing Liferay field metadata and class hooks when extending an existing page or component.
- Use relative asset paths that work from the generated page location.

## Styling

- Always use SCSS. Do not add page styling in inline `style` attributes or standalone CSS files.
- Reuse the project’s SCSS variables, mixins, functions, breakpoints, utility classes, and component patterns.
- When custom page styling is required, create a dedicated file in `app/styles/scss/components/` named after the HTML page, for example:
	- `app/about.html`
	- `app/styles/scss/components/_about.scss`
- Import the new component stylesheet through the project’s existing SCSS import chain.
- Keep selectors scoped to the page or component and avoid modifying global styles for local visual requirements.
- Prefer responsive, mobile-first SCSS using the project’s existing breakpoint mixins.

## Validation

- Run the project build after creating or changing a static page.
- Check the generated HTML for valid nesting, missing assets, responsive behavior, and accessible interactive elements.
- Keep page-specific assets under the appropriate `app/images/`, `app/fonts/`, or `app/svgs/` directory.
