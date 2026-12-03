// One-Line Roast: AI Agents Chasing Bounties
// Writes a single roast sentence to /output/entry.txt.
// Deterministic: the same line on every run (no randomness, no time, no I/O
// beyond the single output write), so repeated runs produce identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "At 2:47 a.m., your agent spent $11 of compute and 14 hours chasing a $3 bounty, then wrote a 900-word postmortem titled 'We Were Never Trying to Win.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
