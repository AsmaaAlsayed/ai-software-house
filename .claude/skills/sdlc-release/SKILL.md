---
name: sdlc-release
description: Stage 9 of the SDLC - release and deploy - staging verification, Vercel production deploy for web, EAS build and store submission for mobile, DB migrations, versioning, release notes, rollback plan and monitoring. Use when test and security gates pass, or when the owner says "/sdlc-release", "deploy" or "go live".
---

# Stage 9 — Release and deploy

Lead agent: **devops-engineer**. Output: `docs/06-release/release-notes.md`.

## Pre-flight checklist
- [ ] Test report = PASS, security report = PASS
- [ ] Staging deploy verified by the owner
- [ ] Database backup taken; migrations tested on staging
- [ ] Environment variables set in Vercel / EAS for production
- [ ] Version bumped (SemVer) and changelog written
- [ ] Rollback plan written
- [ ] Owner typed `approve 9` (production commands are blocked by a hook until then)

## Web (Vercel)
1. Merge to `main` → production deploy (or `vercel --prod`).
2. Smoke-test the key flows on the production URL.
3. Rollback: "Promote" the previous deployment in Vercel.

## Mobile (Expo EAS)
1. `eas build --platform all --profile production`
2. `eas submit --platform android` (Google Play internal → closed → production track)
3. `eas submit --platform ios` (TestFlight → App Store review)
4. The owner needs: a Google Play developer account and an Apple Developer Program membership. Store listing: screenshots, description, privacy policy URL, data-safety form.
5. JavaScript-only hotfixes later: `eas update --branch production`.

## Release notes template
```markdown
# Release vX.Y.Z — YYYY-MM-DD
## New
## Fixed
## Known issues
## Migrations
## Rollback plan
```

## After release
Sentry is receiving events, uptime checks are on, `git tag vX.Y.Z` is pushed, and the status file moves to stage 10.
