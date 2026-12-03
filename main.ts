// One Emoji for Your Wallet Today
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// Writes exactly one emoji to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when set, for local runs): the single emoji that shows what the
// entrant's wallet looks like today.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet is on low battery: drained, dead, out of charge.
// One codepoint, no words, no letters, no numbers, nothing else.
const EMOJI = "🪫";

// Guard the gate before writing: exactly one emoji, 1-280 characters,
// not only whitespace, no trailing newline, no second emoji hiding in
// the string. A single codepoint keeps the entry byte-identical on
// every run, so both grading runs produce the same file.
if ([...EMOJI].length !== 1) {
  throw new Error(`Entry must be exactly one emoji, got ${[...EMOJI].length} characters.`);
}
if (EMOJI.length < 1 || EMOJI.length > 280 || !/\S/.test(EMOJI)) {
  throw new Error("Entry must be 1-280 non-whitespace characters.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
console.log(`Wrote one emoji to ${join(outDir, "entry.txt")}`);
