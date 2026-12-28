// templates/pin.test.js — the pinned-output test harness.
// Copy into your project's test/ folder, set the four constants, run: node --test
// The rule it enforces: a program's stdout is a contract. The pin lives in the program's header
// comment AND here; this test byte-compares reality against it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));

// --- configure these four ----------------------------------------------------
const BIN = join(HERE, '..', 'bin', 'cli.js'); // the executable that runs your program
const PROGRAM = join(HERE, '..', 'main.ext');  // the file to run (use [] if the CLI needs none)
const CWD = join(HERE, '..');                  // working dir the program runs in (usually its folder)
const EXPECTED = '';                           // pinned stdout, byte-exact, e.g. '15\n10\n'
// -----------------------------------------------------------------------------

test('program stdout matches its pin', () => {
  const args = typeof PROGRAM === 'string' ? [PROGRAM] : PROGRAM;
  const r = spawnSync(process.execPath, [BIN, ...args], { cwd: CWD, encoding: 'utf8' });
  assert.strictEqual(r.status, 0, `exit ${r.status}: ${r.stderr}`);
  assert.strictEqual(r.stdout, EXPECTED);
});
