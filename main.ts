// Drama Queen Houseplant — make.fun bounty entry.
// Writes one original line, in the voice of a neglected houseplant,
// to /output/entry.txt. Standard library only; deterministic output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You named me Fern and promised me a jungle. Six weeks without water, and even the dust on my leaves is thriving more than I am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: the file on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error(`entry.txt mismatch: wrote ${LINE.length} chars, read back ${written.length} chars`);
  process.exit(1);
}
