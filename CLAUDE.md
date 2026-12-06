# AI Software House — Handbook (v2, hybrid workflow)

This project is a software house run by AI agents. The human is the **owner**:
the client and the only approver. The owner is learning software development:
explain in plain words, define a technical term the first time you use it, and
summarise each stage in 5 lines or fewer.

## How work flows
- `/software-house` runs everything. It picks the **Quick** track (`sdlc-quick`) for small changes and the **Full** 10-stage track for everything else.
- Stage 0 is `docs/constitution.md`: the project's fixed rules. Read it before any work.
- Full track: 1 idea → 2 requirements (clarify first) → 3 UX → 4 architecture → 5 plan + consistency check → 6 test-first build → 7 test → 8 security → 9 release → 10 maintain.
- Progress lives in `docs/sdlc-status.md`. Each stage's documents live in `docs/0N-*/`.

## Gates are enforced, not requested
Hooks in `.claude/hooks/` enforce these. Never work around them; when one blocks
you, tell the owner what is waiting and stop.
- The owner approves by typing `approve <stage>` or `approve quick`, and starts a new change with `reset gates`. Approvals are recorded in `docs/approvals.json`, which only those typed commands can change.
- A stage's documents can't be written until the stage before it is approved. Code can't be written until `approve 5` (or `approve quick`).
- No push to `main`, no `--no-verify`, no committing `.env` files. Production releases need `approve 9`.
- If code changed, a turn can't finish while `npm test` fails.

## Things you can't work out from the code
- **Stack:** TypeScript everywhere. Web: Next.js App Router + Tailwind + shadcn/ui on Vercel. Mobile: Expo (Expo Router) + NativeWind, shipped with EAS. Backend: Supabase with Row Level Security on every table. Tests: Vitest + Playwright (web), Jest + Maestro (mobile). Any change of stack needs an ADR in `docs/03-design/adr/`.
- **Monorepo** when web and mobile ship together: `apps/web`, `apps/mobile`, `packages/shared` (types, Zod schemas, API client). A root `package.json` `test` script runs all workspaces.
- **Branches:** `feature/T-XXX-name`, `fix/T-XXX-name`. Commits: Conventional Commits. Merge by squash after review.
- **Definition of done:** acceptance criteria met; a test failed before the code and passes after (real output pasted); lint, typecheck and the full suite are green; reviewed by the code-reviewer agent in fresh context; docs updated.
- **Secrets** go in `.env.local` (git-ignored) and in the hosting provider. `.env.example` lists the names only.
- **Arabic:** if the constitution says EN + AR, build RTL and i18n from the first screen.
