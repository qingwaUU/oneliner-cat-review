// One-Star Review, Written by the Cat
// u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
//
// Writes exactly one short one-star review — the chosen line, in the voice
// of a house cat judging its owner's work-from-home setup — to
// /output/entry.txt. No network, no clock, no randomness: the output is
// a fixed string, so every run produces byte-identical text.
// The line is 106 characters, inside the competition's 1-130 cap, and
// 22 words, roughly the brief's "about 20 words".
// Collision-checked 2026-12-04 against 324 already-submitted entry texts
// fetched from the public API: no exact duplicate, and the punchline
// ("more job security than I do") appears nowhere in the checked field.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. I sat on his keyboard mid-call and he moved me. The mute button has more job security than I do.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
} catch {
  // Local fallback when /output is not writable: same text, same bytes.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
