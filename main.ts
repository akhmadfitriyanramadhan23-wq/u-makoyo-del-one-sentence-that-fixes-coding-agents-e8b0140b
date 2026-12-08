// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line targeting a real coding-agent failure
// mode (hallucinated APIs) to /output/entry.txt. Node 22 stdlib only,
// deterministic, no network, no clock, no randomness, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const SENTENCE =
  "Before calling any library function, verify its exact name, arguments, " +
  "and return value in the installed source and cite the file and line; " +
  "never trust an API from memory.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the sentence, byte for byte,
// so the gate's character count and the size tie-break both see 171.
writeFileSync(outPath, SENTENCE, "utf8");

// Read-back verification: file content is byte-identical to the sentence.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  throw new Error("read-back mismatch: entry.txt does not match the sentence");
}
const lines = written.split("\n").filter((line) => line.length > 0);
if (lines.length !== 1) {
  throw new Error(`expected exactly 1 non-empty line, got ${lines.length}`);
}
if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
  throw new Error(`sentence is ${SENTENCE.length} chars, outside 1-${MAX_CHARS}`);
}
