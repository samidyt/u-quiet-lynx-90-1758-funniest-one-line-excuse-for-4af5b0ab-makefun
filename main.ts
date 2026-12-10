import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Excuse for Being Late — make.fun entry (program/v1, Node 22).
// One line, at most 200 characters: an excuse for being late so funny it
// Entry is 137 characters (gate 1–200). Deterministic: two local runs write
// byte-identical entry.txt. No trailing newline is appended — the file is
// exactly the one line, nothing more.
const ENTRY =
  "I got stuck behind a funeral procession, a tractor, and a man walking a tortoise, and honestly the tortoise was the fastest of the three.";

// Gate self-check: 1–200 characters, not only whitespace, exactly one line.
// Fails loudly instead of handing in a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
