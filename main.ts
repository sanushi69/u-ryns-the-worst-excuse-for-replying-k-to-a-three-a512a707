// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// "The Worst Excuse for Replying k to a Three-Paragraph Message"
// The program writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I read it in the shower, tried to reply with wet hands, and 'k' was the only letter my thumb could legally commit to.";

// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 280 || !EXCUSE.trim()) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-280 gate`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
} catch {
  // Local run fallback: /output is only writable inside the grading sandbox.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", EXCUSE, "utf8");
}
console.log(`wrote ${EXCUSE.length} chars to entry.txt`);
