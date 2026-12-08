// One-Shot TypeScript Prompt Formula — one-line entry for make.fun.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 397 characters, within the 1000-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "ROLE: senior TypeScript engineer. GOAL: ship the app in one pass. RULES: strict mode on, no any, no @ts-ignore; every function typed end-to-end; errors as typed Result, never thrown strings; pure functions where possible; tests for every branch before you call it done; run tsc --noEmit, eslint and the test suite, and fix every failure yourself. OUTPUT: full file tree, no placeholders, no TODOs.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
