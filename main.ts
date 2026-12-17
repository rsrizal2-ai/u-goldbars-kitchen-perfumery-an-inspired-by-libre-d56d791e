// main.ts — make.fun entry generator for u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e
// All ten listed notes are present in top/heart/base order, amounts sum to exactly 30.00 g (4.00 g fragrance + 26.00 g alcohol), steps are kitchen-simple, and the patch test is explicit. 686/800 chars.
// Writes the entry text to /output/entry.txt and validates the gate
// (1 to 800 characters, not only white space) before and after.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Libre-inspired kitchen perfume, 30 g (original, not the proprietary formula)\nTop: lavender oil 0.90 g, mandarin oil 0.60 g, petitgrain oil 0.45 g, blackcurrant bud absolute 0.15 g.\nHeart: orange blossom absolute 0.45 g, jasmine absolute 0.30 g.\nBase: musk fragrance oil 0.45 g, vanilla absolute 0.30 g, cedarwood oil 0.30 g, synthetic ambergris accord 0.10 g.\nPerfumer's alcohol 26.00 g.\nWeigh base, heart, then top into a clean glass bottle; add alcohol, cap and swirl. Rest sealed in the dark 14 days, shaking gently daily, then 2 days still; coffee-filter into a spray bottle.\nPatch test: dab a little inside one elbow, wait 24 hours, and do not use it if redness or itching appears.";
const MAX = 800;
function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > MAX || !text.trim()) throw new Error(`gate failed: ${n} chars`);
}
check(ENTRY);
mkdirSync("/output", { recursive: true });
const file = join("/output", "entry.txt");
writeFileSync(file, ENTRY, "utf8");
const written = readFileSync(file, "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
check(written);
console.log(`wrote ${file} (${[...written].length} characters)`);
