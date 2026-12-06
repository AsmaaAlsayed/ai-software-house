#!/usr/bin/env node
// PreToolUse hook (Write | Edit | MultiEdit | NotebookEdit)
// Blocks work that belongs to a stage whose previous gate the owner has not approved.
// Exit code 2 = blocked; the message on stderr goes back to Claude so it can explain and wait.
const fs = require('fs');
const path = require('path');

let raw = '';
process.stdin.on('data', (d) => (raw += d)).on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { process.exit(0); }
  const ti = input.tool_input || {};
  const target = ti.file_path || ti.notebook_path || ti.path;
  if (!target) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const rel = path.relative(root, path.resolve(root, target)).split(path.sep).join('/');
  if (rel.startsWith('..')) process.exit(0); // outside the project: not our business

  const block = (msg) => {
    process.stderr.write(`[gate] Blocked: ${msg}\nTell the owner which gate is missing and wait. The owner approves by typing exactly "approve <stage number>" (or "approve quick").\n`);
    process.exit(2);
  };

  if (rel === 'docs/approvals.json') {
    block('docs/approvals.json is written only by the owner\'s typed approvals.');
  }

  let approved = {};
  try { approved = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'approvals.json'), 'utf8')).approved || {}; }
  catch { approved = {}; }
  const has = (g) => Boolean(approved[g]);

  const rules = [
    { test: /^docs\/02-requirements\//, need: '1', what: 'requirements need an approved idea brief (stage 1)' },
    { test: /^docs\/03-design\/(ux\.md|prototype\/)/, need: '2', what: 'UX design needs an approved PRD (stage 2)' },
    { test: /^docs\/03-design\/(architecture\.md|adr\/)/, need: '3', what: 'architecture needs an approved UX design (stage 3)' },
    { test: /^docs\/04-plan\//, need: '4', what: 'planning needs an approved architecture (stage 4)' },
    { test: /^docs\/06-release\//, need: '8', what: 'release notes need approved test and security reports (stage 8)' },
  ];
  for (const r of rules) {
    if (r.test.test(rel) && !has(r.need)) block(r.what + '.');
  }

  // Free zones: other documentation and the handbook.
  if (rel.startsWith('docs/') || ['CLAUDE.md', 'README.md'].includes(rel)) process.exit(0);

  // Everything else is code, config or tests: needs an approved plan (stage 5) or an approved quick spec.
  if (!has('5') && !has('quick')) {
    block(`"${rel}" is code or project config. Code may be written only after the owner approves the plan (stage 5) or a quick-flow spec.`);
  }
  process.exit(0);
});
