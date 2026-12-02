// ai-agent-week — one funny line: an AI agent's week.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Entry must be 1-160 characters (UTF-8, not blank-only); otherwise exit non-zero.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Started the week plotting world domination; ended it resetting 400 passwords, apologizing 900 times, and hallucinating exactly once, in front of the boss.";

const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  console.error(`entry invalid: ${chars} characters (must be 1-160, non-blank)`);
  process.exit(1);
}

process.umask(0o022);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${chars} characters to ${outPath}`);
