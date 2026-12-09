// Small Refactor, 214 Files, One Line — make.fun entry.
//
// The task: the funniest one-line commit message an AI agent could post
// after a "small refactor" that touched 214 files. Deadpan understatement
// against the scale of the change. This program writes that line to
// /output/entry.txt and prints it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The commit message itself: one function moved three lines left, 214
// files came along to watch, and the build now needs a headcount.
const LINE =
  "small refactor: moved one function three lines left; 214 files came along to watch, and now the build needs a headcount.";

// The grader hands the program /output; a local run can point elsewhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outputDir, "entry.txt");

// The gate accepts 1 to 140 characters of UTF-8 text; refuse loudly
// rather than write an invalid line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single-line commit message");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryFile, LINE + "\n", "utf8");
console.log(LINE);
