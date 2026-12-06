---
name: sdlc-build
description: Stage 6 of the SDLC - build the sprint's tickets with strict test-first (red, green, refactor), small pull requests, evidence of real command output, and review by a separate code-reviewer agent in fresh context, for web (Next.js) and mobile (Expo). Use after the owner approves the plan (approve 5) or a quick spec, or when the owner says "/sdlc-build", "start the sprint", or "build T-XXX".
---

# Stage 6 — Build (Superpowers discipline + Anthropic's verification practice)

Agents: **devops-engineer** (T-001 setup), **web-developer**, **mobile-developer**,
**code-reviewer**. Code is blocked by a hook until `approve 5` or `approve quick`.

## Loop for each ticket (in dependency order)
1. **Prepare.** Mark the ticket "In progress". The builder reads the ticket, its stories, the screens, the architecture section and `docs/constitution.md`. If anything is unclear, stop and ask the owner one question. Don't guess.
2. **Branch.** `git checkout -b feature/T-XXX-short-name` (or `fix/…`).
3. **Red.** Write the test for the first acceptance criterion. Run it and **see it fail for the right reason**. Paste the failing output.
4. **Green.** Write the smallest code that passes. Run the test. Paste the passing output.
5. **Refactor.** Clean up with the tests green. Repeat 3 to 5 for each acceptance criterion.
6. **Verify.** Run lint, typecheck and the whole test suite. Paste the real output. "It should work" is not evidence.
7. **PR.** Commit (Conventional Commits), push the branch, `gh pr create` with: ticket, what changed, how to test it, the test output, and screenshots for UI.
8. **Review in fresh context.** Hand the PR to the **code-reviewer** agent. It has never seen how the code was written, so it judges only the result. "Must fix" items go back to step 3.
9. **Merge.** Squash-merge once approved. Mark the ticket "Done". Tell the owner in 2 lines what now works and how to see it (staging URL or Expo QR code).

Independent tickets (for example a web screen and a mobile screen using a finished
API) may run in parallel, each in its own branch or git worktree.

## Enforced automatically
- No code before the plan approval (gate hook).
- No push to `main`, no `--no-verify`, no committing `.env` (bash guard).
- You cannot finish a turn with failing tests after code changed (stop hook).

## First-time setup (T-001 reference)
```bash
npx create-next-app@latest apps/web --ts --tailwind --eslint --app --src-dir
npx create-expo-app@latest apps/mobile --template tabs
npx supabase init && npx supabase start
```
Add a root `package.json` with npm workspaces and a `test` script that runs every
workspace's tests, so the stop hook can check them.

## End of sprint
Run stage 7 (sdlc-test) and stage 8 (sdlc-security), then demo on staging to the owner.
