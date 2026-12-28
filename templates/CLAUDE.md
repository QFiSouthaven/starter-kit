# {{PROJECT NAME}} — project brief

{{One sentence: what this project is and what it ships.}}

## What this project is
- Each version adds one feature or program, spec'd first in SPEC.md.
- Every program pins its expected output in a header comment, byte-for-byte.
- Tests in `test/` run the program and byte-compare its output to the pin.
- The cycle: spec → code → run → verify → commit.

## Rules
- One feature per commit. Commit subject: `{{PREFIX}} vNN — <what>`.
- Define exactly which forms of your program produce output, and derive every pin FROM that rule,
  never beside it. (In Sxpr: only `define`/`display` heads are silent; everything else echoes.)
- Every builder's output is verified before commit. If an AI executor's output fails checks,
  patch minimally and record it as a fallback — never silently rewrite.
- When the codebase contradicts the brief, the codebase wins and the spec documents the truth.
- No dependencies unless the spec says otherwise.
- External repos/services this project reads are read-only.

## Layout
- `SPEC.md` — the version log (what shipped, exact semantics, pinned outputs)
- {{source dirs — e.g. src/, bin/, or a single file}}
- `test/` — tests that run the program and byte-compare to pins
- `package.json` / `.gitattributes` — see templates/

## How to run
- Program: {{run command}}
- Tests: {{test command}}
