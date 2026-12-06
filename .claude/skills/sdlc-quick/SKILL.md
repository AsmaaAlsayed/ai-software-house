---
name: sdlc-quick
description: Quick track for small changes (about a day or less, no new tables, screens, services, auth, payments or personal data) - a one-page spec, owner approval, test-first build, separate review, tests, then release. Use for bug fixes, copy changes, small UI tweaks and minor features, or when the owner says "/sdlc-quick" or "small change".
---

# Quick track (from BMAD Quick Flow)

Skips stages 1 to 5 for small, low-risk work. If during the work it turns out
to be bigger (a new table, screen, service, or auth/payment/personal data),
stop and move it to the Full track.

## Steps
1. The owner types `reset gates` if earlier approvals are still open, so this change gets its own approval.
2. **Spec**: the right agent (web-developer, mobile-developer or sre-support for bugs) writes `docs/quick/YYYY-MM-DD-<slug>.md` from the template, after reading `docs/constitution.md` and the relevant code.
3. **Gate**: show the owner the spec in 5 lines. The owner types `approve quick`. (Code is blocked until then.)
4. **Build**: follow the build loop in `sdlc-build`: branch, failing test, code, green, PR.
5. **Review**: the code-reviewer agent reviews in its own fresh context.
6. **Test**: run the full suite, plus the end-to-end test for the touched flow. Paste the real command output.
7. **Release**: staging first. Production needs the owner's `approve 9`.

## Spec template
~~~markdown
# Quick change: <title>
Date:  Type: bug | tweak | small feature

## Why
## What changes (user-visible)
## Acceptance criteria
- Given … When … Then …
## Files likely touched
## Test plan (which test fails first)
## Risk and rollback
~~~
