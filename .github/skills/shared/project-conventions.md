# Project conventions

- Framework: Angular 19 with mixed promo architecture (legacy NgModule + routing modules and newer Routes files with loadComponent). Keep the style already used by the target promo.
- Promo location: Feature promos live under src/app/feature-modules/<promo-name>.
- Promo structure: Reuse the common folders seen across promos (components, pages, services, models, utils, and config/configs/defines).
- Routing pattern: Follow the promo's existing routing style, either <promo>-routing.module.ts or <promo>.routes.ts with lazy loadComponent.
- Config naming: Keep existing naming variants used by promos (api-config.ts/api-configs.ts, tracking-config.ts, defines.ts, mocks/mockups, request.config.ts, reporting.ts).
- State management: Use RxJS 7 with service-driven state and typed Observable streams; keep API and side effects in services and mapping/transform helpers in utils.
- Type safety: Avoid any; prefer explicit interfaces/DTO models in models and typed contracts in services.
- CSS approach: Use component-level SCSS plus shared SCSS tokens/utilities from src/scss; keep BEM-compatible naming when adding new blocks.
- Styling rules: No inline styles for production UI; align with existing promo visual system and shared SCSS utilities.
- Responsive rules: HTML and SCSS must be fully responsive across desktop, tablet, and mobile with no horizontal overflow.
- Internationalization: Use ngx-translate keys and existing translation patterns rather than hardcoded copy.
- Translate wiring: In NgModule mode, import TranslateModule in the feature module. In standalone mode, include TranslateModule in standalone component imports or equivalent shared strategy.
- Completion gate: Before finalizing, remove hardcoded user-facing copy introduced during static Figma stage and replace with translation keys.
- Linting and formatting: Run Angular CLI lint/test/build scripts from package.json and keep the existing TSLint setup (tslint.json and tslint-imports.json); avoid unrelated reformatting.
- Testing: Use Karma + Jasmine and add/update focused tests for changed business logic (especially services, pipes, guards, and utility mapping).
- Build and serve: Use Angular CLI scripts from package.json (ng serve, ng build, ng lint, ng test).
- Package manager: Use npm for dependency management in this workspace.
