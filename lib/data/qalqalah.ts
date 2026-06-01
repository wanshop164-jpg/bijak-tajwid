import type { HukumTajwid } from "../types";

export const QALQALAH: ReadonlyArray<HukumTajwid> = [
  {
    id: "qalqalah-sughra",
    nama: "Qalqalah Sughra (Kecil)",
    huruf: "ق ، ط ، ب ، ج ، د  (قُطْبُ جَدٍّ)",
    warna: "violet",
    maksud:
      "Memantulkan bunyi huruf qalqalah yang bersukun di pertengahan kalimah dengan pantulan ringan dan jelas.",
    contoh: [
      { arab: "يَقْطَعُونَ", rumi: "yaq-ta'oon", titik: "ق bersukun di tengah" },
      { arab: "يَجْعَلُونَ", rumi: "yaj-'aloon", titik: "ج bersukun di tengah" },
      { arab: "أَدْبَارَهَا", rumi: "ad-baarahaa", titik: "د bersukun di tengah" },
    ],
    nota:
      "Pantulan mestilah kemas dan ringkas — jangan ditambah baris atau diseret. Bunyinya seperti 'q' yang dipantul, bukan 'qa' atau 'qi'.",
  },
  {
    id: "qalqalah-kubra",
    nama: "Qalqalah Kubra (Besar)",
    huruf: "ق ، ط ، ب ، ج ، د",
    warna: "violet",
    maksud:
      "Memantulkan bunyi huruf qalqalah di hujung kalimah ketika diwaqafkan, dengan pantulan yang lebih kuat dan jelas.",
    contoh: [
      { arab: "ٱلْفَلَقْ", rumi: "al-falaQ (waqf)", titik: "ق di hujung ayat" },
      { arab: "أَحَدْ", rumi: "ahaD (waqf)", titik: "د di hujung ayat" },
      { arab: "ٱلْمُحِيطْ", rumi: "al-muheeT (waqf)", titik: "ط di hujung ayat" },
    ],
    nota:
      "Apabila diteruskan (washal), kembali kepada bunyi biasa tanpa pantulan. Pantulan Kubra lebih jelas berbanding Sughra.",
  },
  {
    id: "qalqalah-akbar",
    nama: "Qalqalah Akbar (Paling Besar)",
    huruf: "ق ، ط ، ب ، ج ، د bersabdu di hujung",
    warna: "violet",
    maksud:
      "Pantulan paling kuat — apabila huruf qalqalah bersabdu (tasydid) dan diwaqafkan di hujung kalimah.",
    contoh: [
      { arab: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", rumi: "tabb (waqf)", titik: "ب bersabdu waqf" },
      { arab: "وَٱلْحَجِّ", rumi: "al-Hajj (waqf)", titik: "ج bersabdu waqf" },
    ],
    nota:
      "Sebahagian ulama menggolongkannya bersama Qalqalah Kubra. Pantulan paling jelas kerana huruf bersabdu memberi tekanan tambahan.",
  },
];
