// Entry 3 for the make.fun bounty "The Worst Excuse for Replying 'k' to a
// Three-Paragraph Message": a program that writes one funny one-line excuse
// for replying 'k' to a three-paragraph message to /output/entry.txt.
//
// The excuse: a ghostwriter hired for the reply dies at paragraph two, so
// the single letter 'k' is all that survives as his last word. The angle is
// totally different from the two lines already submitted for this bounty
// (shower/wet hands; lawyer billing for reading): hired help, death, and a
// punchline that lands on the letter itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I hired a ghostwriter for the reply and he died at paragraph two, so 'k' is his last word.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, on a single line.
if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-280 gate`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be one non-blank line");
}

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${outPath}`);
