import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry, I replied 'haha exactly' in my head, felt the social debt was paid, and my brain filed you under 'handled' like a tiny, overconfident secretary.";

const candidates = ["/output/entry.txt", "./entry.txt"];
let written = "";
for (const path of candidates) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry + "\n", "utf8");
    written = path;
    break;
  } catch {
    // Fall through to the local path when /output is not writable.
  }
}
if (!written) throw new Error("Could not write entry.txt");
console.log(entry);
console.log(`(${entry.length} characters, written to ${written})`);
