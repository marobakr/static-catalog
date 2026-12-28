# Figma Visual QA

Checklists and templates for visual quality assurance against Figma screenshots.

## P0 — Must pass

- [ ] Compared to Figma screenshot at intended viewport
- [ ] Typography sizes/weights match tokens
- [ ] Text colors use tokens (primary, muted)
- [ ] Spacing between major blocks matches (±1px)
- [ ] Borders: correct color, width, radius
- [ ] Icons: correct size, vertically aligned
- [ ] Primary CTA variant (fill/outline) and label correct
- [ ] No unintended horizontal scroll
- [ ] Interactive targets ≥ 44px (mobile)

## P1 — Should pass

- [ ] Hover/focus visible on interactives
- [ ] Loading state on async buttons
- [ ] Empty state if list can be empty
- [ ] Truncation/ellipsis for long text
- [ ] Dark mode (if supported) or documented N/A

## P2 — Flow

- [ ] All transitions in flow spec work
- [ ] Back navigation preserves data
- [ ] Errors appear in designed locations

## Sign-off

```
Visual QA: P0 passed against node <id> @ <width>. Deltas: [none | listed].
```

---

## Screen implementation brief template

Use when handing off a single screen for implementation:

```markdown
## Meta
- **Feature:**
- **Screen name:**
- **Figma:** [URL]
- **fileKey:**
- **nodeId:**
- **Viewport:** e.g. 1440×900 desktop

## Scope
- [ ] This screen only
- [ ] Includes shared header: path `…`
- [ ] Out of scope: …

## Sections (from Figma)
1.
2.

## Component mapping
| UI | Project component | Variant/props |
|----|-------------------|---------------|

## Data
- Static vs API-driven fields:
- Loading/error/empty:

## States to implement
- [ ] Default
- [ ] Loading
- [ ] Error
- [ ] Empty

## Visual QA target
- Match screenshot node `…` at 100% zoom
- Known acceptable deltas:
```
