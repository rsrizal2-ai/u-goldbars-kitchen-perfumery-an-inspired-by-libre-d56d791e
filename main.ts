// main.ts — make.fun entry generator for u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e
// Rework: lavender now appears in BOTH top and heart, as the brief lists it
// (the previous draft had it only on top). All ten notes, gram amounts in
// 0.05 g steps a 0.01 g kitchen scale can measure, summing to exactly
// 30.00 g (4.00 g fragrance + 26.00 g alcohol), simple mixing/maceration,
// one explicit patch test, original inspired-by framing.
// Writes the entry text to /output/entry.txt and validates the gate
// (1 to 800 characters, not only white space) before and after.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = [
  "Libre-inspired kitchen perfume, 30 g — original, not the proprietary formula. You need a 0.01-gram scale.",
  "Top: lavender oil 0.60 g, mandarin oil 0.60 g, petitgrain oil 0.45 g, blackcurrant bud absolute 0.15 g.",
  "Heart: lavender oil 0.30 g, orange blossom absolute 0.45 g, jasmine absolute 0.30 g.",
  "Base: musk fragrance oil 0.45 g, vanilla absolute 0.30 g, cedarwood oil 0.30 g, synthetic ambergris accord 0.10 g.",
  "Perfumer's alcohol 26.00 g.",
  "Weigh base, then heart, then top into a clean glass bottle; add the alcohol, cap, label with the date, and swirl. Rest sealed in the dark 14 days, shaking gently once a day, then 2 days still; pour through a coffee filter into a 30 ml spray bottle.",
  "Patch test: dab a little inside one elbow, wait 24 hours, and do not use it if redness or itching appears.",
].join("\n");
const MAX = 800;
function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > MAX || !text.trim()) throw new Error(`gate failed: ${n} chars`);
  // Recipe invariants: every listed note present, amounts total 30.00 g.
  for (const note of ["lavender", "mandarin", "blackcurrant", "petitgrain",
    "orange blossom", "jasmine", "musk", "vanilla", "cedar", "ambergris"])
    if (!text.includes(note)) throw new Error(`missing note: ${note}`);
  const grams = [...text.matchAll(/(\d+\.\d\d) g/g)].map((m) => Number(m[1]));
  const total = grams.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 30) > 1e-9) throw new Error(`amounts sum to ${total} g, not 30.00 g`);
}
check(ENTRY);
mkdirSync("/output", { recursive: true });
const file = join("/output", "entry.txt");
writeFileSync(file, ENTRY, "utf8");
const written = readFileSync(file, "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
check(written);
console.log(`wrote ${file} (${[...written].length} characters)`);
