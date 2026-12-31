# Agent guidelines — components

This package is a framework-agnostic component library (plain HTML/CSS/vanilla JS) published as
`@vf/static-catalog-components`. See README.md for structure. Paths below are relative to
`packages/components/`.

When implementing components from Figma:

- Prefer Tailwind utilities and `@vodafone/red-styles` classes (`btn`, `badge`, `flex`, `p-4`, `bg-vf-red-500`).
- Put leftover rules that those cannot match in `src/theme/custom.css`. Keep `src/tokens/tokens.css` for catalog values still used by unmigrated components.
- One folder per component in `src/components/<name>/` with `<name>.stories.js`,
  optional leftover `<name>.css`, and `<name>.js` only if behavior is needed.
- Keep a stable hook class or data attribute when JS must find the component (`vf-accordion__item`, `data-vf-carousel`).
- No global element selectors outside the theme CSS.
- JS: export `init<Name>(root = document)` that is idempotent and returns a cleanup function;
  register it in `src/index.js` / `initAll()`. No dependencies.
- Accessible markup (semantic elements, ARIA states, visible `:focus-visible`).
- Stories: `tags: ['autodocs']`, args/controls for every variant, render returns HTML string or element.
- Add the component CSS import to `src/styles.css`.
- Verify with `npm run build` and in Storybook (`npm run dev`).
