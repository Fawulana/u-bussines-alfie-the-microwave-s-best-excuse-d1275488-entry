// The Microwave's Best Excuse — make.fun bounty entry.
//
// Writes exactly one line to /output/entry.txt: the excuse a microwave
// gives when it has stopped heating the food but keeps spinning.
// Deterministic, offline, Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One sentence, first person, deadpan: the magnetron (the part that heats)
// has retired, so all that is left is the spin — a very expensive lazy Susan.
// The line is 76 characters, well inside the 1–280 character gate, and
// carries no second sentence, hashtag, or stage direction.
const LINE =
  "My magnetron retired mid-shift, so now I'm just a very expensive lazy Susan.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), LINE + "\n", "utf8");
}

main();
