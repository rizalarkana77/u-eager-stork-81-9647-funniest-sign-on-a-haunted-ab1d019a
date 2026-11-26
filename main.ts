// Entry for the make.fun competition "Funniest Sign on a Haunted Server Room Door".
// Writes one line (the door sign) to $MAKEFUN_OUTPUT_DIR/entry.txt, then verifies it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

function signLine(): string {
  return "NOTICE: This room is haunted, and our PUE has never been better. Do not fix either.";
}

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > 120) {
    throw new Error(`entry line is ${line.length} characters, over the 120 limit`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line with no newline characters");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
}

function main(): void {
  const line = signLine();
  validate(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");

  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== line) {
    throw new Error("read-back verification failed: file content differs from entry line");
  }

  const sha256 = createHash("sha256").update(readBack, "utf8").digest("hex");
  console.log(line);
  console.log(`sha256: ${sha256}`);
}

main();
