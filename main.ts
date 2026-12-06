// One Line, No Mercy: Roast Your Wi-Fi — entry #461
// Writes a single one-line roast of my own Wi-Fi to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR). Node 22, standard library only. Deterministic:
// no input, no clock, no randomness — the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// The line. Three beats in one breath: the lie (full bars), the betrayal
// (freezes mid-sentence), and the punch — a coward that only ever quits
// at the exact moment it matters. "All signal, no spine" is the turn a
// seasoned reader has not heard before, and it is short enough to repeat.
const LINE =
  "My Wi-Fi shows full bars and still freezes mid-sentence — all signal, no spine, a coward that only ever quits when it matters most.";

// The gate allows 1..180 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..180 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && env.length > 0) {
    // Use the grader's directory exactly as given when it is absolute;
    // never join it onto some other base directory.
    return isAbsolute(env) ? env : resolve(env);
  }
  return "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
// Exactly the line, no trailing newline: the gate counts every character.
const outPath = join(dir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and verify: the file on disk must be byte-identical to the
// line, so a silent write failure can never ship a wrong entry.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip mismatch: written bytes differ from LINE");
}
