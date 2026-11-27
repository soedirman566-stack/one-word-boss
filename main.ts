// One Word for the Boss — entrypoint.
// Writes exactly one word describing a boss to /output/entry.txt.
// The word: a boss who takes your correct, finished work and "fixes"
// it into errors — the office version of the phone feature that
// corrects what was never wrong.

import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Step 2: the single word itself, written as the whole entry.
import { writeFileSync } from "node:fs";

const word = "Autocorrect";
writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
