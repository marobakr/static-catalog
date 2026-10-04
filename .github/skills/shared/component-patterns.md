# Component patterns

- Keep promo feature code inside src/app/feature-modules/<promo-name> and cross-promo primitives in src/app/shared.
- Co-locate component files as *.component.ts, *.component.html, *.component.scss, and *.component.spec.ts when a test exists. Legacy files may differ, but new files should use the component suffix.
- Prefer one primary component class per file.
- Keep component inputs and outputs typed with explicit interfaces for payloads.
- For new feature work, create a feature entry module for lazy loading from app routes.
- Implement newly added pages/components as standalone.
- Do not declare newly created standalone pages/components in NgModules; import standalone components where needed.
- In route files, centralize path names in defines/ROUTES constants and prefer lazy loading for child promo pages.
- Follow the common promo folder layout when applicable: components/, pages/, services/, models/, config/ or configs/, defines/, utils/, and optional pipes/guards/directives/.
- Keep API calls, mapping, and side effects in services/utils; keep components focused on presentation and page state.
- Prefer `ChangeDetectionStrategy.OnPush`, strongly typed view models, and `async` pipe driven rendering in components.
- Reuse shared app-standalone-components, directives, and pipes before creating promo-local duplicates.
- Keep onboarding/walkthrough behavior consistent with existing promos (firstTime_<contentKey><msisdn> cookie pattern), and gate the onboarding UI on first visit.
- Use ngx-translate keys for promo copy and media paths; avoid hard-coded strings when a translation key exists.
- Preserve existing live route tokens and analytics keys if already shipped (including legacy misspellings) unless you are doing a coordinated migration.
- Prefer semantic HTML in templates and accessible attributes for interactive controls.
- For generated static UI from Figma, produce Angular template HTML and SCSS first, then wire logic and services separately.
- After static generation, complete standalone wiring by adding explicit component imports (TranslateModule and other required standalone dependencies), while keeping feature entry through the module.
