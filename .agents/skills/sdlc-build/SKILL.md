---
name: sdlc-build
description: Stage 6 of the SDLC - implement the current sprint's tickets test-first on feature branches, with code review on every pull request, for web (Next.js) and mobile (Expo). Use when the plan is approved, or when the owner says "/sdlc-build", "start the sprint", or "build T-XXX".
---

# Stage 6 — Build

Agents: **devops-engineer** (T-001 setup), **web-developer**, **mobile-developer**,
**code-reviewer**.

## Loop for each ticket (in dependency order)
1. Mark the ticket "In progress" in `docs/04-plan/backlog.md`.
2. Pick the owner agent named on the ticket.
3. The agent: creates a branch → writes failing tests → implements → lint, typecheck, test → opens a PR.
4. **code-reviewer** reviews. If there are "Must fix" items, send them back to the agent. Repeat until approved.
5. Merge (squash) into `main`. Mark the ticket "Done".
6. Tell the owner in 2 lines what is now working and how to see it (staging URL / Expo QR).

Independent tickets (for example a web screen and a mobile screen that use the same
finished API) may be built in parallel by different agents.

## First-time setup commands (T-001 reference)
```bash
# web
npx create-next-app@latest apps/web --ts --tailwind --eslint --app --src-dir
# mobile
npx create-expo-app@latest apps/mobile --template tabs
# backend
npx supabase init && npx supabase start
```

## End of sprint
Run stage 7 (sdlc-test) and stage 8 (sdlc-security) on the sprint, then demo
on staging to the owner. Carry over unfinished tickets with a reason.

## Rules
- No ticket is done without tests.
- Never push directly to `main`.
- If a ticket reveals a missing requirement, stop and raise it as an open question for the owner.
