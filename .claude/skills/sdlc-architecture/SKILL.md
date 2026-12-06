---
name: sdlc-architecture
description: Stage 4 of the SDLC - system architecture, data model with RLS, API contracts, repository layout, environments and ADRs, reviewed by security. Use after UX is approved, or when the owner says "/sdlc-architecture" or "design the system".
---

# Stage 4 — Architecture

Lead agent: **solution-architect**, reviewed by **security-reviewer**.
Output: `docs/03-design/architecture.md` + `docs/03-design/adr/NNNN-title.md`.

## Checklist
- [ ] Component diagram (Mermaid)
- [ ] ER diagram + table definitions + RLS policy for every table
- [ ] API / data access contract for each user story
- [ ] Auth model: providers, roles, session handling
- [ ] Repository layout (single app or monorepo)
- [ ] Environments + environment variable names
- [ ] Non-functional design (caching, pagination, uploads, backups, logging)
- [ ] ADR for each choice that differs from the default stack
- [ ] Security review section filled in

## Architecture template
~~~markdown
# Architecture: <name>

## 1. Context and components
```mermaid
flowchart LR
  Web[Next.js web] --> SB[(Supabase)]
  Mobile[Expo app] --> SB
  SB --> Auth & DB[(Postgres)] & Storage & Fn[Edge Functions]
```

## 2. Data model
```mermaid
erDiagram
  PROFILE ||--o{ ORDER : places
```
| Table | Columns | RLS policy |
|---|---|---|

## 3. API contracts
| Story | Operation | Input (Zod) | Output | Auth |
|---|---|---|---|---|

## 4. Auth and roles
## 5. Repository layout
## 6. Environments and config
| Variable | Used by | Secret? |
|---|---|---|
## 7. Non-functional design
## 8. Risks
## 9. Security review (by security-reviewer)
~~~

## ADR template
```markdown
# ADR-NNNN: <decision>
Date:  Status: Proposed | Accepted | Superseded
## Context
## Decision
## Alternatives considered
## Consequences
```

## Gate
Security review has no open Critical/High issues → the owner types `approve 4`.
