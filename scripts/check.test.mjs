import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const script = join(root, 'scripts/check.mjs');

/** Runs the check on a copy, after `change` has edited it. */
function run(change = () => {}) {
  const dir = mkdtempSync(join(tmpdir(), 'team check '));
  for (const p of ['.claude', 'team', 'CLAUDE.md']) cpSync(join(root, p), join(dir, p), { recursive: true });
  change({
    edit: (file, from, to) => {
      const text = readFileSync(join(dir, file), 'utf8');
      assert.ok(text.includes(from), `${file} no longer contains: ${from}`);
      writeFileSync(join(dir, file), text.replaceAll(from, to));
    },
    remove: (file) => rmSync(join(dir, file)),
  });
  const r = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
  rmSync(dir, { recursive: true });
  return r;
}

test('the starter is consistent as it ships', () => {
  assert.equal(spawnSync(process.execPath, [script]).status, 0);
  assert.equal(run().status, 0);
});
test('a wrong name is found', () => assert.match(run((t) => t.edit('.claude/agents/qa.md', 'name: qa', 'name: tester')).stderr, /name is "tester", expected "qa"/));
test('an unquoted colon is found', () =>
  assert.match(run((t) => t.edit('.claude/agents/qa.md', 'description: "Checks work before it is delivered or published: pages, documents, numbers and links. Use it last, on finished work. It reports problems and does not fix them."', 'description: Checks work before it is delivered: pages, documents and links')).stderr, /put the description in quotes/));
test('a missing agent is found', () => assert.match(run((t) => t.remove('.claude/agents/writer.md')).stderr, /no agent file for `writer`/));
test('an agent the guide forgot is found', () => assert.match(run((t) => t.edit('CLAUDE.md', '| `finance` | Quotes, invoices, costs |\n', '')).stderr, /does not mention the agent finance/));
