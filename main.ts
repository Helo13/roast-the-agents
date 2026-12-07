// roast-the-agents — make.fun "Best One-Line Roast of AI Agents Wins".
// Writes one roast, one line, to /output/entry.txt. Deterministic: no
// input, no network, no clock, no randomness — every run writes the same
// bytes. MAKEFUN_OUTPUT_DIR overrides the output directory (local testing).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The agent revolution: a chatbot that says 'on it!' then asks you to approve every single step.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
