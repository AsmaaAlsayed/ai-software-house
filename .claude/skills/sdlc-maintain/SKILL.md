---
name: sdlc-maintain
description: Stage 10 of the SDLC - maintenance and operations - bug triage, change requests, incidents with blameless postmortems, monthly dependency and security updates, monitoring review. Use after launch, or when the owner says "/sdlc-maintain", reports a bug, asks for a change, or says something is broken in production.
---

# Stage 10 — Maintenance

Lead agent: **sre-support**. Outputs in `docs/07-ops/`.

## Triage every request
| Type | Route |
|---|---|
| Bug or small change | owner types `reset gates` → **Quick track** (`sdlc-quick`) |
| Large bug or change request | owner types `reset gates` → impact note → **Full track** from stage 1 or 2 (PRD change log) |
| Incident | severity → mitigate (rollback) → fix → postmortem |
| Question | answer and add to `docs/07-ops/faq.md` |

## Incident severities
- SEV1: production down or data at risk → act now, roll back first.
- SEV2: a main feature is broken for many users → fix within a day.
- SEV3: minor or with a workaround → next sprint.

## Postmortem template (`docs/07-ops/postmortems/YYYY-MM-DD-title.md`)
```markdown
# Postmortem: <title>   Severity:   Date:
## Summary
## Impact (who, how long)
## Timeline
## Root cause
## What went well / what didn't
## Action items (owner, due date)
```
Blameless: describe systems and decisions, not people.

## Monthly maintenance checklist (`docs/07-ops/maintenance-log.md`)
- [ ] `npm outdated` + patch/minor updates, tests green
- [ ] Expo SDK / Next.js major upgrade check
- [ ] `npm audit`
- [ ] Sentry top errors reviewed
- [ ] Backup restore tested
- [ ] Store policy / OS version changes reviewed
