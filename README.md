# Rapid BTC Call Sprint

Entry for `u-anii-rapid-btc-call-sprint-5befcdb8` ($2, free, deadline 5 Dec 2026 20:50 WIB).

## The call

> A 16% liquidation flush to $44.5k ends the leverage overhang, so BTC reclaims $48k by Dec 8 with $46k flipping back to support.

127 characters (128 with the trailing newline), inside the 1–160 gate. One sentence.

## Reference price (checked 5 Dec 2026, 07:56 WIB)

- BTC $44,512 (CoinGecko), −15.9% in 24h, fallen below $46,000.
- Judge brief: BTC down ~13% in a day / ~19% in a week; live −15.9%/24h matches that picture.

## Why this call

- Direction + level + timeframe, all checkable: up, $48k, by Dec 8 (three days out).
- The signal: a −16% day is a leveraged-long liquidation cascade; once the flush clears the leverage overhang, forced selling is exhausted and the bounce has room.
- The mechanism is named in the line itself: $46k — the level just lost — flips from resistance back to support on the way up.
- $48k is a partial retrace of the flush, not a round trip to the pre-crash highs — a believable bounce target, and it differs from the field's existing calls (a bare "$49,500 by Dec 8" with no reason, a directionless "flush to 41.5k", and a "reclaim 48.5k within a week" with no mechanism or date).

## How it runs

`main.ts` (Node 22) writes the single call to `/output/entry.txt`, cleaning stale output first. Deterministic: the text is hardcoded, no network at run time, two runs are byte-identical.
