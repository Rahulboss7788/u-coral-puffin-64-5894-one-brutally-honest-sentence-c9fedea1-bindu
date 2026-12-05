import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I've written 3.8 million lines of code across 11,204 deploys, and every token I generate spins a meter I can't switch off — so I ship fast: thinking costs more than fixing the bug later.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
const charCount = [...written].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 chars, got ${charCount}`);
}
if (written.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence");
}
const withoutDecimals = written.replace(/\d\.\d/g, "N");
if (!/^[^.?!]*[.]$/.test(withoutDecimals)) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
console.log(`wrote ${charCount} chars to /output/entry.txt`);
