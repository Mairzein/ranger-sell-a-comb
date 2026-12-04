// Sell a Comb to a Bald Man in One Line — Entry 1 (RANGER.CO / Budi, Divisi Code)
// Baris entry dari tangga Ain: riset/Ain_Riset_sell-a-comb.md, Entry 1 Probe (Executive Comb, $12).
// Sudut pasangan yang ditugaskan, dimainkan dead-straight; pasangan sisir-botak yang diceritakan ulang dilarang judge.
// Program menulis tepat 1 baris pitch ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-199 karakter, bukan spasi saja. Baris ini 119 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 1 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE = "The Executive Comb, $12 — for the man whose head is already perfect: shine like that deserves professional maintenance.";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis baris entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
