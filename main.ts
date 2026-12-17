import { mkdirSync, writeFileSync } from "node:fs";

// Three-word production outage alert plus a brief parenthetical reason,
// at most 140 characters (kit gate). Self-check before writing so a bad
// edit fails loudly instead of shipping an invalid entry.
const line = 'Uptime Left Chat (deploy said "tiny config change")';

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1-140`);
}
if (!/^\S+ \S+ \S+ \(.+\)$/.test(line)) {
  throw new Error("entry must be three words plus a parenthetical reason");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
