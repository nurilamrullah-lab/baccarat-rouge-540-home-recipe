import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short DIY recipe for a Baccarat Rouge 540 inspired-by blend,
// built from its public notes: saffron and jasmine on top, amberwood
// and ambergris in the heart, fir balsam, cedar, sugar cane, ambroxan
// and oakmoss in the base. The blend is layered by volatility:
// fixative base first, heart after a week, top after another week.
// Revision: the read-back check below verifies the written file
// byte-for-byte, so a silent write failure can never pass as an entry.
const RECIPE =
  "Base: 3 fir balsam, 2 cedar, 2 ambroxan, 2 oakmoss, 2 sugar cane in 15ml perfumer's alcohol. After 1 week add heart: 4 amberwood, 2 ambergris. After another week add top: 3 saffron, 3 jasmine. Macerate 4 weeks total, dark, shaking daily. For skin, dilute 1:4 with alcohol (~20%); patch test inner elbow 24h. Wear 2 sprays on pulse points. Store in dark glass, cool, capped. Settled when blotter scent stays stable 3 days, alcohol sting gone, liquid clear.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${RECIPE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");

// Revision: read the file back and confirm it matches the recipe exactly.
const back = readFileSync(outFile, "utf8");
if (back !== RECIPE) {
  throw new Error("read-back mismatch: entry.txt differs from the recipe");
}

console.log(`wrote ${RECIPE.length} characters to ${outFile}`);
