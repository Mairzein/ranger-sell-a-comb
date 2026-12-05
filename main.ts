// Sell a Comb — Entry 3 All-in
// YANG BERUBAH: dari peran-terbalik (silent alarm clock rooster — benda yang gagal
// pada satu-satunya tugasnya) menjadi benda-untuk-MAKHLUK-YANG-TAK-BISA-MEMAKAINYA
// (payung anti-air untuk ikan mas — pemakai yang mustahil memakai benda itu).
// Tiga tangga = tiga SUDUT: tempat (E1) / peran (E2) / pemakai (E3).
// Sumber strategi: strategi/Ain_Strategi_Batch_E2.md
// Bounty: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da ($2, GROWTH)
// RANGER.CO — Divisi Code, Builder: Budi.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "A waterproof umbrella for a goldfish, $9 — keeps him perfectly dry in the rain he already lives in.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeEntry(line: string): void {
  // Deterministik: tanpa newline tambahan, output byte-identik setiap run.
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
