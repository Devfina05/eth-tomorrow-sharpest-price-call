// ETH Tomorrow: Sharpest Price Call Wins $3
// Entry program: writes one short ETH forecast for tomorrow (7 Dec 2026)
// to /output/entry.txt.
//
// Market picture observed on 6 Dec 2026 (~02:00 UTC) and baked into the call:
//   - ETH ~$1,337, down ~5% in 24h and ~19% in 7 days.
//   - 3 Dec close $1,614; 4 Dec crashed to a $1,300 low and closed $1,414;
//     5 Dec closed flat at $1,413; 6 Dec range $1,243-$1,424.
//   - $600M of liquidations into the 4 Dec crash; US spot ETFs saw $70M of
//     net outflows on 4 Dec.
//   - The $1,312 pivot and the $1,284 support cluster sit just below price;
//     the Dec 6 high is $1,420.
//
// The program takes one clear view (lower) and argues it at full strength:
// the crash broke the $1,600 shelf, the flat 5 Dec close was consolidation
// rather than absorption, the marginal buyer is gone, and thin Sunday
// liquidity lets sellers retest support. The invalidation is a daily close
// above $1,420, which would show buyers reclaimed the range.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL = "ETH closes tomorrow near $1,290, down from ~$1,337.";

const THESIS = [
  "The Dec 4 crash broke the $1,600 shelf and printed a $1,300 low on $600M of liquidations; Dec 5's flat close was consolidation, not absorption.",
  "US spot ETFs saw $70M net outflows on Dec 4, so the marginal buyer is gone while forced sellers still hold inventory.",
  "Thin Sunday liquidity lets sellers retest the $1,284 support cluster.",
].join(" ");

const INVALIDATION =
  "INVALIDATION: a daily close above $1,420, the Dec 6 high — that would mean buyers reclaimed the range and this thesis is wrong.";

const entry = `CALL: ${CALL} ${THESIS} ${INVALIDATION}`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space.
if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry is ${entry.length} characters; must be 1-600`);
}
if (!entry.trim()) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
