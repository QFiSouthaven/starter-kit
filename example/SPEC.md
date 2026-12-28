# example — spec

## v0.1 — wordstats

`wordstats.sxpr` reads `data/sample.txt` and reports word statistics.

### Semantics
- The file's lines are joined with single spaces and split on single spaces; empty segments are
  dropped, so any run of whitespace (spaces, newlines) separates words.
- **Total words** = the length of that word list.
- **Unique words** = the size of a hash built by counting every word's occurrences.
- `data/sample.txt` is fixed and small enough to verify by hand: 15 words, 10 unique
  (the×4, dog×2, fox×2, and seven once-only words: quick, brown, jumps, over, lazy, barks, runs).

### Pinned expected stdout (exactly 2 lines)
```
15
10
```
(The four `define` lines are silent per the interpreter's §5 echo rule; the two `display` lines
print the total and the unique count.)

### Test
`test/wordstats.test.js` spawns `node ../../interpreter/bin/sxpr.js wordstats.sxpr` with
cwd = this repo and asserts stdout is exactly `"15\n10\n"`.
