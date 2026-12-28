# Gumroad page — paste-ready copy

Purpose: fix the payment rail. Cash App ($eviltrending) stays as a fallback route, but a card-capable Gumroad page is the primary buy button for anyone who isn't the owner's direct contact. All facts below are reused from `LISTING.md` (verified against the repo) — nothing new is claimed here.

---

## Field: Product name
```
AI Project Starter Kit
```

## Field: URL slug
```
ai-project-starter-kit        →  gumroad.com/l/ai-project-starter-kit
```

## Field: Price
```
$29   (set $49 as the compare-at price so the launch discount shows struck-through)
```

## Field: Summary (one line)
```
The methodology and templates to make AI-built code trustworthy — the system that shipped a programming language, packaged for your next project.
```

## Field: Description (rich text)

**AI writes code faster than anyone can read it.**

GitClear measured a ~4x growth in code duplication tied to AI-written code. Veracode found a ~56% security pass rate across 100+ models. With ~90% of engineering organizations currently evaluating AI dev-tool ROI, the gap isn't generating code — it's trusting it.

**The system that closed the gap, packaged as templates.**

This kit was built by one person using Claude Code as architect and a local Gemma 4 model as executor to ship **Sxpr**, a minimal Lisp programming language — **78 versions, 375 builtins, 1,454 tests**, every version's exact output pinned and byte-compared. Live demo: [qfisouthaven.github.io/sxpr](https://qfisouthaven.github.io/sxpr). Source: [github.com/QFiSouthaven/starter-kit](https://github.com/QFiSouthaven/starter-kit).

**What you get:**
- CLAUDE.md constitution template
- SPEC.md version-log format
- Pinned-output test harness (`pin.test.js`)
- Multi-agent workflow skeleton (`workflow.js`)
- METHODOLOGY.md whitepaper
- Worked example — *wordstats*: a 7-file program with spec, pin, and passing test

**Who it's for:**
- **Vibe coders** — build complex apps without getting lost in the weeds.
- **AI agent developers** — create reliable, reproducible workflows for autonomous agents.
- **Small teams** — standardize AI output across your engineering org.

**FAQ**
- *Do I need to know Sxpr?* No — the templates are language-agnostic.
- *Which AI tools work with it?* Claude Code or any agent CLI.
- *Refunds?* 14-day money-back guarantee.
- *Updates?* Lifetime updates included.
- *Team license?* Yes — multi-seat licenses at 3x the list price.

**Get the kit and start shipping AI-built code you can prove works.**

---

## Owner setup checklist (~10 minutes, needs your hands)

1. Create a Gumroad account (use the email you want payouts on) and connect a payout method.
2. Create product → *Digital product* → paste the name, slug, price, summary, and description above.
3. Turn on the 14-day refund policy; leave "pay what you want" off.
4. Publish, then copy the live URL (`gumroad.com/l/ai-project-starter-kit`).
5. Update `LISTING.md` line 5 and the `sales-page.html` buy block to make the Gumroad URL the primary button, with Cash App ($eviltrending) as the fallback — then commit. (I'll do step 5 the moment you paste me the URL.)
