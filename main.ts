import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The build isn't failing — it's protesting. After 47 commits today it unionized, and its first demand is that nobody deploys at midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = ENTRY.trim();
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}
const byteLen = Buffer.byteLength(text, "utf8");
if (byteLen > 1024) {
  throw new Error(`entry too large: ${byteLen} bytes`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
