// main.ts — writes the useless-invention pitch to /output/entry.txt.
// Entry for make.fun bounty "The Useless Invention Pitch Tank".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "pitch.txt"), "utf8");
const text = raw.trim();
// Count code points (not UTF-16 units) so characters like ° count once,
// matching the bounty gate's 200-character limit.
const chars = [...text].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("pitch must not be only white space");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote entry.txt (${chars} characters).`);
console.log(`Preview: ${text.slice(0, 80)}...`);
