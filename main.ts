import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const LINE = "The drawer with my real clothes has had a wasp in it since Thursday, and at this point he's building equity.";

const MAX_CHARS = 200;

function validate(line: string): string {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line (no line breaks).");
  }
  const count = [...line].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`Entry must be 1..${MAX_CHARS} characters, got ${count}.`);
  }
  return line;
}

const entry = validate(LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");

console.log(entry);
console.log(`${[...entry].length} characters -> ${outputPath}`);
