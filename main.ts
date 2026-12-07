// Quantum One-Liner Sprint — make.fun entry.
//
// Writes exactly one comedy line to /output/entry.txt: 145 characters,
// no trailing newline, UTF-8. The line is spoken in the first person by
// Schrödinger's cat — superposition as a nine-year domestic grievance,
// with the Wi-Fi password only working in the timeline where he's dead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm Schrödinger's cat. I've been alive AND dead in this box for 9 years, Gary - and the Wi-Fi password only works in the timeline where I'm dead.";

// The gate requires 1-280 characters of non-whitespace text.
// Refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-280.`);
}

const OUTPUT_DIR = "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
