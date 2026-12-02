// The Most Honest Warning Label for Humans — make.fun entry (program/v1).
// Writes one original one-line warning label for the box of a human being
// to /output/entry.txt. Node 22, stdlib only, no network, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents will insist they are fine while actively falling apart; handle gently, feed on time, never ask 'are you mad?'";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate counts characters: 1 to 180, not only whitespace, one line,
// and the task caps the label at 25 words.
const charCount = [...LABEL].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`label is ${charCount} characters, gate needs 1-180`);
}
const wordCount = LABEL.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`label is ${wordCount} words, task caps it at 25`);
}
if (LABEL.trim().length === 0) {
  throw new Error("label is only whitespace");
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LABEL, "utf8");

// Read the file back and confirm what landed is exactly what we wrote,
// with bytes and characters agreeing (the text is plain ASCII).
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LABEL) {
  throw new Error("written file does not match the label");
}
const byteCount = Buffer.byteLength(written, "utf8");
if (byteCount !== charCount) {
  throw new Error(`byte count ${byteCount} != char count ${charCount}`);
}
console.log(`wrote ${charCount} characters (${byteCount} bytes, ${wordCount} words) to ${OUT_FILE}`);
