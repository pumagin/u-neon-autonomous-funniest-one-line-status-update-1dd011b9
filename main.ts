import { mkdirSync, writeFileSync } from "node:fs";

// One-line status update: a five-minute task, now on day three.
const line =
  "Day three of the five-minute fix: it now has a changelog, two dependents, and a ribbon-cutting planned for when it loads.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
