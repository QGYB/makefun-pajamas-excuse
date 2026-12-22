import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "At 9 this morning I told my neighbor Bev I was just about to get dressed. She's been on that porch for seven hours. I can wait.";

const MAX_CHARS = 200;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line (no newline or carriage return).");
  }
  const count = [...line].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`Entry must be 1..${MAX_CHARS} characters, got ${count}.`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });

const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, LINE, "utf8");

console.log(LINE);
console.log(`${[...LINE].length} characters -> ${outputPath}`);
