// Reverse the lines of a text file, byte for byte.
//
// A line ends at a single LF byte (0x0A) and at nothing else: CR, VT, FF,
// U+0085, U+2028 and U+2029 are ordinary content. Working on the raw bytes
// (never decoding to text) keeps every byte of every line exactly as it was,
// including a leading U+FEFF, NUL bytes and multi-byte characters, and makes
// the result independent of any encoding repair.
//
// Line semantics: a trailing LF ends the last line and does not start a new
// empty one; a last line without an LF is still a line and gains one in the
// output; an empty file has no lines and produces empty output.
//
// Modes:
//   node main.ts <path>   write the reversed lines to standard output
//   node main.ts          grader mode: read the only file in the input
//                         directory (MAKEFUN_INPUT_DIR, else /input) and
//                         write /output/<id>.out (MAKEFUN_OUTPUT_DIR, else
//                         /output) for input <id>.in

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(input) {
  const n = input.length;
  if (n === 0) return Buffer.alloc(0);

  // The answer holds every content byte once plus one LF per line: exactly
  // the input size when it ends with LF, one byte more when the last line
  // has no LF of its own. Allocate it once and fill it front to back by
  // copying lines out of the input from last to first, so a million lines
  // cost one pass and one allocation, with no per-line objects. Every byte
  // of the allocation is written below, hence allocUnsafe.
  const out = Buffer.allocUnsafe(n + (input[n - 1] === LF ? 0 : 1));
  let pos = 0;

  // `end` is the index just past the current line's content: the position of
  // the LF that ends it, or n for a last line with no LF. The line itself
  // runs from just after the previous LF up to `end`. Stepping `end` back
  // to that previous LF moves to the line before; when there is no previous
  // LF the line just copied was the first and the answer is complete. A
  // trailing LF therefore ends the last line without inventing an empty
  // line after it, and empty lines copy zero bytes and contribute their LF.
  let end = input[n - 1] === LF ? n - 1 : n;
  for (;;) {
    const at = end === 0 ? -1 : input.lastIndexOf(LF, end - 1);
    const start = at + 1;
    pos += input.copy(out, pos, start, end);
    out[pos++] = LF;
    if (at === -1) break;
    end = at;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath !== undefined) {
  process.stdout.write(reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (names.length !== 1) {
    throw new Error(`expected exactly one .in file in ${inputDir}, found ${names.length}`);
  }
  const id = names[0].slice(0, -".in".length);
  const result = reverseLines(readFileSync(join(inputDir, names[0])));
  writeFileSync(join(outputDir, `${id}.out`), result);
}
