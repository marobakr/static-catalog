# Angular Best Practices Skill

Use this skill to generate Angular code that is modern, scalable, and production-safe for this repo.

## Priority Order

When rules conflict, apply this order:
1. Correctness and security
2. Accessibility and UX
3. Performance
4. Maintainability and consistency
5. Developer convenience

## Core Rules (Always)

- Standalone components only. Do not create new NgModules for features.
- Do not set `standalone: true` in decorators (Angular v20+ default).
- Use `ChangeDetectionStrategy.OnPush` for every component.
- Signals first for local state: `signal`, `computed`, `effect`.
- Use `inject()` instead of constructor injection.
- Keep components focused and small.
- Keep component trees shallow; avoid deep component nesting.
- Build reusable UI instead of one-off markup.
- Prefer composition over inheritance-heavy patterns.
- Keep DOM minimal and semantic.
- Avoid unnecessary wrapper elements.
- Feature routes must be lazy loaded.
- Prefer strong typing everywhere; avoid `any`.

## TypeScript Rules

- Assume strict mode and preserve strict typing.
- Prefer inference when obvious; otherwise add explicit types.
- Use `unknown` instead of `any` for uncertain values.
- Prefer `readonly` for properties, arrays, and object fields when mutation is not required.
- Model API payloads and view models with explicit interfaces/types.
- Keep functions pure where possible; avoid hidden side effects.

## Component and Template Rules

- Use `input()` and `output()` APIs instead of decorators.
- Prefer smart/container and presentational separation for complex features.
- Use native template control flow: `@if`, `@for`, `@switch`.
- Always use `track` in `@for`.
- Do not call functions directly from templates.
- Do not use `ngClass`; use class bindings.
- Do not use `ngStyle`; use style bindings.
- Prefer Reactive Forms over template-driven forms.
- Put host bindings and listeners in the `host` field, not `@HostBinding` or `@HostListener`.

## State and RxJS Rules

- Prefer signals for component-local state.
- Use `computed()` for derived state only.
- Use `effect()` only for explicit side effects (I/O, bridge code), not state derivation.
- Use `set()` and `update()` on writable signals; do not use `mutate()`.
- Avoid unnecessary RxJS chains for simple state.
- Use `async` pipe for observable consumption in templates.
- For imperative subscriptions, unsubscribe automatically using `takeUntilDestroyed()`.

## Image and Asset Rules

- Use `NgOptimizedImage` for static images.
- Do not use `NgOptimizedImage` for inline base64 images.

## Accessibility and UX Rules

- Must pass AXE checks.
- Must meet WCAG AA minimum contrast and keyboard navigation requirements.
- Ensure visible focus states for interactive controls.
- Add ARIA attributes only when semantic HTML is insufficient.

## Responsive UI Rules

- Mobile-first layout decisions.
- Use fluid layouts (`width: 100%`, flexible containers); avoid fixed frame widths.
- Do not replicate phone device shells or fake system bars.

## Performance Rules

- Minimize watchers and template work.
- Avoid unnecessary re-renders by keeping input references stable.
- Split large features into lazy routes and reusable leaf components.

## Service Rules

- Single-responsibility services.
- Use `providedIn: 'root'` for app-wide singletons.
- Keep services stateless when possible.
- Keep data mapping and transformation explicit and typed.

## Definition of Done Checklist

Before finalizing generated code, verify:
1. OnPush is set in all new components.
2. Signals are used for local UI state.
3. No functions are called from templates.
4. No `any`, `ngClass`, `ngStyle`, `@HostBinding`, `@HostListener`, or signal `mutate()` were introduced.
5. New feature routes are lazy loaded.
6. UI is responsive and avoids fixed device-frame widths.
7. Accessibility basics are covered (labels, focus, keyboard support, contrast).
8. Composition is preferred over inheritance and deep nesting is avoided.
9. `readonly` is used where possible and imperative subscriptions use `takeUntilDestroyed()`.

## Styling Rules

- Avoid large SCSS files; split by component responsibility and shared utilities.
- Prefer CSS variables and utility classes for consistent theming and reduced duplication.

## Output Expectations For The Agent

- Produce concise, production-ready Angular code.
- Include only necessary comments for non-obvious logic.
- Keep naming clear and consistent with existing project conventions.