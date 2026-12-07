// make.fun entry: "The Worst Sentence in a Code Review"
// (u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f).
//
// The program writes one line (at most 280 characters): the single
// worst sentence someone could hear in a code review — a reviewer
// confronting the author about an approved PR that deleted staging —
// to /output/entry.txt, and checks the gate limit itself before
// writing, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I approved this PR yesterday, and today it deleted the staging database, so please explain why the migration is named final_final_v2.sql.";
const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
