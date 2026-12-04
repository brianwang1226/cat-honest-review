import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt must be UTF-8 text of 1-120 chars, one line.
// The line: a cat's one-star review of its human. Beat 1 lists the failures
// (dinner 47 minutes late, door shut, bed typing); beat 2 turns the tables:
// the human is the pet. 78 chars = 65.0% of the 120 cap, one sentence.
const ENTRY =
  "Dinner 47 minutes late, door shut, bed typing. One star. The human is the pet.";

const size = [...ENTRY].length;
if (size < 1 || size > 120) {
  throw new Error(`Entry is ${size} chars, gate is 1-120`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
