import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for missing the 9 AM call.
// Gate: UTF-8 text, 1 to 120 characters, not only white space, single line.
const excuse =
  "Sorry, stepped out for coffee at 8:50, locked myself out, and watched the 9 AM call start through my kitchen window.";

const chars = [...excuse].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry.txt must be 1-120 characters, got ${chars}`);
}
if (excuse.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
