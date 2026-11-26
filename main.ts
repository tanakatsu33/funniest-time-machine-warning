import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The setup: a safety notice that forbids passing itself back in time.
const PROHIBITION = "WARNING: Do not warn your younger self about this warning.";
// The kicker, in two short sentences: the paradox is holding the machine up...
const KICKER_ONE = "The loop is load-bearing.";
// ...and so is the terror.
const KICKER_TWO = "The screaming is structural.";

const entry = [PROHIBITION, KICKER_ONE, KICKER_TWO].join(" ");

// Bounty gate: UTF-8 text, 1..120 characters, not only whitespace, single line.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function check(text: string): void {
  const length = [...text].length; // count code points, not UTF-16 units
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry length ${length} outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (text.trim() === "") throw new Error("entry is only whitespace");
  if (/[\r\n\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(text)) throw new Error("entry contains control characters");
}

check(entry);

// Exactly one trailing newline after the single line.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
