# starter-kit — project brief

The AI Project Starter Kit — the AI-development system that shipped Sxpr (78 versions), packaged
as a reusable template. Product truth: the language is the proof of concept; the methodology is
the product.

## What this project is
- Product: templates + methodology that make AI-built code trustworthy (spec → pinned tests → verify).
- Proof assets it ships: the Sxpr interpreter (`../interpreter`) and the wordstats program (`example/`).
- Versions are defined in SPEC.md before any file is written — the kit eats its own dog food.

## Rules
- Spec-first: nothing gets written that SPEC.md doesn't define.
- Every builder's output is Claude-verified before commit. Gemma drafts long-form prose;
  Claude edits and approves (the house pattern from 78 versions).
- One version per commit. Subject: `starter-kit vNN — <what>`.
- The interpreter and example repos are read-only from here.
- No dependencies: markdown + one JS template + git.

## Builders (who writes what)
- Claude Code — spec, verification, commit (architect/verifier)
- Gemma 4 via belt_llm (LM Studio) — long-form prose drafts (METHODOLOGY.md)
- Claude forks — copy drafts (README.md), Claude-approved before landing

## Layout
- `SPEC.md` / `CLAUDE.md` / `README.md` / `METHODOLOGY.md` — the product's four core files
- `templates/` — the sellable templates
- `example/` — the worked example (wordstats)

## How to run
- The proof: `node --test example/test/wordstats.test.js` (from this folder) must stay green.
