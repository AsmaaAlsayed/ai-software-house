# AI Software House: Cheat Sheet

Describe it, read what comes back, type `approve N`. Open the project folder, then run `claude`.

## Start

| To do this | Type |
| --- | --- |
| New app | `/software-house "what the app does and who uses it"` |
| Continue where you stopped | `/software-house` |
| Small fix or tweak | `reset gates`, then `/software-house "fix: …"` |
| Big new feature | `reset gates`, then `/software-house "feature: …"` |
| See progress | open `docs/sdlc-status.md` |

## Approve (always at the start of the message, one per message)

| Stage | You check | Type |
| --- | --- | --- |
| 1 Idea | Right idea, right size? | `approve 1` |
| 2 Requirements | Nothing missing? | `approve 2` |
| 3 UX | Flow feels right? | `approve 3` |
| 4 Architecture | Summary makes sense? | `approve 4` |
| 5 Plan | Check says READY? | `approve 5` (code unlocks) |
| 6 Build | Try it on staging or phone | (no approval) |
| 7 Test | Report says PASS? | `approve 7` |
| 8 Security | No Critical or High? | `approve 8` |
| 9 Release | Staging works? | `approve 9` (go live) |
| Quick change | One-page spec OK? | `approve quick` |

Not happy? Don't approve. Reply with what to change.

## Blocked messages

| Starts with | Means | You |
| --- | --- | --- |
| `[gate] Blocked` | Waiting for your approval | Read, then approve |
| `[guard] Blocked` | Risky action stopped | Nothing |
| `[verify] Tests are failing` | Fixing tests first | Wait |

## Golden rules

- Never approve what you don't understand. Ask "explain this like I'm new to it".
- Test on staging before `approve 9`.
- First project: a small practice app.
