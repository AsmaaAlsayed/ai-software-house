#!/usr/bin/env node
// Stop hook — "done means tests pass".
// When Claude tries to finish a turn and code has changed, run the test suite.
// If tests fail, exit 2: Claude is sent back to fix them instead of stopping.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

let raw = '';
process.stdin.on('data', (d) => (raw += d)).on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { /* ignore */ }
  if (input.stop_hook_active) process.exit(0); // already sent back once this turn: don't loop

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const pkgFile = path.join(root, 'package.json');
  if (!fs.existsSync(pkgFile)) process.exit(0);
  let pkg = {};
  try { pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8')); } catch { process.exit(0); }
  const testScript = (pkg.scripts || {}).test;
  if (!testScript || /no test specified/.test(testScript)) process.exit(0);

  // Only run when non-documentation files changed.
  const status = spawnSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' });
  if (status.status !== 0) process.exit(0); // not a git repo
  const changed = status.stdout.split('\n').map((l) => l.slice(3).trim()).filter(Boolean);
  const codeChanged = changed.some((f) => !f.startsWith('docs/') && !/\.md$/i.test(f));
  if (!codeChanged) process.exit(0);

  const run = spawnSync('npm', ['test', '--silent'], {
    cwd: root, encoding: 'utf8', shell: true, timeout: 540000,
    env: { ...process.env, CI: 'true' },
  });
  if (run.status === 0) process.exit(0);

  const out = `${run.stdout || ''}\n${run.stderr || ''}`.trim().split('\n').slice(-40).join('\n');
  process.stderr.write(`[verify] Tests are failing, so this work is not done (definition of done). Fix the failures, then finish. Last output:\n${out}\n`);
  process.exit(2);
});
