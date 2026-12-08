// One-Line Memecoin Pitch — make.fun bounty u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// Writes one invented memecoin name plus a one-sentence pitch to
// <output dir>/entry.txt. The line is fixed in this file: the program
// takes no input, reads no clock and touches no network, so every run
// writes the exact same bytes.
//
// The pitch: JUNKDRAWER — one coin, 400 use cases, none of them written
// down, just like the drawer. The name and the line need each other: a
// junk drawer is a pile of things with no use case written down anywhere,
// which is exactly what the coin claims, delivered with a straight face.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$JUNKDRAWER: one coin, 400 use cases, none of them written down — just like the drawer.";

// The entry gate: /output/entry.txt must hold 1–160 characters of
// non-blank UTF-8 text. Refuse to write anything invalid instead of
// handing in a line the gate would reject.
const chars = [...LINE].length;
if (LINE.trim().length === 0 || chars < 1 || chars > 160) {
  console.error(
    `entry line is ${chars} characters; it must be 1–160 non-blank characters`,
  );
  process.exit(1);
}

// A stray space at either end would be shipped to the judge verbatim,
// and the line must carry the coin's name, or name and pitch would not
// need each other.
if (!LINE.includes("JUNKDRAWER")) {
  console.error("entry line must name the memecoin");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("entry line must not start or end with whitespace");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
