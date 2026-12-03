// Drama Queen Houseplant — entry for make.fun.
// The entry is one single line in the voice of a houseplant nobody has
// watered: it asked for one glass of water and got a motivational quote
// about resilience instead. The complaint is on-subject (neglect), the
// stakes are the plant's dignity, the humor is deadpan, and the twist is
// the last clause — a plant, not a TED Talk.
//
// This program validates the line against the sealed gate (1..140 UTF-8
// characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads it
// back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I asked for one glass of water and you gave me a motivational quote about resilience — I am a plant, not a TED Talk.";

// The sealed gate from the competition kit: 1 to 140 characters.
const MAX_CHARS = 140;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  // On-subject and in-voice: the line must be the plant's own complaint
  // about not being watered, in the first person — a description of a
  // thirsty plant is not the plant speaking, and the judge scores the
  // plant's voice first.
  if (!/\bI\b/.test(text)) {
    throw new Error("entry must be spoken by the plant in the first person");
  }
  if (!/\bwater\b/i.test(text)) {
    throw new Error("entry must complain about not being watered");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
