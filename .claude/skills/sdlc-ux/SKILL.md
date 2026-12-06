---
name: sdlc-ux
description: Stage 3 of the SDLC - user flows, screen inventory, text wireframes, navigation and design tokens for web and mobile. Use after the PRD is approved, or when the owner says "/sdlc-ux" or "design the screens".
---

# Stage 3 — UX design

Lead agent: **ux-designer**. Output: `docs/03-design/ux.md`.

## Checklist
- [ ] Each Must/Should story mapped to at least one screen
- [ ] Main flows drawn as Mermaid flowcharts
- [ ] Screen inventory with empty / loading / error states
- [ ] Wireframe per key screen (mobile first, then desktop)
- [ ] Navigation model for web and for mobile
- [ ] Design tokens with contrast ratios of 4.5:1 or more, plus dark mode
- [ ] RTL notes if Arabic is in scope

## Template
~~~markdown
# UX design: <name>

## Flows
```mermaid
flowchart LR
  Start --> SignUp --> Home
```

## Screen inventory
| ID | Screen | Platform | Stories | States |
|---|---|---|---|---|
| S-01 | Login | web + mobile | US-001 | default, loading, error |

## Wireframes
### S-01 Login (mobile)
+---------------------------+
|        [Logo]             |
|  Email   [____________]   |
|  Password[____________]   |
|  [   Sign in   ]          |
|  Forgot password?         |
+---------------------------+

## Navigation
- Mobile: bottom tabs (Home, Orders, Profile)
- Web: top bar + sidebar for admin

## Design tokens
| Token | Light | Dark |
|---|---|---|
| color.primary | #… | #… |
| font.size.body | 16px | |
| space.unit | 4px | |
| radius.md | 8px | |
~~~

## Gate
The owner approves the flows and look by typing `approve 3`. If the owner wants visual mockups, offer to
build a clickable HTML prototype of the key screens before the gate.
