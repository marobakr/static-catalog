# Agent guidelines — components

This package is a framework-agnostic component library (plain HTML/CSS/vanilla JS) published as
`@vf/static-catalog-components`. See README.md for structure. Paths below are relative to
`packages/components/`.

When implementing components from Figma:

- Put design values in `src/tokens/tokens.css` first; components must only use `var(--vf-*)` tokens.
- One folder per component in `src/components/<name>/` with `<name>.css`, `<name>.stories.js`,
  and `<name>.js` only if behavior is needed.
- Class names: BEM with `vf-` prefix (`vf-card`, `vf-card__title`, `vf-card--featured`).
- No global element selectors; never style outside `vf-` classes.
- JS: export `init<Name>(root = document)` that is idempotent and returns a cleanup function;
  register it in `src/index.js` / `initAll()`. No dependencies.
- Accessible markup (semantic elements, ARIA states, visible `:focus-visible`).
- Stories: `tags: ['autodocs']`, args/controls for every variant, render returns HTML string or element.
- Add the component CSS import to `src/styles.css`.
- Verify with `npm run build` and in Storybook (`npm run dev`).
