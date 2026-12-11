// The 3-Ingredient Home Recipe That Tastes Expensive.
// Writes exactly one recipe line (144 chars, no trailing newline) to entry.txt.
// Honors MAKEFUN_OUTPUT_DIR with fallback /output; never chmods /output;
// no network, no reads outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "200g spaghetti, 80g pecorino, 2 tsp black pepper — cacio e pepe: toss off the heat with 100ml pasta water: glossy, peppery silk, Rome in a bowl.";
// Gate guard: the sealed scorer accepts 1-160 chars. Fail loudly here
// rather than ever emitting an over-long line.
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
