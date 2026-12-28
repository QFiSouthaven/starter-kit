# example — project brief

A project that USES the Sxpr language to make real programs. The interpreter lives at
`C:/Users/Falki/Documents/interpreter` (a sibling repo — never modify it from this project).

## What this project is
- Each version adds one Sxpr program (or extends one), spec'd first in SPEC.md.
- Every program pins its expected stdout in a header comment, byte-for-byte.
- Tests in `test/` spawn the interpreter (`node .../bin/sxpr.js <program>`) and byte-compare
  stdout to the pin — the Sxpr methodology, applied to programs instead of the language.
- The cycle is inherited from Sxpr itself: spec → code → run → verify → commit.

## Rules
- The interpreter is read-only from here. If a feature is missing, work around it and note it in SPEC.md.
- One feature per commit. Commit subject: `example vNN — <what>`.
- No dependencies. Node only; the interpreter is invoked as a subprocess, never imported.
- Programs live in the repo root as `.sxpr` files; input data lives in `data/`.
- The interpreter's §5 echo rule governs program output: only exact `define`/`display` heads are
  silent; every other top-level form echoes its value. Derive pins FROM this rule, never beside it.
- When the codebase contradicts a brief, the codebase wins and the spec documents the truth.

## Layout
- `SPEC.md` — the version log (what shipped, exact semantics, pinned outputs)
- `*.sxpr` — programs (`wordstats.sxpr`)
- `data/` — sample input files
- `test/` — node:test files that run programs and byte-compare to pins
- `package.json` — `{"type": "module"}` so node:test can import ESM

## How to run
- Run a program: `node ../interpreter/bin/sxpr.js wordstats.sxpr` (from this folder)
- Run the tests: `node --test test/wordstats.test.js`
