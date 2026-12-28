// example/test/wordstats.test.js — the kit's worked example: runs wordstats.sxpr through the
// Sxpr interpreter and byte-compares stdout to the pinned header. This copy lives in the
// starter-kit; the interpreter resolves at ../../interpreter (the kit sits beside it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const INTERPRETER = join(ROOT, '..', '..', 'interpreter', 'bin', 'sxpr.js');

test('wordstats.sxpr stdout matches its pinned header', () => {
  const r = spawnSync(process.execPath, [INTERPRETER, 'wordstats.sxpr'], { cwd: ROOT, encoding: 'utf8' });
  assert.strictEqual(r.status, 0, `interpreter exited ${r.status}: ${r.stderr}`);
  assert.strictEqual(r.stdout, '15\n10\n');
});
