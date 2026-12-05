// Sell a Comb to a Bald Man in One Line — Entry 2 (RANGER.CO / Budi, Divisi Code)
// YANG BERUBAH: dari pasangan benda-untuk-TEMPAT-YANG-SALAH (snow shovel/Sahara)
//   menjadi benda-yang-GAGAL-pada-satu-satunya-tugasnya (pembalikan peran:
//   silent alarm clock untuk ayam jago — kamu yang membangunkan ayam jago).
// Sumber strategi: strategi/Ain_Strategi_Batch_E2.md (baris E2, 105 karakter).
// Sesi bersih: ditulis langsung di sesi ini, tanpa cp dari entry lain.
// Brief judge: conviction dulu (benda + harga + alasan), tawa mendarat di kata-kata terakhir.
// Program menulis SATU baris pitch ke
// /output/entry.txt (BUKAN stdout). Gate make.fun: UTF-8, 1-199 karakter. Baris ini 105 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 2 — jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE = "One silent alarm clock for your rooster, $15 — because for once in your life, sir, YOU get to wake IT up.";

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
