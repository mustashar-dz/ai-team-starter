#!/usr/bin/env node
// Checks that the agents, the skills and the company guide agree. No dependency.
//   node scripts/check.mjs [folder]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/i, '$1');
const problems = [];
const notes = [];
const read = (p) => readFileSync(join(decodeURIComponent(root), p), 'utf8');
const list = (p) => (existsSync(join(decodeURIComponent(root), p)) ? readdirSync(join(decodeURIComponent(root), p)) : []);

function header(file) {
  const m = read(file).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return problems.push(`${file}: no header between --- lines`), null;
  const fields = {};
  for (const line of m[1].split(/\r?\n/)) {
    const f = line.match(/^([\w-]+):\s*(.*)$/);
    if (!f) continue;
    // YAML reads an unquoted ": " as a new field, and the agent does not load.
    if (/^[^"'|>[{].*:\s/.test(f[2])) problems.push(`${file}: put the ${f[1]} in quotes, it contains ": "`);
    fields[f[1]] = f[2].replace(/^(["'])(.*)\1$/, '$2');
  }
  if (!m[2].trim()) problems.push(`${file}: no instructions after the header`);
  return fields;
}

const agents = list('.claude/agents').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
if (!agents.length) problems.push('.claude/agents: no agent found');
const guide = existsSync(join(decodeURIComponent(root), 'CLAUDE.md')) ? read('CLAUDE.md') : (problems.push('CLAUDE.md is missing'), '');

for (const id of agents) {
  const file = `.claude/agents/${id}.md`;
  const h = header(file);
  if (!h) continue;
  if (h.name !== id) problems.push(`${file}: name is "${h.name ?? ''}", expected "${id}"`);
  if (!h.description || h.description.length < 40) problems.push(`${file}: the description must say when to use this agent`);
  if (!guide.includes(`\`${id}\``)) problems.push(`CLAUDE.md does not mention the agent ${id}`);
}
for (const id of list('.claude/skills').filter((f) => !f.startsWith('.'))) {
  const file = `.claude/skills/${id}/SKILL.md`;
  if (!existsSync(join(decodeURIComponent(root), file))) problems.push(`${file} is missing`);
  else {
    const h = header(file);
    if (h && h.name !== id) problems.push(`${file}: name is "${h.name ?? ''}", expected "${id}"`);
    if (h && !h.description) problems.push(`${file}: no description`);
  }
}
// Every agent a table or a workflow names must exist.
const tables = guide.split('\n').filter((l) => l.startsWith('| `')).map((l) => l.match(/`([\w-]+)`/)[1]);
const flows = existsSync(join(decodeURIComponent(root), 'team/workflows.md')) ? [...read('team/workflows.md').matchAll(/`([\w-]+)`/g)].map((m) => m[1]) : [];
for (const id of new Set([...tables, ...flows])) if (!agents.includes(id)) problems.push(`no agent file for \`${id}\``);
if (/\[(?:Company name|Name|One sentence)\]/.test(guide)) notes.push('CLAUDE.md still has lines in brackets to fill in');

for (const n of notes) console.log(`note: ${n}`);
if (problems.length) {
  for (const p of problems) console.error(`problem: ${p}`);
  process.exitCode = 1;
} else console.log(`ok: ${agents.length} agents, all consistent`);
