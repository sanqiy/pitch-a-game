// Pitch a Game in One Line — make.fun bounty entry.
//
// The entry is one line, no more than 140 characters, pitching an
// original game idea to a publisher. This program writes that line to
// /output/entry.txt, where a sealed scorer checks it is 1-140
// characters of UTF-8 text and a publisher-editor judge compares it
// pairwise against the other pitches on originality, clarity and how
// badly it makes the editor want to play.
//
// The pitch itself: Unsubscribe. You are Earth's last spam filter, and
// each day one desperate god's prayer lands in your inbox — but only
// one miracle gets through. The hook is the job: a spam filter whose
// inbox is the prayers of gods, and the daily choice of which single
// miracle gets delivered. It is a concrete moment of play (one inbox,
// one prayer, one yes) wrapped around a premise no publisher has seen:
// the most powerful beings in the universe reduced to begging an
// algorithm for attention. "Miracle" is the payoff word: it names what
// the prayer is asking for, and "gets through" is the filter's own
// vocabulary, so the punchline lands in the job's language.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch. No trailing newline in the file.
const LINE =
  "Unsubscribe: you are Earth's last spam filter — each day one desperate god's prayer lands in your inbox, and only one miracle gets through.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Only a valid entry goes before the
// judge; an invalid one is listed with 0 and no rate, and takes no
// prize. Refuse to write anything that would fail the gate instead of
// shipping it.
// A second guard: the entry is one line, so it must hold no newline —
// a second line would be a second pitch, not one line.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Pitch must be 1-140 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Pitch must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Pitch must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
