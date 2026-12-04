// Sell a Comb to a Bald Man in One Line — Entry 1 EFEKTIF (RANGER.CO / Budi, Divisi Code)
// Putusan Lili 2026-12-04 12:28 WIB: kandidat Executive Comb MATI (pasangan sisir-botak =
// pola yang dihukum poin Originality brief judge). Entry 1 efektif = baris tangga E2 Ain:
// pasangan tak terduga (snow shovel untuk gentleman di Sahara), dimainkan dead straight.
// Sumber teks: riset/Ain_Riset_sell-a-comb.md (tangga E2, 115 karakter terhitung Ain).
// Brief judge: conviction dulu (benda + harga + alasan), tawa mendarat di kata-kata terakhir.
// Program menulis SATU baris pitch ke
// /output/entry.txt (BUKAN stdout). Gate make.fun: UTF-8, 1-199 karakter. Baris ini 115 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 1 efektif — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE = "Premium snow shovel, $29 — for the gentleman in the Sahara who likes to be prepared for exactly one miracle a year.";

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
