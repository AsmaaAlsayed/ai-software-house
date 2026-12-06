---
name: sdlc-plan
description: Stage 5 of the SDLC - break the approved design into a sprint backlog of small tickets with acceptance criteria, owner agent, dependencies and estimates. Use after architecture is approved, or when the owner says "/sdlc-plan", "plan the sprints", or "what's next".
---

# Stage 5 — Planning

Lead agent: **project-manager**. Output: `docs/04-plan/backlog.md`.

## Checklist
- [ ] T-001 is project setup + CI (devops-engineer)
- [ ] Every Must story is covered by at least one ticket
- [ ] Each ticket: stories, acceptance criteria, owner agent, dependencies, size S/M/L
- [ ] 1-week sprints, each with a goal and a visible demo
- [ ] Definition of done copied from CLAUDE.md
- [ ] Risks and what to cut if time runs short

## Template
```markdown
# Backlog: <name>

## Definition of done
Acceptance criteria met · tests pass · lint/types clean · reviewed · docs updated

## Sprint 1 — goal: <user can sign up and log in on web and mobile>
| Ticket | Title | Stories | Owner | Depends on | Size | Status |
|---|---|---|---|---|---|---|
| T-001 | Repo, tooling, CI | — | devops-engineer | — | M | To do |
| T-002 | DB schema + RLS: profiles | US-001 | web-developer | T-001 | S | To do |

### T-002 details
Acceptance criteria:
- …

## Sprint 2 — goal: …

## Risks and cut list
```

## Gate
Run the `sdlc-analyze` consistency check first. When it says READY, show the plan and the
analysis together; the owner types `approve 5`, which unlocks code. Then start stage 6 with sprint 1.
