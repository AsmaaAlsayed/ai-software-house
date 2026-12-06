#!/usr/bin/env node
// UserPromptSubmit hook — records the OWNER's approvals.
// Only text the owner types reaches this hook, so Claude cannot approve a gate by itself.
//   approve 3        -> approves stage 3
//   approve quick    -> approves a quick-flow spec (small change)
//   reset gates      -> clears all approvals (start of a new change cycle)
const fs = require('fs');
const path = require('path');

let raw = '';
process.stdin.on('data', (d) => (raw += d)).on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { /* ignore */ }
  const prompt = String(input.prompt || '').trim();
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const file = path.join(root, 'docs', 'approvals.json');

  const load = () => {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
    catch { return { approved: {}, history: [] }; }
  };
  const save = (data) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  };
  const now = new Date().toISOString();

  const m = prompt.match(/^approve\s+(quick|\d{1,2})\b/i);
  if (m) {
    const gate = m[1].toLowerCase();
    if (gate !== 'quick' && (Number(gate) < 1 || Number(gate) > 10)) process.exit(0);
    const data = load();
    data.approved = data.approved || {};
    data.history = data.history || [];
    data.approved[gate] = now;
    data.history.push({ action: 'approve', gate, at: now });
    save(data);
    const what = gate === 'quick' ? 'the quick-flow spec' : `stage ${gate}`;
    console.log(`[gate] The owner approved ${what} at ${now}. It is recorded in docs/approvals.json. Mark it ✅ in docs/sdlc-status.md and continue to the next step.`);
    process.exit(0);
  }

  if (/^reset gates\b/i.test(prompt)) {
    const data = load();
    data.history = data.history || [];
    data.history.push({ action: 'reset', at: now, cleared: Object.keys(data.approved || {}) });
    data.approved = {};
    save(data);
    console.log('[gate] The owner cleared all approvals. A new change cycle starts: run stage 1, or the quick flow for a small change.');
    process.exit(0);
  }

  process.exit(0);
});
