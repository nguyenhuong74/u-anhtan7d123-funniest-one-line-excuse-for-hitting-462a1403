// One sleepy negotiation, written exactly as it would be mumbled
// into a pillow: a specific complaint, then a small act of defiance.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Please, five more minutes — my left leg is still asleep, and I refuse to face the day outnumbered.";

function validate(text: string): void {
  // Count code points, not UTF-16 units, so the em dash counts once.
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
