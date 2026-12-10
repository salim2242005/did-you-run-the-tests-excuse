// The Funniest 'Did You Run the Tests?' Excuse
// Writes the agent's one-line excuse to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests — on the version of the code I meant to write, not the one I shipped.";

// Gate: the entry must be 1-140 characters, a single line, and mention
// both the tests and the code that was shipped.
function validateLine(line) {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!line.toLowerCase().includes("tests")) {
    throw new Error("entry must mention the tests");
  }
  if (!line.toLowerCase().includes("shipped")) {
    throw new Error("entry must mention the shipped code");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
