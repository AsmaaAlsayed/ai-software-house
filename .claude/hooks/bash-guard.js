#!/usr/bin/env node
// PreToolUse hook (Bash | PowerShell)
// Hard rules for things that are hard to undo. Exit code 2 = blocked, reason goes back to Claude.
const fs = require('fs');
const path = require('path');

let raw = '';
process.stdin.on('data', (d) => (raw += d)).on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { process.exit(0); }
  const cmd = String((input.tool_input || {}).command || '');
  if (!cmd) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  let approved = {};
  try { approved = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'approvals.json'), 'utf8')).approved || {}; }
  catch { approved = {}; }

  const block = (msg) => {
    process.stderr.write(`[guard] Blocked: ${msg}\n`);
    process.exit(2);
  };

  // 1. Approvals are the owner's alone.
  if (/approvals\.json/i.test(cmd) && /(>|\btee\b|\bmv\b|\bcp\b|\brm\b|\bdel\b|\bsed\b|\bnode\b|\bpython|\bperl\b|Set-Content|Out-File|Add-Content|Remove-Item|Move-Item|Copy-Item)/i.test(cmd)) {
    block('docs/approvals.json can only change through the owner typing "approve <stage>".');
  }

  // 2. Protect main and git history.
  if (/\bgit\s+push\b[^\n]*\b(origin\s+)?(main|master)\b/i.test(cmd)) block('never push straight to main. Open a pull request with `gh pr create`.');
  if (/\bgit\s+push\b[^\n]*(\s--force\b|\s-f\b|--force-with-lease)/i.test(cmd)) block('force-push rewrites shared history. Ask the owner first.');
  if (/--no-verify\b/i.test(cmd)) block('--no-verify skips the checks that keep the code safe.');
  if (/\bgit\s+add\b[^\n]*(^|\s|\/)\.env(\.local|\.production)?(\s|$)/i.test(cmd)) block('.env files hold secrets and must never be committed.');

  // 3. Production releases need the owner's go-live (stage 9).
  const prod = /(\bvercel\b[^\n]*\s--prod\b|\beas\s+submit\b|\beas\s+build\b[^\n]*--profile[\s=]+production\b|\beas\s+update\b[^\n]*--(branch|channel)[\s=]+production\b)/i;
  if (prod.test(cmd) && !approved['9']) {
    block('this is a production release. It needs the owner\'s go-live: the owner types "approve 9" after reviewing staging.');
  }

  process.exit(0);
});
