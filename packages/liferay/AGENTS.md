# Agent guidelines — Liferay output

Committed Liferay output for catalog components. Source folders are exported from Storybook with
`npm run liferay:export -- <component-id> --variants <ids>` (see the `vf-liferay` agent), then the
`tools/liferay-agent` scripts write the rest here automatically (see
`tools/liferay-agent/tools/liferay/lib/paths.js`; override with `LIFERAY_OUTPUT_DIR`).

```
<feature>/                     <component> or <component>-<variant> (from component-registry.json)
  source.html                  rendered story markup wrapped in .vf-root (input of the pipeline)
  styles.css                   tokens + base + component CSS (icons inlined); inlined into the template
  images/                      images used by the markup; uploaded to Documents & Media
  fields.json                  extracted fields — edit here to rename/retype fields
  structure.json               structure request body
  template.ftl                 FreeMarker template
  content.json                 web content payload
.preview/                      git-ignored preview pages, one per component
```

Rules:

- Design changes go in `packages/components` (or the source HTML), then regenerate — don't hand-restyle `template.ftl`.
- Run results (`created-structure.json`, `template-request.json`) are environment-specific and git-ignored.
- Liferay config/credentials stay in `tools/liferay-agent/liferay/config*.json` + Windows Credential Manager; never commit secrets.