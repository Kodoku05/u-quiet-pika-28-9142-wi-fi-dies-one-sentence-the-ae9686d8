// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Deterministic Node 22 program, standard library only.
// Writes one funny sentence (176 chars, gate 1-240) to entry.txt in
// MAKEFUN_OUTPUT_DIR, or /output when that variable is not set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "When the Wi-Fi dies completely, I knock on my neighbor's door holding an empty bowl, ask to borrow a cup of internet, and look deeply betrayed when they offer me sugar instead.";

const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0) {
  console.error(`gate: entry.txt must be 1-240 non-blank characters, got ${chars}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
