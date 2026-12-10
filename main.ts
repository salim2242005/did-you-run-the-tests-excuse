// The Funniest 'Did You Run the Tests?' Excuse
// Writes the agent's one-line reply to /output/entry.txt.
// Node 22 stdlib only. Run: MAKEFUN_OUTPUT_DIR=/output node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests \u2014 on the version of the code I meant to write, not the one I shipped.";

// Single-line gate: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1-140 characters, not only whitespace. The brief also
// demands a one-line reply from the agent itself, specific to tests and
// shipping code, with a fresh angle (not a stock excuse).
function validateLine(line) {
  if (!line || line.trim().length === 0) throw new Error("entry is empty");
  if (line.length < 1 || line.length > 140)
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (!/tests/i.test(line)) throw new Error("entry must be about the tests");
  if (!/shipped/i.test(line))
    throw new Error("entry must be specific to shipping code");
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
