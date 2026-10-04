# Naming rules

- Components and classes: PascalCase
- Selectors: lower-kebab-case, usually prefixed with app- (for example: app-red-summer-promo25)
- Variables and methods: camelCase
- Constants: prefer SCREAMING_SNAKE_CASE for shared/static constants; keep existing promo-local camelCase or PascalCase constants unless you are doing a dedicated refactor
- Component files: prefer lower-kebab *.component.ts with matching *.component.html and *.component.scss; keep legacy non-component suffix files as-is unless explicitly being standardized
- Services: descriptive lower-kebab file names ending with .service.ts
- Routing files: support both NgModule style (*-routing.module.ts) and standalone route arrays (*.routes.ts or *-routing.ts) based on the feature module pattern
- SCSS classes: BEM-style naming where applicable
- Keep naming aligned with the target promo module conventions; do not rename legacy files/symbols only for style if behavior is unchanged
