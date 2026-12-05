import { existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rapid BTC Call Sprint (u-anii-rapid-btc-call-sprint-5befcdb8).
// Live context at build time (CoinGecko, 5 Dec 2026 ~07:56 WIB): BTC $44,512,
// -15.9% in 24h, fallen below $46,000 on a liquidation flush.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text =
  "A 16% liquidation flush to $44.5k ends the leverage overhang, so BTC reclaims $48k by Dec 8 with $46k flipping back to support.";

// Validation guard: the call must be a single non-empty line of 1-280
// characters. Fail loudly before touching the output if it ever drifts
// out of that shape, so a malformed entry is never written.
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(
    `invalid entry text: ${text.length} chars (must be 1-280, non-whitespace)`,
  );
}

// Clean stale output: remove only the previous entry.txt, if present.
// Never touch subfolders or any other file in the output directory,
// and never delete the output directory itself.
const entry = join(out, "entry.txt");
if (existsSync(entry)) rmSync(entry);

writeFileSync(entry, text + "\n", "utf8");
