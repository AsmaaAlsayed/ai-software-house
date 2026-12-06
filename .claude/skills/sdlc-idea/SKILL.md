---
name: sdlc-idea
description: Stage 1 of the SDLC - turn a raw idea into an approved idea brief with problem, users, competitors, MVP boundary, success metrics and a go/no-go. Use when starting a new product, or when the owner says "/sdlc-idea" or "evaluate this idea".
---

# Stage 1 — Idea intake

Lead agent: **product-manager**. Output: `docs/01-idea/idea-brief.md`.

## Checklist
- [ ] One-sentence pitch
- [ ] Target users and their main problem
- [ ] How they solve it today
- [ ] 3 to 5 competitors or alternatives, with links
- [ ] Platform: web / mobile / both, and why
- [ ] MVP in-scope list and explicit out-of-scope list
- [ ] Business model (or "internal tool / free")
- [ ] 3 measurable success metrics
- [ ] Top 3 risks
- [ ] Go / no-go recommendation

## Template
```markdown
# Idea brief: <name>
Date: YYYY-MM-DD    Owner: <name>    Status: Draft | Approved

## Pitch
<one sentence>

## Problem and users
- Primary user:
- Problem:
- Current alternative:

## Market scan
| Competitor | What they do | Gap we fill | Link |
|---|---|---|---|

## Platform
Web / Mobile / Both — because …

## MVP scope
**In:** …
**Out (later):** …

## Business model

## Success metrics
1.
2.
3.

## Risks
| Risk | Likelihood | Mitigation |
|---|---|---|

## Recommendation
Go / No-go — because …
```

## Gate
Ask the owner to type `approve 1` to continue. If the owner says no-go, archive the brief and stop.
