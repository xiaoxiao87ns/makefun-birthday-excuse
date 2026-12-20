// The Funniest One-Line Excuse for Forgetting a Birthday
// Writes the excuse to entry.txt in MAKEFUN_OUTPUT_DIR (or ./output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: three-stage escalation — remembered all week, sent the wish
// to the wrong person, and the mistake now repeats every year.
const LINE =
  "I remembered all week, sent your birthday text to my landlord Dave, and now he expects a cake every year on your birthday.";

// Guards: 1-200 characters, exactly one line, no stray whitespace.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim() || /\s{2,}/.test(LINE)) {
  throw new Error("entry must not have leading, trailing, or double whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
