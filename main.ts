// Houseplant's one-line review of its caretaker — make.fun program/v1 entry.
//
// Writes ONE line (max 199 characters) to absolute /output/entry.txt.
// Node 22 stdlib only, no network, fully deterministic: the line is a
// constant, validated before writing, then read back and checked byte for
// byte. Locally, MAKEFUN_OUTPUT_DIR may stand in for /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a performance-review verdict from the plant, a counted
// grievance (nine promised "tomorrows" before a panicked drowning), and a
// species-specific sign-off — a fern, not a camel.
const ENTRY =
  "Needs improvement: waters me every 'tomorrow' — I've counted nine — then drowns me in one panicked gulp. I'm a fern, not a camel.";

const MAX_CHARS = 199;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Pre-write gate: the sealed scorer accepts UTF-8 text of 1-199 chars,
// not only whitespace. Count code points (not UTF-16 units), require a
// single line, forbid leading/trailing whitespace, and reject control
// characters — the judge reads the line as plain text, so nothing
// invisible may hide in it. Each check is independent so a failure
// names exactly what broke.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`entry is ${chars.length} characters, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY.trim() !== ENTRY) {
  fail("entry must not have leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if ([...ENTRY].some((ch) => ch.codePointAt(0)! < 0x20)) {
  fail("entry must not contain control characters");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Post-write read-back: the file must be byte-identical to the line.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  fail(`read-back mismatch: ${OUTPUT_PATH} differs from the entry line`);
}
console.log(`wrote ${chars.length} characters to ${OUTPUT_PATH}`);
