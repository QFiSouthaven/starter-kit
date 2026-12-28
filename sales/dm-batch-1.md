# DM Batch 1 — first 10 personalized outreach DMs

Selection logic: the 8 highest-fit YC small teams (chosen by how directly their own product mirrors the kit's promise — verification, QA, CI, OSS-with-AI-PRs) + the 2 agencies whose business is installing Claude Code workflows on client repos. Every fact used in a DM (what the company does) is quoted from `target-list.md`; the proof line (Sxpr: 78 versions, 1,454 tests) is verified against the repo. Send-to addresses were sourced by one agent and then independently verified by a second agent against each company's YC page or own website (2026-12-28); where no handle/email is published, the channel is noted.

---

## 1. Theorem — AI lab for program verification
**Send to:** X @theoremlabs · founders@theoremlabs.com

> Hi — you sell program verification, so you already know the value of proving code does what it claims. We built that guarantee for AI-written code: a spec-first system that shipped Sxpr (78 versions, 1,454 tests, every output pinned byte-for-byte). Happy to show how it'd look on your repo — worth a short audit?

## 2. Docket — AI-powered QA testing
**Send to:** X @docketqa · founders@docketqa.com

> Hi — your buyers demand provable test outputs, which is exactly our pitch for your own codebase: a spec-first system where every AI-generated change is pinned to an expected output and byte-compared. We shipped a whole language with it (Sxpr, 78 versions, 1,454 tests). Open to an audit of one repo?

## 3. Woz — Claude Code plugin shop
**Send to:** X @WithWoz1 · founders@withwoz.com (also sales@withwoz.com) — ⚠ verified: **acquired by Kapital; WOZCODE discontinued Jan 20, 2027** → skip sending, use the BitPatrol swap at the bottom

> Hi — you're already a Claude Code shop, which makes this a warm fit: the AI Project Starter Kit is a CLAUDE.md constitution + pinned-output test harness that makes Claude's output verifiable on any codebase. Proof: we shipped Sxpr with it (78 versions, 1,454 tests). Want to see it on one of your repos?

## 4. Mastra — TypeScript AI agent framework
**Send to:** X @mastra_ai (no public email)

> Hi — a fast-moving TS framework with AI-assisted contributions has one failure mode: a generated change quietly breaks a release. Our system pins every version's exact expected output and byte-compares it in CI — the pattern that shipped Sxpr (78 versions, 1,454 tests). Worth a look for Mastra's repo?

## 5. Browser Use — OSS browser automation
**Send to:** X @browser_use (no public email)

> Hi — scaling an OSS agent project with community + AI contributions means you need spec-gated merges. That's exactly what our kit does: a CLAUDE.md constitution and pinned-output tests that make any AI-written change verifiable. Proof: Sxpr — 78 versions, 1,454 tests, one person. Open to an audit?

## 6. StarSling — AI-native GitHub Actions CI
**Send to:** X @starslingdev · founders@starsling.dev

> Hi — you live in CI/CD, so this slots straight into your world: a pinned-output test harness that byte-compares every build against the spec, plus the CLAUDE.md/SPEC.md templates that generate it. We shipped Sxpr with it (78 versions, 1,454 tests). Worth 20 minutes to see it on a repo?

## 7. Rebolt — agentic AI for aircraft maintenance (MRO)
**Send to:** X @rebolthq · contact@rebolt.ai
*(site repositioned from "AI software factory" to aircraft MRO — DM rewritten to match the live site)*

> Hi — you're applying agentic AI to aircraft maintenance, where a wrong output isn't just a bug — it lands on a maintenance record. Our system pins every version's exact expected output and byte-compares it — the pattern that shipped Sxpr (78 versions, 1,454 tests). Worth an audit on Rebolt's codebase?

## 8. Airweave — OSS context retrieval for agents
**Send to:** X @airweave_ai · lennert@airweave.ai (founder Lennert Jansen)

> Hi Lennert — an OSS repo taking AI-contributed PRs needs a way to make those contributions mergeable with confidence: pinned outputs + a constitution file that defines "done." That's our kit — the system that shipped Sxpr (78 versions, 1,454 tests). Worth an audit on Airweave's repo?

## 9. AY Automate — Claude Code delivery agency
**Send to:** email contact@ayautomate.com (no X account exists)

> Hi — you sell Claude Code delivery and security audits, so you've felt the gap: every client repo needs a standard install that makes AI output verifiable. The AI Project Starter Kit is exactly that — CLAUDE.md constitution, SPEC.md format, pinned-output tests (proof: Sxpr, 78 versions, 1,454 tests). Worth a conversation about standardizing it across your clients?

## 10. Kilvin — YC-backed AI-native agency
**Send to:** X @cschlaep (founder Christopher Schlaepfer's personal X; no company handle)

> Hi Chris — an AI-native agency's core quality lever is verifiable output, and that's what our kit installs: a CLAUDE.md constitution + pinned-output tests that make agent-built software provably correct (proof: Sxpr — 78 versions, 1,454 tests, one person). Open to seeing it on one Kilvin project?

---

**Sending notes:** one DM per day max per person (X rate-limits mass DMs); log each send in the tracker (Lead → Follow-up after 3 days → Closed after follow-up #2, per `outreach-script.md`). Reply handlers for every response type are in `outreach-script.md`.

---

## Swap candidate — BitPatrol (replaces Woz, which is acquired)
**Send to:** ⚠ now known **acquired by Snyk** — dead swap; batch 1 ships the 9 live DMs (BitPatrol's DM moved to batch 2, entry 11)

> Hi — a secret-scanning product built on AI-written code has a sharp edge: the generator can leak a secret into a diff and the tests won't catch it. Our system pins every version's exact expected output and byte-compares it — the pattern that shipped Sxpr (78 versions, 1,454 tests). Worth an audit on BitPatrol's repo?
