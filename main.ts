// Sell Sunscreen to a Vampire — one-liner entry for make.fun.
// The program writes one sales line to /output/entry.txt.
// The line is fixed: every run writes exactly the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a vampire cannot see himself in a mirror, so he can never
// spot his own sunburn coming. SPF 50 becomes the one mirror he can trust,
// and a single bottle hands him back the daylight he gave up centuries ago.
const LINE =
  "You can't see yourself in a mirror, so you'll never see the sunburn coming. SPF 50 is the only mirror a vampire can trust — one bottle, and daylight is yours again.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
