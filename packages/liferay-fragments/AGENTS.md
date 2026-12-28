# Agent guidelines — Liferay fragments

This package holds Liferay fragment collections derived from `@vf/static-catalog-components`
(`packages/components`). The components package is the source of truth; never restyle here.

```
src/<collection>/
  collection.json
  <component-name>/            # same name as packages/components/src/components/<name>
    fragment.json              # fragmentEntryKey: vf-<component-name>
    index.html                 # FreeMarker (FTL) markup using the same vf-* BEM classes
    index.css                  # only fragment-specific overrides (usually empty)
    index.js                   # calls init<Name>(fragmentElement) when the component has behavior
    configuration.json         # one field per Storybook arg / variant
    thumbnail.png
build/                         # git-ignored: zipped collections ready for import
```

Rules:

- Shared CSS/JS (`dist/styles.css`, `dist/index.js`) is loaded once in Liferay (client extension),
  not copied into each fragment.
- Map every Storybook arg to `configuration.json`; toggle `vf-*--modifier` classes via FTL conditionals.
- Editable text/images use `data-lfr-editable-id` / `data-lfr-editable-type`.
- Liferay URL and credentials come from `.env` (see root `.env.example`); never commit them.
