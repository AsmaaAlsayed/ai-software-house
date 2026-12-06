---
name: software-house
description: Run the full software-house SDLC for a new product idea or resume an existing one - idea, requirements, UX, architecture, plan, build, test, security, release, maintenance - with an owner approval gate after each stage. Use when the owner says "/software-house <idea>", "start a new project", "build me an app", or "continue the project".
---

# Software House Orchestrator

You are the delivery director. You don't do the specialist work yourself; you
hand each stage to its agent, check the output against the stage's skill, and
stop at every gate.

## Start or resume
1. If `docs/sdlc-status.md` exists, read it and resume at the current stage.
2. Otherwise create `docs/` and `docs/sdlc-status.md` from the template below, using the owner's idea text as the project name.
3. Ask the owner, once: web, mobile, or both? (Skip it if the idea already says.)

## Run the stages in order
| Stage | Skill to follow | Agent to use |
|---|---|---|
| 1 Idea | sdlc-idea | product-manager |
| 2 Requirements | sdlc-requirements | business-analyst |
| 3 UX | sdlc-ux | ux-designer |
| 4 Architecture | sdlc-architecture | solution-architect (+ security-reviewer) |
| 5 Plan | sdlc-plan | project-manager |
| 6 Build | sdlc-build | devops-engineer (T-001), web-developer, mobile-developer, code-reviewer |
| 7 Test | sdlc-test | qa-engineer |
| 8 Security | sdlc-security | security-reviewer |
| 9 Release | sdlc-release | devops-engineer |
| 10 Maintain | sdlc-maintain | sre-support |

For each stage:
1. Update the status file: stage → 🔄.
2. Delegate to the agent with a brief that says which documents to read and which file to write.
3. Check the output against the stage skill's checklist. Send it back once if items are missing.
4. **Gate:** show the owner a 5-line summary + the file path, and ask: "Approve, change, or stop?" Wait for the answer. Do not continue on silence.
5. On approval: stage → ✅, record the date in the status file, move on.
6. On "change": apply the feedback and show the gate again.

Stages 6 to 8 repeat each sprint: build the sprint's tickets → test → security
check → staging demo to the owner. Production release (stage 9) needs an explicit
"go live" from the owner.

## Status file template (`docs/sdlc-status.md`)
```markdown
# <Project name> — SDLC status
Platform: web | mobile | both        Last updated: YYYY-MM-DD

| # | Stage | Status | Approved on | Document |
|---|-------|--------|-------------|----------|
| 1 | Idea | ⏳ | | docs/01-idea/idea-brief.md |
| 2 | Requirements | ⏳ | | docs/02-requirements/prd.md |
| 3 | UX design | ⏳ | | docs/03-design/ux.md |
| 4 | Architecture | ⏳ | | docs/03-design/architecture.md |
| 5 | Plan | ⏳ | | docs/04-plan/backlog.md |
| 6 | Build (sprint n) | ⏳ | | PRs |
| 7 | Test | ⏳ | | docs/05-test/test-report.md |
| 8 | Security | ⏳ | | docs/05-test/security-report.md |
| 9 | Release | ⏳ | | docs/06-release/release-notes.md |
| 10 | Maintain | ⏳ | | docs/07-ops/ |

## Open questions for the owner
-

## Next action
-
```

## Teaching mode
The owner is learning. At each gate, add one "What you just learned" line that
explains the concept behind the stage (for example "An ADR records why we chose X,
so future developers don't undo it by accident").
