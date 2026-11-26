import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Synchronized Napping: four athletes, one mattress — gold for the deepest sleeper, scored on drool symmetry and snores in perfect unison.";

// Gate: one line, 1 to 200 characters, not only whitespace.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`entry fails the gate at ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
