// templates/workflow.js — the multi-agent pipeline skeleton (Claude-specs / executor-writes / verify).
// Copy per version and replace the CAPS constants. Plain JavaScript, NOT TypeScript.
// Rules learned the hard way:
// - meta must be a pure literal — no template strings, no interpolation anywhere in it.
// - No raw backticks inside template literals (write code fences as backslash-backtick).
// - Agents miscount files — the orchestrator's own count is the arbiter.
// - Keep each work-item brief under ~800 chars; point at the SPEC section, don't paste it.

export const meta = {
  name: 'REPLACE-ME-vNN',
  description: 'REPLACE: what this version ships and how it is verified',
  phases: [
    { title: 'Plan', detail: 'architect writes the version contract; emits per-file work items' },
    { title: 'Implement', detail: 'one builder agent per work item' },
    { title: 'Integrate', detail: 'full suite incl. regression, fix rounds until green (max 3)' },
    { title: 'Verify', detail: 'byte-compare pinned outputs; adversarial checks' },
  ],
}

const DIR = 'REPLACE: absolute project path'
const MODEL = 'REPLACE: executor model id (e.g. the local LM Studio model)'
const SYS = 'You are a code generator. Return ONLY source code — no prose, no explanations, no markdown fences, no conversational filler.'

// --- the six canonical schemas ------------------------------------------------
const WORK_ITEM = { type: 'object', properties: { file: { type: 'string' }, action: { type: 'string', enum: ['modify', 'create'] }, brief: { type: 'string' } }, required: ['file', 'action', 'brief'] }
const PLAN_SCHEMA = { type: 'object', properties: { workItems: { type: 'array', items: WORK_ITEM } }, required: ['workItems'] }
const CODE_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, ok: { type: 'boolean' }, rerolled: { type: 'boolean' }, fallback: { type: 'boolean' }, notes: { type: 'string' } }, required: ['file', 'ok', 'notes'] }
const TEST_SCHEMA = { type: 'object', properties: { passed: { type: 'boolean' }, summary: { type: 'string' }, failures: { type: 'array', items: { type: 'string' } } }, required: ['passed', 'summary', 'failures'] }
const FIX_SCHEMA = { type: 'object', properties: { fixed: { type: 'array', items: { type: 'string' } }, notes: { type: 'string' } }, required: ['fixed', 'notes'] }
const VERIFY_SCHEMA = { type: 'object', properties: { works: { type: 'boolean' }, examplesRun: { type: 'array', items: { type: 'string' } }, observations: { type: 'string' } }, required: ['works', 'examplesRun', 'observations'] }

// --- statement order: plan -> implement -> integrate (max 3 rounds) -> verify -> return
// plan:   const plan = await agent(<architect prompt: read SPEC, check name collisions against
//         the live code, append the vNN contract, emit work items>, { label: 'architect', phase: 'Plan', schema: PLAN_SCHEMA })
//         if (!plan) throw new Error('planning failed')
// build:  const built = (await parallel(plan.workItems.map(w => () =>
//           agent(<builder prompt: read the brief, hand the codegen brief to the executor model,
//                 strip fences, write the file, node --check it, re-roll ONCE on failure,
//                 then Claude-patch minimally and set fallback=true>,
//                 { label: `build:${w.file}`, phase: 'Implement', schema: CODE_SCHEMA })))).filter(Boolean)
// integ:  let green = false, finalTests
//         for (let round = 1; round <= 3 && !green; round++) {
//           const t = await agent(<test prompt: run EVERY test file explicitly, report failures>, { label: `integrate:r${round}`, phase: 'Integrate', schema: TEST_SCHEMA })
//           if (!t) continue
//           finalTests = t
//           if (t.passed) { green = true; break }
//           await agent(<fix prompt: fix the SOURCE, keep prior behavior byte-identical>, { label: `fix:r${round}`, phase: 'Integrate', schema: FIX_SCHEMA })
//         }
// verify: const acceptance = await agent(<verify prompt: byte-compare the pinned example, run the
//         regression set, adversarial checks via the API>, { label: 'verify', phase: 'Verify', schema: VERIFY_SCHEMA })
// return: { workItems: plan.workItems.map(w => w.file), built, testsGreen: green, finalTests, acceptance }
