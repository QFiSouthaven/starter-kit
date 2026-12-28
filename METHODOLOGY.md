# METHODOLOGY — The Spec → Pinned Test → Verify Loop

## The Problem
The primary bottleneck in modern software engineering is no longer generation; it is verification. As AI models scale, the velocity of code production is outstripping the human capacity to audit it. This creates significant technical debt and security risk. GitClear data shows a ~4x growth in code duplication specifically tied to AI-written code, indicating that models often repeat patterns without understanding context. Veracode measured a security pass rate of only ~56% across 100+ models, proving that raw output is untrusted by default. With ~90% of engineering organizations currently evaluating AI dev-tool ROI, the industry requires a move from "probabilistic generation" to "mechanically verifiable engineering."

## The Loop
The development lifecycle follows a rigid, iterative cycle: **spec → code → run → byte-compare → fix → commit.**

**Spec** — The architect defines the requirements in a versioned specification. This document serves as the single source of truth for the desired behavior and the required output.

**Code** — The executor generates the implementation based strictly on the current specification, fulfilling the logic without deviating from the defined constraints.

**Run** — The program is executed as a subprocess with a fixed working directory, producing its actual stdout.

**Byte-compare** — A literal byte-for-byte comparison between the actual output and the pinned output. Any deviation, however minor, is a failure.

**Fix** — The architect analyzes the diff between actual and expected output and generates a minimal patch to align behavior with the spec.

**Commit** — Once the byte-comparison passes, the code and the updated version log are committed. Every check-in is a verified state change.

## The Artifacts
**CLAUDE.md Constitution** — The project's "operating system." It contains the high-level rules, architectural constraints, and the methodology for how agents must interact. It prevents the AI from drifting into "creative" solutions that violate the project's core design.

**SPEC.md Version Log** — Every iteration is recorded here. Each version entry contains three components: the semantic change description, the pinned expected output, and the test that proves it. Prior sections are never rewritten — corrections are appended, never silent edits.

**Pinned Outputs** — Byte-exact stdout contracts, derived directly from the program's output rules, never written "beside" them. If the program produces `Result: 42`, the pin is `Result: 42`. This removes ambiguity from the verification step.

**The Test Harness** — A small script that spawns the program with a fixed working directory and encoding and byte-compares its stdout to the pin — the developer never checks logs by hand.

## The Dual-Agent Pattern
A decoupled architecture separates "thinking" from "doing."

One agent acts as the **Architect**: writes the SPEC.md, verifies output, performs minimal patches. It owns the "why" and the "correctness."

A second agent acts as the **Executor**: writes the implementation code. It owns the "how."

If the executor's output fails checks, the architect re-rolls the generation exactly once; if it fails again, the architect patches minimally and records `fallback:true` in the log. This prevents the infinite regeneration loop by forcing architectural intervention when the executor can't land the file — and it keeps every line attributable.

## The Codebase-Wins Rule
In any conflict between a brief and the existing codebase, the codebase wins. If an instruction contradicts the established architecture, the architect updates the SPEC.md to reflect the codebase's truth.

Corrections are never hidden. When the codebase is updated to accommodate a new requirement, the spec documents that truth. This prevents "drift" where documentation says one thing and code does another.

## Proof
This methodology is battle-tested. It built Sxpr, a minimal Lisp programming language: 78 versions, 375 builtins, and 1,454 tests across 128 files, with a live browser playground.

The same method then shipped wordstats — a 7-file program, built in a single session, with every output pinned to the byte and verified by the automated loop. The system scales from complex languages to simple utilities without changing the underlying mechanics.

## Adopt It In 10 Minutes
1. **Initialize** — Create your project directory and copy in the kit templates.
2. **Configure** — Define your project's core constraints in `CLAUDE.md`.
3. **Spec** — Write the first version of your requirements in `SPEC.md`, including the pinned output.
4. **Execute** — Run the loop. The Architect/Executor cycle generates the first version of the code.
5. **Verify** — Run the pinned test. Once it passes, commit the version and move to the next requirement.
