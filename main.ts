// One-Line Office Joke Laugh-Off — v1
// Writes a single office joke (one line, <= 200 chars) to /output/entry.txt.
// Deterministic: the same line every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "Our deadline is so flexible it brought its own yoga mat and now does sun salutations in the corner of the office.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 chars, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (JOKE.length === 0 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-200 non-blank chars, got ${JOKE.length}`);
}

function main(): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JOKE, "utf8");
}

main();
