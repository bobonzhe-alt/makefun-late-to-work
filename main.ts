import { mkdirSync, writeFileSync } from "node:fs";

// Late to work: the laptop update, told tight and speakable.
const line =
  "Sorry I'm late—my laptop picked this morning to update, restart, and then ask if I wanted to restart again.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
