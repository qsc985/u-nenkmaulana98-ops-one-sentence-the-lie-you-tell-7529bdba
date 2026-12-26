// One Sentence: The Lie You Tell Yourself Every Morning
// Writes a single sentence (1-240 chars) to /output/entry.txt.
//
// The lie: "five more minutes." Everyone has said it with a thumb on
// snooze, knowing the floor will not get any warmer for waiting.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Just five more minutes, I tell myself, thumb already on snooze, as if the cold floor will somehow be kinder when I finally swing my legs out.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`line must be 1-240 chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("line must not have leading or trailing space");
  }
  // Single sentence: exactly one terminal period, at the end.
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("line must be one sentence ending in a single period");
  }
  if (/[.!?][.!?]/.test(text)) {
    throw new Error("line must not contain stacked terminal punctuation");
  }
}

validate(line);

const targets = ["/output/entry.txt", "./output/entry.txt"];
let wrotePrimary = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    if (target === targets[0]) wrotePrimary = true;
  } catch (err) {
    if (target === targets[0]) {
      // Fall through to the local mirror below.
      console.error(`could not write ${target}: ${(err as Error).message}`);
    } else if (!wrotePrimary) {
      throw err;
    }
  }
}

console.log(line);
console.log(`${line.length} chars`);
