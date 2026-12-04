// Turn $25 Into More in 7 Days: One Line — make.fun v1 entry.
// Writes one concrete flip plan (a single line, 1-240 chars) to entry.txt.
// Deterministic: no network, no randomness, no timestamps in the output.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths resolve relative to this script file, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));

const LINE =
  "Buy 5 used-paperback lots at $5 each from a thrift store, list each at $12 on a local marketplace today, aim to sell 3 for $36 by day 4, and if none sell by day 3 cut each to $8 with free local delivery.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry line must be 1-240 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  // Write ONLY to $MAKEFUN_OUTPUT_DIR (default ./output next to this file).
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
