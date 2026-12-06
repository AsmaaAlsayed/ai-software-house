# AI Software House — Claude Code kit (v2, hybrid workflow)

A team of 12 AI agents and 14 skills that take an idea through a professional SDLC
for **web (Next.js)** and **mobile (React Native + Expo)** apps. It combines:

| Idea | Taken from | Where in the kit |
|---|---|---|
| 10 stages with an owner approval at each gate | the original kit | `software-house` skill |
| Quick track for small changes | BMAD Method (Quick Flow) | `sdlc-quick` |
| Constitution, clarify step, consistency check before code | GitHub Spec Kit | `sdlc-constitution`, `sdlc-requirements`, `sdlc-analyze` |
| Red-green test-first building, separate reviewer | Superpowers | `sdlc-build`, `code-reviewer` agent |
| Hooks that enforce the rules, fresh-context review | Anthropic (Claude Code team) | `.claude/hooks/`, `.claude/settings.json` |

## Install (Windows)

1. Prerequisites: Node.js LTS, Git, GitHub CLI (`winget install GitHub.cli`, then `gh auth login`), Claude Code.
2. If you **cloned this repository**, `.claude/` and `.mcp.json` are already in place: skip to step 3. To add the kit to another project, copy `.claude/`, `CLAUDE.md` and `.mcp.json` into it.
3. In this folder: `git init`, then `claude`. Approve the project MCP servers and the project hooks if asked.
4. Check: ask Claude "List the project subagents in .claude/agents" (12 agents), and type `/` to see `software-house` and the `sdlc-*` skills. (The `/agents` wizard was removed in Claude Code 2.1.198.)

## Use

Keep [the one-page cheat sheet](docs/CHEATSHEET.md) open while you work.

```
/software-house "A booking app for barbershops in Cairo, web admin + mobile app for customers"
```

The team stops after each stage. You reply with:

| You type | What it does |
|---|---|
| `approve 1` … `approve 9` | Approves that stage; the next stage unlocks |
| `approve quick` | Approves a quick-change spec (small fixes and tweaks) |
| `reset gates` | Clears approvals at the start of a new feature or change |
| anything else | Feedback; the agent revises and asks again |

Code stays locked until you type `approve 5`. Production releases stay locked until `approve 9`.
Every approval is logged with its time in `docs/approvals.json`.

## What the hooks enforce

| Hook | Blocks |
|---|---|
| `approve.js` | Records your typed approvals; nothing else can write them |
| `gate-guard.js` | Writing a stage's documents before the previous stage is approved; writing code before `approve 5` / `approve quick` |
| `bash-guard.js` | Pushing to `main`, force-push, `--no-verify`, committing `.env`, production deploys before `approve 9` |
| `verify-on-stop.js` | Finishing a turn while `npm test` fails after code changed |

## Customise

Everything is plain Markdown and small Node.js scripts. If an agent's output is weak,
edit its file in `.claude/agents/` or its stage skill. If a hook is too strict, edit
its rule in `.claude/hooks/`.
