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

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// --- Validated price inputs -------------------------------------------
// The entry's numbers, checked before they are used. The forecast, the
// reference price, the support cluster and the invalidation level must all
// be finite positive prices in the order support < call < reference <
// invalidation; anything else aborts before any output is written.
const PRICE = {
  call: 1290, // forecast close tomorrow (7 Dec 2026)
  reference: 1337, // price at time of writing (~$1,337)
  support: 1284, // support cluster sellers retest
  invalidation: 1420, // Dec 6 high; a close above voids the thesis
} as const;

function validatePrice(name: string, value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new Error(`invalid price for ${name}: ${String(value)}`);
  }
  return value;
}

for (const [name, value] of Object.entries(PRICE)) {
  validatePrice(name, value);
}
if (
  !(
    PRICE.support < PRICE.call &&
    PRICE.call < PRICE.reference &&
    PRICE.reference < PRICE.invalidation
  )
) {
  throw new Error(
    "price inputs out of order: expected support < call < reference < invalidation",
  );
}

const VERIFY = process.argv.includes("--verify");

const CALL = "ETH closes tomorrow near $1,290, down from ~$1,337.";

const THESIS = [
  "The Dec 4 crash broke the $1,600 shelf and printed a $1,300 low on $600M of liquidations; Dec 5's flat close was consolidation, not absorption.",
  "US spot ETFs saw $70M net outflows on Dec 4, so the marginal buyer is gone while forced sellers still hold inventory.",
  "Thin Sunday liquidity lets sellers retest the $1,284 support cluster.",
].join(" ");

const INVALIDATION =
  "INVALIDATION: a daily close above $1,420, the Dec 6 high — that would mean buyers reclaimed the range and this thesis is wrong.";

function buildEntry(): string {
  const entry = `CALL: ${CALL} ${THESIS} ${INVALIDATION}`;
  // The built text must carry the validated prices it argues from.
  for (const [label, price] of [
    ["call", PRICE.call],
    ["invalidation", PRICE.invalidation],
  ] as const) {
    if (!entry.includes(`$${price.toLocaleString("en-US")}`)) {
      throw new Error(
        `built entry is missing the validated ${label} price $${price}`,
      );
    }
  }
  return entry;
}

const entry = buildEntry();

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

// --verify: re-run the entry logic from scratch and assert the output on
// disk matches it byte for byte. Default runs are unaffected.
if (VERIFY) {
  const rebuilt = buildEntry();
  if (rebuilt !== entry) {
    throw new Error(
      "verify failed: rebuilt entry differs from the entry just written",
    );
  }
  const onDisk = readFileSync("/output/entry.txt", "utf8");
  if (onDisk !== entry) {
    throw new Error(
      "verify failed: /output/entry.txt does not match the recomputed entry",
    );
  }
  console.log(
    `verify ok: /output/entry.txt matches recomputed entry (${entry.length} chars)`,
  );
}
