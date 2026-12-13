import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Ordered consciousness for the freedom, received back pain, rent, and a brain that replays embarrassing moments at 3am, would not renew ★★☆☆☆";

if (line !== line.trim() || /[\r\n]/.test(line)) {
  throw new Error("Entry must be a single trimmed line.");
}
if (line.length > 199) {
  throw new Error(`Entry is ${line.length} characters; the limit is 199.`);
}

if (!/[★☆]{5}$/.test(line)) {
  throw new Error("Entry must close with a five-star rating.");
}

const words = line.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`Entry is ${words.length} words; the limit is 25.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`chars: ${line.length}`);
console.log(`words: ${words.length}`);
