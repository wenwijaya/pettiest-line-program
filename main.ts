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
  const line = LINE.length > MAX_CHARS ? LINE.slice(0, MAX_CHARS) : LINE;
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
