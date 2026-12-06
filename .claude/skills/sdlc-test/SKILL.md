---
name: sdlc-test
description: Stage 7 of the SDLC - test plan, traceability matrix, unit/integration/E2E (Playwright web, Maestro mobile), accessibility and performance checks, bug reports and a pass/fail test report. Use at the end of every sprint and before every release, or when the owner says "/sdlc-test" or "test the app".
---

# Stage 7 — Testing

Lead agent: **qa-engineer**. Outputs: `docs/05-test/test-plan.md`,
`docs/05-test/test-report.md`, `docs/05-test/bugs/`.

## Checklist
- [ ] Traceability: every story's acceptance criteria → at least one test
- [ ] Unit + integration suites green
- [ ] Web E2E (Playwright) on desktop and mobile viewports
- [ ] Mobile E2E (Maestro) on Android emulator / iOS simulator if available; otherwise a manual checklist on Expo Go
- [ ] Accessibility scan (axe) — no serious violations
- [ ] Lighthouse performance ≥ 80 on key web pages
- [ ] Bugs filed with severity

## Test report template
```markdown
# Test report — <name> — sprint N — YYYY-MM-DD

## Summary
Result: PASS | FAIL   Stories tested: x/y   Open bugs: C0 H0 M0 L0

## Traceability
| Story | AC | Test | Result |
|---|---|---|---|

## Suites
| Suite | Passed | Failed | Skipped |
|---|---|---|---|

## Accessibility and performance

## Bugs
| ID | Title | Severity | Status |
|---|---|---|---|
```

## Bug template (`docs/05-test/bugs/BUG-XXX.md`)
Title · Severity · Environment · Steps · Expected · Actual · Evidence · Linked story

## Gate
PASS only when all acceptance criteria pass and no Critical/High bugs are open.
Failing tests go back to stage 6 as `fix/` tickets. On PASS, the owner types `approve 7`.
