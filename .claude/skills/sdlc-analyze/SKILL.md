---
name: sdlc-analyze
description: Cross-document consistency check before any code is written - traces every requirement through UX, architecture and backlog tickets, and checks everything against the constitution. Produces docs/04-plan/analysis.md with blocking issues. Use at the end of stage 5 before the owner approves the plan, or when the owner says "/sdlc-analyze" or "check the plan".
---

# Plan consistency check (from GitHub Spec Kit /analyze)

Lead agent: **qa-engineer**, working in its own fresh context, so it judges the
documents and not the conversation that produced them.

Inputs: constitution, idea brief, PRD, UX, architecture, ADRs, backlog.
Output: `docs/04-plan/analysis.md`.

## Checks
1. **Coverage:** every Must/Should story → at least one screen → at least one ticket → a test named in the ticket.
2. **Orphans:** screens, tables or tickets that no story asks for (scope creep).
3. **Contradictions:** the PRD says one thing and the UX or architecture says another (roles, fields, flows, limits).
4. **Constitution:** any plan item that breaks an article (for example, no RLS on a table or a stack change without an ADR).
5. **Ambiguity:** words like "fast", "simple", "secure" with no number or criterion.
6. **Order:** tickets that depend on something scheduled later.

## Report template
~~~markdown
# Analysis — <project> — YYYY-MM-DD
Verdict: READY | NOT READY

| ID | Severity | Type | Where | Problem | Fix |
|---|---|---|---|---|---|
| A-01 | CRITICAL | Constitution | architecture.md §2 | `orders` table has no RLS | add policy |

## Coverage
| Story | Screens | Tickets | Tests |
|---|---|---|---|
~~~

## Gate
Any CRITICAL item makes it NOT READY: send it back to the stage that owns the
problem. When READY, present the plan and this report together and ask the owner
to type `approve 5`.
