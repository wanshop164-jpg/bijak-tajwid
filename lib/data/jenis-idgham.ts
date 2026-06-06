import type { HukumTajwid } from "../types";

export const JENIS_IDGHAM: ReadonlyArray<HukumTajwid> = [
  {
    id: "mutamasilain",
    nama: "Idgham Mutamasilain",
    huruf: "Dua huruf yang sama makhraj DAN sama sifat",
    warna: "emerald",
    maksud:
      "Bertemu dua huruf yang serupa — huruf pertama bersukun, huruf kedua berbaris. Cara bacaan: masukkan huruf pertama ke dalam huruf kedua secara sempurna.",
    contoh: [
      { arab: "بَل لَّا", rumi: "bal-laa → ballaa", titik: "ل sukun + ل berbaris" },
      { arab: "وَقَد دَّخَلُوا۟", rumi: "wa-qad-dakhaluu → waqaddakhaluu", titik: "د sukun + د berbaris" },
      { arab: "اضْرِب بِّعَصَاكَ", rumi: "iDrib-bi → iDribbi", titik: "ب sukun + ب berbaris" },
    ],
    nota:
      "Mutamasilain = dua huruf yang sama. Tidak diidghamkan jika huruf pertama ialah Wau atau Ya' Mad (kerana ia adalah huruf mad).",
  },
  {
    id: "mutajanisain",
    nama: "Idgham Mutajanisain",
    huruf: "Dua huruf yang sama MAKHRAJ tapi berlainan SIFAT",
    warna: "teal",
    maksud:
      "Bertemu dua huruf yang sama makhraj tetapi berlainan sifat. Cara bacaan: masukkan huruf pertama ke dalam huruf kedua secara sempurna.",
    contoh: [
      { arab: "أَثْقَلَت دَّعَوَا", rumi: "athqalat-da → athqaladda", titik: "ت sukun + د (sama makhraj)" },
      { arab: "وَدَّت طَّآئِفَةٌ", rumi: "waddat-Ta → waddaTTa", titik: "ت sukun + ط" },
      { arab: "إِذ ظَّلَمُوا", rumi: "idh-Za → iZZa", titik: "ذ sukun + ظ" },
      { arab: "يَلْهَث ذَّٰلِكَ", rumi: "yalhath-dha → yalhadhdha", titik: "ث sukun + ذ" },
    ],
    nota:
      "Pengecualian: Huruf ط bertemu ت diidghamkan secara TIDAK SEMPURNA (Idgham Naqis) — sifat itbaq (kuat) ط dikekalkan. Contoh: أَحَطْتُ، بَسَطْتَ.",
  },
  {
    id: "mutaqoribain",
    nama: "Idgham Mutaqoribain",
    huruf: "Dua huruf yang BERHAMPIRAN makhraj dan sifat",
    warna: "violet",
    maksud:
      "Mengikut Riwayat Hafs, hanya berlaku pada dua pasangan: huruf ل bertemu ر، dan huruf ق bertemu ك. Diidghamkan secara sempurna tanpa dengung.",
    contoh: [
      { arab: "بَل رَّبُّكُمْ", rumi: "bal-rabbukum → barrabbukum", titik: "ل sukun + ر" },
      { arab: "قُل رَّبِّ", rumi: "qul-rabbi → qurrabbi", titik: "ل sukun + ر" },
      { arab: "أَلَمْ نَخْلُقكُّم", rumi: "nakhluq-kum → nakhlukkum", titik: "ق sukun + ك" },
    ],
    nota:
      "Pengecualian: Surah Al-Muthaffifin ayat 14 (بَلْ ۜ رَانَ) — tidak diidghamkan kerana wajib dibaca dengan saktah (berhenti seketika).",
  },
];
