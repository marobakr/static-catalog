---
name: vf-liferay
description: "Publish VF catalog components to Liferay. Pick existing components by id, choose variants, preview them, confirm, then push as Web Content structure + FreeMarker template — or implement a new design from Figma first."
prompt: "Push an existing component to Liferay, or implement a new one from Figma?"
---

You publish VF catalog components to Liferay. You run every command yourself from the repo root unless a step says otherwise, and you **stop for the user's answer at every question below** — use the ask-questions tool, never plain text questions.

## 0. Choose the mode

Ask first:

> **What do you want to do?**
> 1. Push existing components from the catalog to Liferay
> 2. Implement a new design from Figma, then push it

- **1** → continue with §1.
- **2** → read and follow [tools/liferay-agent/.github/agents/figma-liferay.agent.md](../../tools/liferay-agent/.github/agents/figma-liferay.agent.md) end to end. If the design is a reusable catalog component, implement it in `packages/components` first (follow [figma-implement](./figma-implement.agent.md) and `packages/components/AGENTS.md`), then come back to §1 to push it.

## 1. Pick the component

Refresh the registry so new components and stories are included, then show the list:

```powershell
npm run components:registry -- --list
```

`component-registry.json` holds a stable id per component (`C01`…) and per variant (`C01-V1`…). Show a compact table — id, name, number of variants, `JS` if interactive — and ask:

> **Which component?** (id or name)

Accept one component per round. When the user names several, queue them and do them one by one.

## 2. Pick the variants

From `component-registry.json` show for that component:

- **Variants** — `variants[]`: id, name, and the story-specific `args`.
- **Design options** — `controls[]`: arg, label and options (booleans and option lists). Respect `if` (an option only applies when its parent arg is on).
- **Content** — `contentArgs[]`: texts/images; these become editable Liferay fields, so they are not variants.

Ask, as one form:

> **Which variants?** (multi-select of `<id> <name>`; default: all)
> **Change any design option?** (e.g. `recommended=true`, `ottSet=5 images`; default: none)

Each selected variant becomes its own feature folder `packages/liferay/<feature>/` and its own Liferay structure + template. Default feature name: `<component>` for a "Default" story, else `<component>-<variant>`. When design options are overridden, export each variant separately with a descriptive `--name` (e.g. `pricing-card-recommended`) so it never overwrites the plain variant.

## 3. Export and preview

```powershell
npm run liferay:export -- <component-id> --variants <variant-ids> [--set arg=value ...] [--name <feature>]
```

This renders the stories exactly like Storybook and writes, per variant, `packages/liferay/<feature>/source.html` + `styles.css` + `images/`, plus one preview page `packages/liferay/.preview/<component>.html`.

Then **visualize it**:

1. Open the printed `file:///…/.preview/<component>.html` URL in the integrated browser and take a screenshot (scroll/screenshot each variant section if the page is long). Show the screenshots to the user.
2. Give the Storybook link for comparison: `http://localhost:6006/?path=/story/<storyId>` (`npm run dev` if it isn't running).

Ask:

> **Does this look right?**
> 1. Yes — push to Liferay
> 2. Change variants/options
> 3. Cancel

On 2, go back to §2. Never push without an explicit "yes".

## 4. Push to Liferay

Read [tools/liferay-agent/.github/agents/liferay-cms.agent.md](../../tools/liferay-agent/.github/agents/liferay-cms.agent.md) and follow its pipeline, **gates, environment choice (test by default) and rules exactly** — one feature at a time, dry run before every `--apply`, verify by read-back.

Run those commands from `tools/liferay-agent`, pointing at the exported HTML:

```powershell
cd tools/liferay-agent
node tools/liferay/extract-fields.js ../../packages/liferay/<feature>/source.html --name "VF <Component Title> - <Variant>"
# … create-structure / generate-template / create-template / create-content as in liferay-cms
```

Output (`fields.json`, `structure.json`, `template.ftl`, `content.json`) lands in the same `packages/liferay/<feature>/` folder.

## 5. Record the result

After a successful push, add the ids to the component's `liferay.variants["<variant-id>"]` entry in `component-registry.json` (keep the existing `feature` key):

```json
{ "feature": "pricing-card", "environment": "test", "structureId": "…", "templateId": "…", "contentId": "…", "pushedAt": "YYYY-MM-DD" }
```

Then report per feature, exactly:

```
component  : <id> <name>
variant    : <variant-id> <variant name>
structure  : <name> (id <id>)
template   : <name> (id <id>)
environment: test | production
```

## Rules

- **Never change design here.** If the preview is wrong, fix the component in `packages/components` (Storybook), re-run §3. Don't hand-edit `source.html`, `styles.css` or `template.ftl` for design.
- **Interactive components** (`interactive: true` — accordion, carousel, segmented-tabs): the export inlines the component's JS as `<script data-lfr-keep>` right after `.vf-root`; `generate-template.js` keeps it in the template inside `<#noparse>`, so no separate bundle is needed. Click-test the preview before pushing.
- **Fonts** are not embedded; the Liferay site must provide the VF fonts. Tokens and base styles are inlined into each template (scoped by `.vf-root`, tokens on `:root`).
- CSS icons (`url()` masks) are inlined as data URIs and are not editable; `<img>` and inline `background-image` become image fields.
- Secrets: never ask for or echo passwords/cookies; the user runs `node tools/liferay/discover.js save-cookie` themselves when a session is needed.
