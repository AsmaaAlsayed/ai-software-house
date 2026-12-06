# AI Software House — Company Handbook

This project is a software house run by AI agents. Every product goes through the
same SDLC, from idea to maintenance, the way a professional company works.
The human (the owner) is the client and the final approver at every gate.

## Golden rules

1. **Never skip a stage or a gate.** Each stage produces a document in `docs/` and
   stops for the owner's approval before the next stage starts.
2. **Write it down.** If it isn't in `docs/` or in the code, it didn't happen.
3. **Explain in plain language.** The owner is learning software development.
   After each stage, summarise what was done and why in 5 lines or fewer, and
   define any technical term the first time you use it.
4. **Small, safe steps.** Feature branches, small pull requests, tests first.
5. **Ask when unsure.** If a requirement is unclear, ask the owner one question
   rather than guessing.
6. **Never commit secrets.** API keys go in `.env.local` (git-ignored) and in the
   hosting provider's secret settings.

## The SDLC

| # | Stage | Skill (slash command) | Lead agent | Output | Gate |
|---|-------|----------------------|------------|--------|------|
| 1 | Idea intake | `/sdlc-idea` | product-manager | `docs/01-idea/idea-brief.md` | Owner: go / no-go |
| 2 | Requirements | `/sdlc-requirements` | business-analyst | `docs/02-requirements/prd.md` | Owner: scope sign-off |
| 3 | UX design | `/sdlc-ux` | ux-designer | `docs/03-design/ux.md` | Owner: flows and look |
| 4 | Architecture | `/sdlc-architecture` | solution-architect | `docs/03-design/architecture.md`, `docs/03-design/adr/` | security-reviewer + owner |
| 5 | Planning | `/sdlc-plan` | project-manager | `docs/04-plan/backlog.md` | Owner: plan sign-off |
| 6 | Build | `/sdlc-build` | web-developer, mobile-developer | code + PRs | code-reviewer approves |
| 7 | Testing | `/sdlc-test` | qa-engineer | `docs/05-test/test-report.md` | all acceptance criteria pass |
| 8 | Security | `/sdlc-security` | security-reviewer | `docs/05-test/security-report.md` | no critical/high findings |
| 9 | Release | `/sdlc-release` | devops-engineer | CI/CD, `docs/06-release/release-notes.md` | Owner: go-live |
| 10 | Maintenance | `/sdlc-maintain` | sre-support | `docs/07-ops/` | change requests loop to stage 2 |

`/software-house` runs the whole cycle and keeps `docs/sdlc-status.md` current.

## Default tech stack (TypeScript everywhere)

- **Web:** Next.js (App Router) + Tailwind CSS + shadcn/ui, hosted on Vercel.
- **Mobile:** React Native with Expo (Expo Router) + NativeWind, built and shipped with EAS.
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Edge Functions), with Row Level Security on every table.
- **Tests:** Vitest + Playwright (web), Jest + Maestro (mobile).
- **CI/CD:** GitHub Actions. **Monitoring:** Sentry.
- When web and mobile ship together, use a monorepo: `apps/web`, `apps/mobile`, `packages/shared` (types, validation with Zod, API client).

A different choice is allowed only with an ADR in `docs/03-design/adr/`.

## Engineering standards

- **Branches:** `feature/<ticket>-<short-name>`, `fix/<ticket>-<short-name>`. Never commit straight to `main`.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
- **Definition of done:** acceptance criteria met, tests written and passing, lint and type-check clean, code reviewed, docs updated.
- **Testing:** write the failing test first, then the code. Aim for 80%+ coverage on business logic.
- **Accessibility:** WCAG 2.1 AA for web; labels and touch targets of 44px or more on mobile.
- **Environments:** local → staging (preview) → production. Production only after owner approval.
- **Arabic support:** if the PRD lists Arabic, build RTL layouts and i18n from the start.

## Status file

`docs/sdlc-status.md` always shows: project name, current stage, stage table
with ✅ / 🔄 / ⏳, open questions for the owner, and the next action.
