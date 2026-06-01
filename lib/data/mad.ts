import type { HukumTajwid } from "../types";

export const MAD: ReadonlyArray<HukumTajwid> = [
  {
    id: "mad-asli",
    nama: "Mad Asli / Tabi'i",
    huruf: "ا ، و ، ي",
    warna: "rose",
    maksud:
      "Memanjangkan bacaan selama 2 harakat apabila ada huruf mad asli tanpa sebab tambahan (hamzah / sukun) selepasnya.",
    contoh: [
      { arab: "قَالَ", rumi: "qaala", titik: "Mad Alif" },
      { arab: "يَقُولُ", rumi: "yaquulu", titik: "Mad Waw" },
      { arab: "قِيلَ", rumi: "qeela", titik: "Mad Ya'" },
    ],
    nota: "Asas semua mad — kadar 2 harakat sahaja, baik di hadrah, washal, atau waqf.",
  },
  {
    id: "mad-wajib",
    nama: "Mad Wajib Muttasil",
    huruf: "Mad bertemu Hamzah dalam satu kalimah",
    warna: "rose",
    maksud:
      "Wajib dipanjangkan 4 atau 5 harakat (Riwayat Hafs Tariq Shatibiyyah) apabila huruf mad diikuti hamzah dalam kalimah yang sama.",
    contoh: [
      { arab: "جَآءَ", rumi: "jaa~~a (4–5 harakat)", titik: "ا + ء" },
      { arab: "السَّمَآءِ", rumi: "as-samaa~~i", titik: "ا + ء" },
    ],
    nota:
      "Hafs/Shatibiyyah: dibaca tawassut (4 harakat) — sesetengah ulama membenarkan 5. Pilih satu kadar dan konsisten sepanjang bacaan.",
  },
  {
    id: "mad-jaiz",
    nama: "Mad Jaiz Munfasil",
    huruf: "Mad di hujung kalimah bertemu Hamzah di kalimah berikut",
    warna: "rose",
    maksud:
      "Harus dipanjangkan 2, 4, atau 5 harakat (Hafs Shatibiyyah: pilihan 4 harakat adalah masyhur).",
    contoh: [
      { arab: "بِمَآ أُنزِلَ", rumi: "bimaa~ unzila", titik: "ا di hujung + ء di hadapan" },
      { arab: "إِنَّا أَنزَلْنَاهُ", rumi: "innaa~ anzalnaahu", titik: "ا + ء" },
    ],
    nota:
      "Disebut 'munfasil' (terpisah) kerana mad dan hamzah berada di dua kalimah berbeza. Konsisten dengan kadar Mad Wajib anda.",
  },
  {
    id: "mad-aridh",
    nama: "Mad 'Aridh Lissukun",
    huruf: "Mad sebelum huruf yang diwaqafkan (sukun mendatang)",
    warna: "rose",
    maksud: "Boleh dipanjangkan 2, 4, atau 6 harakat ketika berhenti di hujung ayat.",
    contoh: [
      { arab: "ٱلْعَالَمِينَ", rumi: "al-'aalameen (waqf)", titik: "ي + ن diwaqafkan" },
      { arab: "تَعْلَمُونَ", rumi: "ta'lamoon (waqf)", titik: "و + ن diwaqafkan" },
    ],
    nota: "Jika diteruskan (washal), kembali menjadi Mad Asli 2 harakat sahaja.",
  },
  {
    id: "mad-lazim",
    nama: "Mad Lazim",
    huruf: "Mad bertemu huruf bersukun asli",
    warna: "rose",
    maksud: "Wajib dipanjangkan 6 harakat — tiada pilihan lain.",
    contoh: [
      { arab: "ٱلضَّآلِّينَ", rumi: "ad-dhaaaaaaalleen", titik: "ا + ل bersabdu" },
      { arab: "آلْـَٔانَ", rumi: "aaaaaaal'aana", titik: "Surah Yunus" },
    ],
    nota:
      "Terbahagi kepada Mad Lazim Kalimi (dalam perkataan) dan Harfi (dalam huruf muqatta'at seperti الٓمٓ).",
  },
];
