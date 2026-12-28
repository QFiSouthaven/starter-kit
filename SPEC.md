# starter-kit — spec

The AI Project Starter Kit: the AI-development system that shipped Sxpr (78 versions, 375 builtins,
1,454 tests) packaged as templates any project can adopt. Owner-approved product track, 2026-12-27:
"the language is the proof of concept, the methodology is the product" — owner, Gemma 4 and market
research agree.

## v1.0 — the kit skeleton (this version)

### File set (the complete v1.0 deliverable)
- `README.md` — the product page: what it is, who it's for, what's inside, the proof
- `CLAUDE.md` — this project's own constitution (an instance of `templates/CLAUDE.md`)
- `SPEC.md` — this file: the kit's own version log (the method applied to itself)
- `METHODOLOGY.md` — the whitepaper: the Spec → Pinned Test → Verify loop, codified (Gemma-drafted, Claude-verified)
- `templates/CLAUDE.md` — generic project constitution, {{PLACEHOLDER}} form
- `templates/SPEC.md` — the spec format: the `## vNN — feature` section contract
- `templates/pin.test.js` — generic pinned-output test harness (spawn a CLI, byte-compare stdout)
- `templates/package.json` — ESM switch template
- `templates/.gitattributes` — `* text=auto eol=lf` (line endings are load-bearing)
- `templates/workflow.js` — generic multi-agent pipeline skeleton (Claude-specs / executor-writes / verify)
- `example/` — the wordstats project (from `Documents/example` @ 2ec5521) as the worked example;
  its test's interpreter path is adjusted for the kit layout (`../../interpreter`)

### Acceptance criteria
1. Every file above exists.
2. `example/test/wordstats.test.js` passes from inside the kit (resolves the interpreter at `../../interpreter`).
3. One commit: `starter-kit v1.0 — the kit skeleton: ...` with the Co-Authored-By trailer.
4. METHODOLOGY.md contains no claim the actual system can't support (Claude verifies every claim).
5. README.md names the product, the buyer, and the proof in under 250 words.

### Roadmap (not in v1.0)
- v1.1 — publish to GitHub (outward-facing: owner approval required)
- v1.2 — pricing + listing copy (Gumroad / LemonSqueezy)
- v1.3 — course outline: "Ship real projects with Claude Code + a local LLM"

## v1.1 — published to GitHub (shipped 2026-12-27)
Owner-approved ("yes"); repo created at `github.com/QFiSouthaven/starter-kit` (public) and the v1.0 tree pushed. No file changes — the publish itself is the version.

## v1.2 — listing + license (shipped 2026-12-27)
- `LISTING.md` — the product listing page: $29 launch / $49 list, hook, file list, personas, proof, FAQ, CTA. Gemma 4 drafted it via belt_llm from a facts-only brief; Claude approved it as-is (every claim verified against the repo).
- `LICENSE` — MIT, copyright 2026 QFiSouthaven (matches the templates' declared license and the Sxpr precedent).
- Pricing set under owner delegation: $29 launch, $49 list, team multi-seat at 3x.

## v1.3 — course outline (shipped 2026-12-27)
- `COURSE.md` — "Ship Real Projects with Claude Code + a Local LLM": 8 modules, ~4h video + companion repo, $149 (inside the $50–200 ladder band). Gemma 4 drafted it via belt_llm from a facts-only brief; Claude approved it as-is.
- Completes the v1.0 roadmap: v1.1 publish ✓, v1.2 listing ✓, v1.3 course ✓.

## v1.4 — payment route (shipped 2026-12-27)
- Owner set the payment method: Cash App `$eviltrending` — buyers send payment there, replacing the Gumroad/LemonSqueezy storefront from the v1.0 roadmap. LISTING.md's price line now carries the handle; the sales page mirrors it with a copy button.

## v1.5 — sales engine (this version)
- `sales/outreach-script.md` — Gemma 4 draft via belt_llm, Claude-corrected (the cold DM's "100% reliability" claim fixed to "make every AI output verifiable").
- `sales/launch-posts.md` — Claude-fork draft, approved as-is: X thread (8 tweets), r/ClaudeAI post, Show HN (71-char title), Product Hunt listing + maker comment.
- `sales/target-list.md` — 50 verified prospects (24 YC X25/W25 via Extruct data-room pages, 15 TechCrunch/Crunchbase/SecondTalent seed announcements, 11 Claude Code agencies); method and gaps disclosed in the file, suspect rows excluded rather than padded.
