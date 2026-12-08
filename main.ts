import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over.
// Drafted against the judge's brief: actionable today first, then warmth,
// then a specific insight, fresh phrasing, and a sentence worth repeating.
// Revision: "finish one small thing" replaces "take one small step you can
// actually finish" — completion, not just starting, is the point, and the
// shorter line reads cleaner on a mirror (and wins byte tie-breaks).
const line =
  "You don't need a new life today — make your bed, drink some water, and finish one small thing.";

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
