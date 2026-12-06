---
name: sdlc-security
description: Stage 8 of the SDLC - defensive security review of the build (OWASP Top 10, OWASP Mobile, Supabase RLS, secrets, dependencies, personal data) with severity-rated findings. Use before every production release, or when the owner says "/sdlc-security" or "is it secure?".
---

# Stage 8 — Security review

Lead agent: **security-reviewer**. Output: `docs/05-test/security-report.md`.

## Checklist
- [ ] `npm audit` reviewed; high/critical dependencies fixed or justified
- [ ] No secrets in the repo or git history
- [ ] RLS enabled on every table; policies match the PRD roles
- [ ] Every server action / route / edge function checks auth and validates input
- [ ] Web: security headers (CSP, HSTS, X-Frame-Options), no XSS sinks, safe redirects
- [ ] Mobile: tokens in secure storage, HTTPS only, minimum permissions, no sensitive logs
- [ ] Personal data inventory + deletion path (Egypt PDPL / GDPR as applicable)
- [ ] Error messages don't leak internals

## Report template
```markdown
# Security report — <name> — YYYY-MM-DD
Verdict: PASS | BLOCKED

| ID | Finding | Severity | Where | Fix | Status |
|---|---|---|---|---|---|
```

## Gate
BLOCKED while any Critical or High finding is open. Fixes go back to stage 6.
On PASS, the owner types `approve 8` (this also unlocks the release notes).
