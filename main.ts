// One-Line Memecoin Pitch — make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// Invents a memecoin that does not exist and pitches it in one sentence,
// with a completely straight face. No coin is bought, sold or promoted:
// the whole contest is the name and the line.
//
// The coin: $UNREAD — backed 1:1 by whitepapers nobody has read, so its
// fundamentals are, quite literally, unreadable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "UNREAD is backed 1:1 by whitepapers nobody has read, so its fundamentals are literally unreadable.";

function main(): void {
  // The gate allows 1 to 160 characters; refuse to write anything outside it.
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`entry is ${ENTRY.length} characters, must be 1-160`);
  }

  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    (() => {
      throw new Error("MAKEFUN_OUTPUT_DIR is not set");
    })();

  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, { encoding: "utf8", mode: 0o644 });
}

main();
