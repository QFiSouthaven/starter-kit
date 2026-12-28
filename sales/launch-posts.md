# Launch posts — AI Project Starter Kit

Ready-to-post copy for the launch. All facts verified against the repo. No emoji.

---

## 1. X thread

**Tweet 1**
AI writes code faster than anyone can read it. GitClear measured 4x growth in code duplication. Veracode: a 56% security pass rate across 100+ models. Everyone's generating. Almost nobody can verify.

**Tweet 2**
So I built a system: every project starts with a spec. Every version pins its exact output. A test byte-compares reality against the pin. If it doesn't match, it doesn't ship. No vibes. No "looks right."

**Tweet 3**
Proof: I used it to ship Sxpr — a real programming language. 78 versions, 375 builtins, 1,454 tests. One person, Claude Code as architect, a local Gemma 4 model as the code writer.

**Tweet 4**
The pattern: Claude specs and verifies. Gemma writes the code. When the output fails checks, Claude re-rolls once, then patches minimally and records it. Every line is attributable.

**Tweet 5**
Now I've packaged the whole system as templates: a CLAUDE.md constitution, a SPEC.md format, a pinned-output test harness, a multi-agent workflow skeleton, and the methodology whitepaper. Plus a worked example with a green test.

**Tweet 6**
For vibe coders who want structure. For devs whose AI keeps shipping code they can't trust. For teams that need to define "done" before the first commit.

**Tweet 7**
$29 launch price via Cash App ($eviltrending). The language is the proof of concept. The methodology is the product.

**Tweet 8**
Repo: github.com/QFiSouthaven/starter-kit
Try the language: qfisouthaven.github.io/sxpr

---

## 2. Reddit post — r/ClaudeAI

**Title:** I shipped a programming language with Claude Code + a local Gemma model, and packaged the workflow into a template kit

**Body:**

I'm not a traditional engineer. I've been building a programming language called Sxpr using Claude Code as the architect and a local Gemma 4 model (via LM Studio) as the code writer. 78 versions, 375 builtins, 1,454 tests, all passing.

The problem I kept hitting is the one everyone hits with AI-generated code: how do you know it's actually correct? "It runs" isn't verification.

So every version of Sxpr shipped with a spec that pinned the exact expected output, byte for byte. The test suite byte-compares reality against the pin. If the output didn't match, the version didn't ship. Corrections were documented, never hidden.

I've now packaged that workflow as templates — a CLAUDE.md constitution, a SPEC.md format, a pinned-output test harness, and a multi-agent workflow skeleton — so any project can start the same way. It's language-agnostic; Sxpr is just the proof it works.

The kit is $29 at launch. Everything is at github.com/QFiSouthaven/starter-kit — happy to answer questions about the process.

---

## 3. Show HN

**Title:** Show HN: Templates for shipping AI-built code, from a Lisp built with Claude

**Body:**

Sxpr is a minimal Lisp interpreter (78 versions, 375 builtins, 1,454 tests) built by one person using Claude Code as architect and a local Gemma 4 model as executor. Every version shipped with a spec pinning its exact expected stdout, byte for byte — the test harness compares reality against the pin.

This kit packages that workflow as templates: a CLAUDE.md constitution, a SPEC.md version-log format, a pinned-output test harness (pin.test.js), and a multi-agent workflow skeleton (plan, build, integrate, verify). It's language-agnostic — Sxpr is the proof, not a requirement.

The templates are MIT. The kit is $29 at launch. Demo: qfisouthaven.github.io/sxpr. Repo: github.com/QFiSouthaven/starter-kit.

---

## 4. Product Hunt listing

**Name:** AI Project Starter Kit

**Tagline:** Templates that make AI-built code verifiable

**Description:**

The system that shipped Sxpr — a programming language built by one person with Claude Code as architect and a local Gemma 4 as executor (78 versions, 375 builtins, 1,454 tests) — packaged as templates for any project. Includes a CLAUDE.md constitution, a SPEC.md version-log format, a pinned-output test harness that byte-compares stdout to the spec, a multi-agent workflow skeleton, and the methodology whitepaper. Plus a worked example with a passing test. Language-agnostic: works with Claude Code or any agent CLI. $29 launch price, $49 after.

**First comment (maker):**

Hey PH! I'm not a traditional engineer — I'm a vibe coder who wanted to know whether AI-generated code could be trustworthy. The answer: only if you can verify it mechanically. So every version of Sxpr shipped with a spec that pinned its exact output, byte for byte. This kit is that workflow as templates. Happy to answer anything about the dual-agent pattern (Claude specs and verifies, Gemma writes) or the pinning methodology.
