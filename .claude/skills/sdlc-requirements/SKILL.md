---
name: sdlc-requirements
description: Stage 2 of the SDLC - write the PRD with user roles, user stories, Given/When/Then acceptance criteria, business rules and non-functional requirements; also used to process change requests. Use after the idea brief is approved, or when the owner says "/sdlc-requirements", "write the PRD", or "change request".
---

# Stage 2 — Requirements (PRD)

Lead agent: **business-analyst**. Output: `docs/02-requirements/prd.md`.

## Clarify first (from Spec Kit /clarify)
Before writing stories, list every gap in the idea brief that would change what gets built
(roles, limits, edge cases, data, integrations). Ask the owner at most 5 questions, one at a
time, each with a recommended answer. Record each question and answer under "Clarifications".

## Checklist
- [ ] Clarifications section filled (or "none needed")
- [ ] Every user role listed with its permissions
- [ ] Every story has an ID, a MoSCoW priority and 2 to 5 testable acceptance criteria
- [ ] Business rules and validations written out
- [ ] Data the app stores (and which of it is personal data)
- [ ] Integrations (payments, maps, notifications, email, WhatsApp…)
- [ ] Non-functional: performance, security, privacy, accessibility, languages/RTL, devices and browsers
- [ ] Out-of-scope list and open questions
- [ ] Change log section

## Template
```markdown
# PRD: <name>   v1.0   Status: Draft | Approved

## 1. Overview
Goal, link to the idea brief, MVP definition.

## 2. User roles
| Role | Description | Can do |
|---|---|---|

## 3. User stories
### US-001 <title>  (Must)
As a <role>, I want <goal>, so that <benefit>.
**Acceptance criteria**
- AC1: Given … When … Then …
- AC2: Given … When … Then …

## 4. Business rules
- BR-001 …

## 5. Data
| Entity | Key fields | Personal data? | Retention |
|---|---|---|---|

## 6. Integrations

## 7. Non-functional requirements
- Performance: pages load in < 2 s on 4G
- Security & privacy:
- Accessibility: WCAG 2.1 AA
- Languages: EN / AR (RTL)?
- Supported: latest 2 versions of Chrome, Safari, Edge; Android 10+, iOS 16+

## 8. Out of scope

## 9. Clarifications
| Question | Answer | Date |
|---|---|---|

## 9b. Open questions

## 10. Change log
| Date | Change | Reason | Impact |
|---|---|---|---|
```

## Gate
The owner signs off the scope by typing `approve 2`. After that, any new scope = a change request (log it, estimate it, get approval).
