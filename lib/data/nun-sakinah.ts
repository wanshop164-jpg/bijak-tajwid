import type { HukumTajwid } from "../types";

export const NUN_SAKINAH: ReadonlyArray<HukumTajwid> = [
  {
    id: "izhar",
    nama: "Izhar Halqi",
    huruf: "ء ، هـ ، ع ، ح ، غ ، خ",
    warna: "amber",
    maksud:
      "Membaca Nun mati atau Tanwin dengan jelas dan terang tanpa sebarang dengung apabila bertemu enam huruf halkum.",
    contoh: [
      { arab: "مَنْ ءَامَنَ", rumi: "man aamana", titik: "نْ + ء" },
      { arab: "كُلٌّ ءَامَنَ", rumi: "kullun aamana", titik: "ـٌ + ء" },
    ],
    nota:
      "Dalam Riwayat Hafs, tanda sukun (نْ) ditulis jelas di atas huruf — petanda untuk dibaca terang tanpa dengung sama sekali.",
  },
  {
    id: "idgham",
    nama: "Idgham (Ma'al / Bila Ghunnah)",
    huruf: "ي ، ر ، م ، ل ، و ، ن  (يَرْمَلُونْ)",
    warna: "emerald",
    maksud:
      "Memasukkan bunyi Nun mati atau Tanwin ke dalam huruf selepasnya. Bersama dengung (ي ، ن ، م ، و) atau tanpa dengung (ل ، ر).",
    contoh: [
      { arab: "مَنْ يَّعْمَلْ", rumi: "may-ya'mal", titik: "Idgham ma'al ghunnah" },
      { arab: "مِنْ رَّبِّهِمْ", rumi: "mir-rabbihim", titik: "Idgham bila ghunnah" },
    ],
    nota:
      "Idgham Nun → Waw / Ya' dalam Hafs dibaca dengan ghunnah penuh (kamil). Tiada idgham apabila pertemuan dalam satu kalimah seperti دُنْيَا، صِنْوَانٌ — itu dipanggil 'Izhar Mutlak'.",
  },
  {
    id: "iqlab",
    nama: "Iqlab",
    huruf: "ب",
    warna: "rose",
    maksud:
      "Menukar bunyi Nun mati atau Tanwin kepada bunyi Mim (م) yang samar dan didengungkan apabila bertemu huruf Ba.",
    contoh: [
      { arab: "مِنۢ بَعْدِ", rumi: "mim-ba'di", titik: "نْ → م samar" },
      { arab: "سَمِيعٌۢ بَصِيرٌ", rumi: "samee'um-baseer", titik: "tanwin → م" },
    ],
    nota:
      "Tanda Resm Uthmani: huruf 'mim kecil' (ۢ) diletakkan menggantikan sukun atau salah satu baris tanwin — itulah isyarat Iqlab.",
  },
  {
    id: "ikhfa",
    nama: "Ikhfa' Haqiqi",
    huruf: "15 huruf: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
    warna: "teal",
    maksud:
      "Menyamarkan bunyi Nun mati atau Tanwin antara Izhar dan Idgham, disertai dengung selama 2 harakat.",
    contoh: [
      { arab: "مِنْ دُونِ", rumi: "min~duuni", titik: "samar + dengung" },
      { arab: "أَنفُسَكُمْ", rumi: "an~fusakum", titik: "نْ + ف" },
    ],
    nota:
      "Ghunnah Ikhfa' menebal apabila bertemu huruf Isti'la (ص ض ط ظ ق) dan menipis bagi huruf Istifal (selainnya).",
  },
];
