import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A 16% liquidation flush to $44.5k ends the leverage overhang, so BTC reclaims $48k by Dec 8 with $46k flipping back to support.";

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error("entry text out of bounds");
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const outFile = join(outDir, "entry.txt");

if (existsSync(outFile)) {
  rmSync(outFile);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
