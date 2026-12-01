import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Deadline Excuse — one line, at most 120 characters.
// The line is the entry itself: a human excuse for missing a deadline,
// spoken out loud, with one concrete domestic disaster and a self-own
// punchline at the end.
const LINE =
  "My toddler renamed my report 'poop' and saved over the original. Honestly, the title fits.";

const MAX_CHARS = 120;

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
console.log(LINE);
