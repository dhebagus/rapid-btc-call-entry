import { existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rapid BTC Call Sprint (u-anii-rapid-btc-call-sprint-5befcdb8).
// Live context at build time (CoinGecko, 5 Dec 2026 ~07:56 WIB): BTC $44,512,
// -15.9% in 24h, fallen below $46,000 on a liquidation flush.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text =
  "A 16% liquidation flush to $44.5k ends the leverage overhang, so BTC reclaims $48k by Dec 8 with $46k flipping back to support.";

// Clean stale output: remove only the previous entry.txt, if present.
// Never touch subfolders or any other file in the output directory,
// and never delete the output directory itself.
const entry = join(out, "entry.txt");
if (existsSync(entry)) rmSync(entry);

writeFileSync(entry, text + "\n", "utf8");
