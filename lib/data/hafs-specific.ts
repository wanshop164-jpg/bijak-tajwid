import type { HafsKhas } from "../types";

// Audio URLs dari everyayah.com (Sheikh Mahmoud Khalil Al-Husary, 128kbps)
// Format: https://everyayah.com/data/Husary_128kbps/SSSAAA.mp3
// SSS = nombor surah (3 digit), AAA = nombor ayat (3 digit)

export const HAFS_SPECIFIC: ReadonlyArray<HafsKhas> = [
  {
    id: "imalah",
    nama: "Imalah",
    surah: "Surah Hud · ayat 41",
    surahNum: 11,
    ayatNum: 41,
    warna: "emerald",
    icon: "🌿",
    maksud:
      "Memiringkan bunyi Alif ke arah Ya' (bunyi antara 'a' dan 'e'). Dalam Hafs, hanya berlaku sekali dalam keseluruhan al-Quran.",
    ayat: "وَقَالَ ٱرْكَبُوا۟ فِيهَا بِسْمِ ٱللَّهِ مَجْر۪ىٰهَا وَمُرْسَىٰهَآ",
    fokus: "مَجْر۪ىٰهَا",
    sebutan: "majreehaa (bukan 'majraahaa')",
    nota:
      "Tanda khas: titik kecil bujur (◌۪) di bawah huruf — petanda Imalah. Hanya satu tempat dalam seluruh Mushaf bagi Riwayat Hafs.",
  },
  {
    id: "isymam",
    nama: "Isymam",
    surah: "Surah Yusuf · ayat 11",
    surahNum: 12,
    ayatNum: 11,
    warna: "amber",
    icon: "💫",
    maksud:
      "Mencakup bibir (seperti menyebut huruf berbaris depan) tanpa mengeluarkan bunyi, sebagai isyarat asal kalimah.",
    ayat: "قَالُوا۟ يَٰٓأَبَانَا مَا لَكَ لَا تَأْمَ۫نَّا عَلَىٰ يُوسُفَ",
    fokus: "لَا تَأْمَ۫نَّا",
    sebutan: "laa ta'mannaa (bibir dibulatkan ketika sebut نَّا)",
    nota:
      "Asalnya 'تَأْمَنُنَا'. Isymam ialah isyarat visual sahaja — tiada bunyi vokal dikeluarkan. Tanda dalam mushaf: bulatan kecil (۫) di atas Mim.",
  },
  {
    id: "tashil",
    nama: "Tashil",
    surah: "Surah Fussilat · ayat 44",
    surahNum: 41,
    ayatNum: 44,
    warna: "teal",
    icon: "🪶",
    maksud:
      "Memudahkan sebutan Hamzah kedua antara hamzah dan alif — tidak hamzah penuh, tidak juga alif sepenuhnya.",
    ayat:
      "وَلَوْ جَعَلْنَٰهُ قُرْءَانًا أَعْجَمِيًّا لَّقَالُوا۟ لَوْلَا فُصِّلَتْ ءَايَٰتُهُۥٓ ۖ ءَا۬عْجَمِيٌّ وَعَرَبِيٌّ",
    fokus: "ءَا۬عْجَمِيٌّ",
    sebutan: "a~a'jamiyy (hamzah kedua dilembutkan)",
    nota:
      "Hanya satu tempat dalam Riwayat Hafs. Tanda: bulatan kecil di atas hamzah kedua — sebutkan separuh hamzah, separuh huruf mad.",
  },
  {
    id: "naql",
    nama: "Naql",
    surah: "Surah Al-Hujurat · ayat 11",
    surahNum: 49,
    ayatNum: 11,
    warna: "rose",
    icon: "🔁",
    maksud:
      "Memindahkan baris hamzah qat' kepada huruf sukun sebelumnya, lalu hamzah itu digugurkan.",
    ayat: "بِئْسَ ٱلِٱسْمُ ٱلْفُسُوقُ بَعْدَ ٱلْإِيمَٰنِ",
    fokus: "بِئْسَ ٱلِٱسْمُ",
    sebutan: "bi'salismu (bukan 'bi'sal-ismu')",
    nota:
      "Kasrah hamzah dipindahkan ke huruf Lam sebelumnya. Tanda dalam mushaf: hamzah digugurkan dan baris diletak di bawah Lam.",
  },
];

// Helper untuk dapatkan URL audio
export function audioUrl(surahNum: number, ayatNum: number): string {
  const s = String(surahNum).padStart(3, "0");
  const a = String(ayatNum).padStart(3, "0");
  return `https://everyayah.com/data/Husary_128kbps/${s}${a}.mp3`;
}
