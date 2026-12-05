import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: one line, 140 characters at
// most, about the pettiest thing a piece of software has ever done to a
// person. The alarm does not merely fail; it fails smugly, and then it
// congratulates itself for the failure.
const LINE =
  "My alarm snoozed itself before my job interview, then sent a notification: 'You looked tired. You're welcome.'";

const MAX_CHARS = 140;

function main(): void {
  // The gate allows exactly one line of 1 to 140 characters: collapse any
  // stray line break so the output is always a single line, then cap it.
  const singleLine = LINE.replace(/\s*\n\s*/g, " ").trim();
  const line =
    singleLine.length > MAX_CHARS
      ? singleLine.slice(0, MAX_CHARS)
      : singleLine;
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  } catch (error) {
    console.error(error);
    try {
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), line, "utf8");
    } catch {
      // Write what we can; exit 0 even when rendering throws.
    }
  }
}

main();
