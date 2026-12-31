# Agent guidelines — components

This package is a framework-agnostic component library (plain HTML/CSS/vanilla JS) published as
`@vf/static-catalog-components`. See README.md for structure. Paths below are relative to
`packages/components/`.

When implementing components from Figma:

- Prefer Tailwind utilities. Use `@vodafone/red-styles` classes (`btn`, `badge`) when they match the Figma component; catalog Figma buttons, badges, radios, and tabs currently use Tailwind plus `var(--vf-…)` tokens.
- Put leftover rules that utilities cannot match in the component `<name>.css` (masks, crops, overlays) or in `src/theme/custom.css` for theme-wide extras. Keep `src/tokens/tokens.css` for catalog values.
- Typography uses the `@vodafone/red-styles` font only. `--vf-font-family` reads `--typography-font-family-primary`. Do not add catalog `@font-face` files.
- One folder per component in `src/components/<name>/` with `<name>.stories.js`,
  optional leftover `<name>.css`, and `<name>.js` only if behavior is needed.
- Keep a stable hook class or data attribute when JS must find the component (`vf-accordion__item`, `data-vf-carousel`).
- No global element selectors outside the theme CSS.
- JS: export `init<Name>(root = document)` that is idempotent and returns a cleanup function;
  register it in `src/index.js` / `initAll()`. No dependencies.
- Accessible markup (semantic elements, ARIA states, visible `:focus-visible`).
- Stories: `tags: ['autodocs']`, args/controls for every variant, render returns HTML string or element.
- Add the leftover component CSS import to `src/styles.css` when `<name>.css` exists.
- Verify with `npm run build` and in Storybook (`npm run dev`).
