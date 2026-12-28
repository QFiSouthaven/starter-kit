# {{PROJECT}} — spec

<!-- One `## vNN` section per shipped version, newest last. Prior sections are never rewritten —
     corrections are appended as "Corrections N" notes, never silent edits. -->

## vNN — {{feature name}}

{{One paragraph: what this version does and why.}}

### Semantics
{{Exact behavior, edge cases, documented divergences. Every claim here must be testable.}}

### Exact errors (if this version defines any)
| call | error |
|---|---|
| {{bad call}} | {{exact error string}} |

### Pinned expected stdout (exactly N lines)
```
{{the exact output, byte-for-byte — this block IS the contract}}
```

### Test
{{which test file proves it and what it asserts — e.g. "test/x.test.js spawns the CLI and
asserts stdout === the block above"}}
