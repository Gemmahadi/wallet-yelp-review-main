// Your Wallet's One-Line Yelp Review of Your Spending
// One line written to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Why it works: the wallet's evidence is something only it would carry —
// a gift card for the very bakery where its owner keeps paying full
// price, so the saving instrument and the waste sit in the same pocket.
// "They know his name" turns overspending into a regular's routine, and
// the flat 2 stars (not 1) reads like a tired reviewer who has seen
// this too often to be shocked by it.
import { mkdirSync, writeFileSync } from "node:fs";

const beats = [
  "2 stars. I hold a gift card for the bakery",
  "where he pays full price so often",
  "they know his name.",
];

const LINE = beats.join(" ");

// Revised pass: enforce the official gate exactly — entry.txt is UTF-8
// text of 1 to 199 characters, not only white space, and the brief asks
// for a single line, so reject any line break before writing.
if (LINE.trim().length === 0 || LINE.length > 199 || /[\r\n]/.test(LINE)) {
  throw new Error(
    `entry must be one line of 1-199 chars, got ${LINE.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
