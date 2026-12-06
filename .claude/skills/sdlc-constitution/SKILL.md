---
name: sdlc-constitution
description: Stage 0 - write the project constitution, the short list of non-negotiable principles (quality, testing, security, UX, simplicity, stack) that every later stage and agent must obey. Use once at the start of a project, or when the owner says "/sdlc-constitution" or wants to change a project-wide rule.
---

# Stage 0 — Constitution (from GitHub Spec Kit)

Output: `docs/constitution.md`. Every agent reads it before working, and the
`sdlc-analyze` check flags any plan or code that breaks it.

## How
1. Start from the template below and the default stack in CLAUDE.md.
2. Ask the owner at most 3 questions, only where the answer changes a rule: target users and languages (Arabic / RTL?), web, mobile or both, any hard constraints (budget, hosting, deadline, compliance).
3. Keep it short: 8 to 12 articles, each one testable. A rule nobody can check is not a rule.
4. Show it to the owner. Changes later need the owner's say-so and a line in the amendment log.

## Template
~~~markdown
# Constitution: <project>
Version 1.0 — YYYY-MM-DD

## Articles
I.   **Simplicity first.** Build only what an approved story needs. No speculative features.
II.  **Test-first.** Every behaviour has a test written before the code, and it fails before it passes.
III. **Definition of done.** Acceptance criteria met, tests and lint green, reviewed by a separate agent, docs updated.
IV.  **Security by default.** Row Level Security on every table, input validated on the server, no secrets in the repo.
V.   **Privacy.** Collect only the personal data the PRD lists; every piece has a deletion path.
VI.  **Accessibility.** WCAG 2.1 AA on web; 44px touch targets and screen-reader labels on mobile.
VII. **One stack.** TypeScript, Next.js, Expo, Supabase. Any deviation needs an ADR.
VIII.**Small steps.** Tickets of a few hours, small pull requests, feature branches only.
IX.  **Languages.** <EN only | EN + AR with RTL from day one>
X.   **Performance.** Key pages under 2 s on 4G; lists paginated.

## Amendment log
| Date | Article | Change | Approved by |
|---|---|---|---|
~~~
