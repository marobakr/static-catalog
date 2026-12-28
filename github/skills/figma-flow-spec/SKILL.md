# Figma Multi-Screen Flow Spec

Rules and templates for implementing multi-screen flows: wizards, onboarding, checkout, dashboards with drill-down, chained modals/drawers, role-based routes.

## When this applies

Wizards, onboarding, checkout, dashboards with drill-down, chained modals/drawers, role-based routes.

## Flow spec (required before code)

Before implementing, produce this spec:

1. **Screen list** — ID, name, Figma nodeId, route, type (`page`/`modal`/`drawer`/`bottom-sheet`/`variant`)
2. **Transitions** — trigger, from → to, params
3. **State model** — what persists across screens
4. **Shared UI** — chrome implemented once
5. **Edge cases** — empty, errors, permissions

### Flow spec template

```markdown
## Overview
- **Flow name:**
- **Product area:**

## Screens
| ID  | Name | Type                    | Route/path | Figma node-id | Shell |
| --- | ---- | ----------------------- | ---------- | ------------- | ----- |
| S1  |      | page/modal/drawer/toast |            |               |       |

## Navigation
| From | Action | To  | Params |
| ---- | ------ | --- | ------ |

## Persistent state
| Field | Type | Set | Read | Cleared |
| ----- | ---- | --- | ---- | ------- |

## Shared UI
| Piece | Component/path | Used on |
| ----- | -------------- | ------- |

## APIs / side effects
| Step | Endpoint / action | On success | On failure |
| ---- | ----------------- | ---------- | ---------- |

## Edge cases
| Screen | Condition         | Behavior |
| ------ | ----------------- | -------- |
```

## Implementation order

Build shared foundation first (routes, layout scaffold, cross-screen state store, API contracts), then screens by priority:

| Priority | Screens |
|----------|---------|
| P0 | Happy-path entry + success |
| P1 | Middle steps in order |
| P2 | Alternate branches (cancel, back, skip) |
| P3 | Empty/loading/error per screen |

Fetch Figma context **per screen node**, not one giant frame.

## Integration checks

- Forward/back navigation preserves state
- Deep link / refresh → valid state or safe redirect
- Primary CTA disabled rules consistent across steps
- No orphan screens; focus management on modal open/close

## Overlays and modals

- Must match app's visual language, not generic platform sheets
- Fetch design context for every overlay (usually a smaller child node)
- Unknown overlay nodeId → ask user for Figma link
- Consistent activation: CSS `--active` variant + JS toggles the same class

## Complex patterns

- **Master–detail**: list owns selection state or URL `?id=`; detail is route/drawer/panel per app pattern
- **Wizard with gate**: disable "Next" until valid; persist draft on "Back"
- **Embedded vs full-page**: shared content component, two shells
- **Variants (Desktop/Mobile, Role A/B)**: share data layer, swap layout; document in flow spec
