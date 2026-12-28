# Figma Sub-Agent Orchestration

Rules for parallelizing Figma implementation work across sub-agents.

## When to spawn sub-agents

- Multi-screen flows: after building the shared foundation, spawn one sub-agent per screen
- Multiple independent components on a single screen (e.g. a card, a feed, and an action bar that don't share state)
- Batch asset-heavy sections where each section has its own Figma node
- **Landing pages / long-scroll pages** — after establishing the shared foundation (CSS tokens, HTML shell, navbar, footer), spawn sub-agents for batches of 3-4 independent sections each. Every section with its own Figma node ID is a parallelization candidate
- **Asset extraction pipeline** — spawn a sub-agent to run the full asset pipeline (parse `const` declarations, copy files, fetch component-instance inner nodes, build asset map) in parallel with the main agent writing shared foundation markup. Merge `src` attributes after both complete
- **Responsive / breakpoint CSS** — after desktop implementation is done, spawn a sub-agent with viewport screenshots to write all responsive breakpoints while the main agent handles visual QA or asset integration

## When NOT to spawn

- Single screen with tightly coupled sections
- Components that depend on each other's output (build sequentially)
- Shared foundation work (routes, tokens, layout shell) — always do this first in the main agent
- Initial discovery phase (conventions, design context fetching) — sequential by nature
- Wiring independently-built sections into the final HTML — needs whole-page awareness, do in main agent

## Sub-agent prompt template

Give each sub-agent a self-contained prompt including:
1. The Figma node ID and title to fetch
2. The target file path(s) to create/edit
3. The design tokens / CSS custom properties already established
4. The repo conventions from `.repo-conventions.md`
5. Any shared component names to import (not re-create)
6. Instruction to follow all figma-implement non-negotiable rules

## Workflow

```
1. Main agent: discover conventions, build shared foundation
2. Main agent: produce flow spec (if multi-screen)
3. Main agent: spawn sub-agents for independent screens/components
4. Main agent: review sub-agent outputs, wire together, run build/lint
```
