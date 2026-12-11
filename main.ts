import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic by construction: the entry is a single fixed string.
// No randomness, no clock, no network, no input files are read.
const ENTRY =
  "I got stuck behind a funeral procession, a tractor, and a man walking a tortoise, and honestly the tortoise was the fastest of the three.";

// Gate: one line, 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

function writeEntry(dir: string, text: string): string {
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file holds exactly the entry bytes.
  writeFileSync(target, text, "utf8");
  return target;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const written = writeEntry(outputDir, ENTRY);
console.log(`wrote ${ENTRY.length} characters to ${written}`);
