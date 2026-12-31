[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/kskbl123868/makefun-reverse-lines-20261231/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/kskbl123868/makefun-reverse-lines-20261231/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the lines of a file

Entry for the make.fun bounty [First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c).

`main.ts` (Node 22, no dependencies) reads a text file and writes its lines in reverse order, byte for byte:

- Only LF (`U+000A`) ends a line. CR, VT, FF, U+0085, U+2028 and U+2029 are ordinary content and are preserved where they stand.
- A trailing LF ends the last line and does not start a new empty one; a last line without an LF is still a line and gains one in the output. An empty input produces empty output.
- The program works on raw bytes and never decodes text, so every line keeps exactly its bytes — leading U+FEFF, NUL and other control characters, blanks at either end, combining marks and characters outside the basic plane included.
- The answer is allocated once at its exact size and filled by copying lines from last to first, so a file of 1,000,000 lines costs one pass with no per-line objects.

## Usage

```sh
node main.ts <input-file>   # reversed lines to standard output
node main.ts                # grader mode: read the only /input/<id>.in,
                            # write /output/<id>.out
```

In grader mode the input and output directories come from `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` when set (local grading), falling back to `/input` and `/output`.
