import type { HafsKhas } from "../types";

// 6 Bacaan Gharib dalam Riwayat Hafs (mengikut Nota Fatehah Learning Centre)
// Format audio: https://everyayah.com/data/Husary_128kbps/SSSAAA.mp3

export const HAFS_SPECIFIC: ReadonlyArray<HafsKhas> = [
  {
    id: "saktah",
    nama: "Saktah",
    surah: "4 tempat dalam Riwayat Hafs",
    surahNum: 18,
    ayatNum: 1,
    warna: "violet",
    icon: "⏸️",
    maksud:
      "Berhenti seketika tanpa mengambil nafas baru — menahan nafas, kemudian sambung. Tanda: huruf س kecil di atas perkataan.",
    ayat: "ٱلْحَمْدُ لِلَّهِ ٱلَّذِىٓ أَنزَلَ عَلَىٰ عَبْدِهِ ٱلْكِتَٰبَ وَلَمْ يَجْعَل لَّهُۥ عِوَجَا ۜ قَيِّمًا",
    fokus: "عِوَجَا ۜ قَيِّمًا",
    sebutan: "'iwajaa (saktah) qayyiman",
    nota:
      "4 tempat saktah dalam Hafs: (1) Al-Kahfi:1 antara عِوَجَا dan قَيِّمًا، (2) Yasin:52 antara مَرْقَدِنَا dan هَذَا، (3) Al-Qiyamah:27 antara مَنْ dan رَاقٍ، (4) Al-Muthaffifin:14 antara بَلْ dan رَانَ.",
  },
  {
    id: "imalah",
    nama: "Imalah",
    surah: "Hud · ayat 41 (satu-satunya tempat)",
    surahNum: 11,
    ayatNum: 41,
    warna: "emerald",
    icon: "🌿",
    maksud:
      "Memiringkan bunyi Alif ke arah Ya' (bunyi antara 'a' dan 'e'). Dalam Hafs, hanya satu tempat dalam keseluruhan al-Quran.",
    ayat: "وَقَالَ ٱرْكَبُوا۟ فِيهَا بِسْمِ ٱللَّهِ مَجْر۪ىٰهَا وَمُرْسَىٰهَآ",
    fokus: "مَجْر۪ىٰهَا",
    sebutan: "majreehaa (bukan 'majraahaa')",
    nota:
      "Tanda: titik bujur kecil (۪) di bawah huruf Ra. Bunyi 'i' ringan tetapi tidak penuh — antara fathah dan kasrah.",
  },
  {
    id: "isymam",
    nama: "Isymam",
    surah: "Yusuf · ayat 11 (satu-satunya tempat)",
    surahNum: 12,
    ayatNum: 11,
    warna: "amber",
    icon: "💫",
    maksud:
      "Mencakup/memuncungkan kedua bibir mulut (seperti menyebut huruf berbaris depan) tanpa mengeluarkan bunyi vokal.",
    ayat: "قَالُوا۟ يَٰٓأَبَانَا مَا لَكَ لَا تَأْمَ۫نَّا عَلَىٰ يُوسُفَ",
    fokus: "لَا تَأْمَ۫نَّا",
    sebutan: "laa ta'mannaa (bibir dibulatkan)",
    nota:
      "Asalnya 'تَأْمَنُنَا'. Isymam isyarat visual sahaja — tiada bunyi vokal. Tanda: bulatan kecil (۫) di antara huruf Mim dan Nun.",
  },
  {
    id: "tashil",
    nama: "Tashil",
    surah: "Fussilat · ayat 44 (satu-satunya tempat)",
    surahNum: 41,
    ayatNum: 44,
    warna: "teal",
    icon: "🪶",
    maksud:
      "Memudahkan/melembutkan sebutan hamzah kedua — antara hamzah dengan alif. Berlaku apabila 2 hamzah berturutan dalam satu kalimah.",
    ayat: "وَلَوْ جَعَلْنَٰهُ قُرْءَانًا أَعْجَمِيًّا لَّقَالُوا۟ لَوْلَا فُصِّلَتْ ءَايَٰتُهُۥٓ ۖ ءَا۬عْجَمِيٌّ وَعَرَبِيٌّ",
    fokus: "ءَا۬عْجَمِيٌّ",
    sebutan: "a~a'jamiyy (hamzah kedua dilembutkan)",
    nota:
      "Tanda: bulatan kecil hitam (۬) di atas hamzah kedua. Sebut separuh hamzah, separuh huruf mad.",
  },
  {
    id: "naql",
    nama: "Naql",
    surah: "Al-Hujurat · ayat 11 (satu-satunya tempat)",
    surahNum: 49,
    ayatNum: 11,
    warna: "rose",
    icon: "🔁",
    maksud:
      "Memindahkan baris hamzah qat' (kasrah) kepada huruf Lam sukun sebelumnya. Hamzah digugurkan.",
    ayat: "بِئْسَ ٱلِٱسْمُ ٱلْفُسُوقُ بَعْدَ ٱلْإِيمَٰنِ",
    fokus: "بِئْسَ ٱلِٱسْمُ",
    sebutan: "bi'salismu (bukan 'bi'sal-ismu')",
    nota:
      "Perkataan asal: 'الإسْمُ'. Kasrah hamzah dipindahkan ke Lam → menjadi 'لِ', dan hamzah digugurkan.",
  },
  {
    id: "ibdal",
    nama: "Ibdal",
    surah: "Al-Ahqaf · ayat 4 (satu-satunya tempat)",
    surahNum: 46,
    ayatNum: 4,
    warna: "sky",
    icon: "🔄",
    maksud:
      "Menukarkan hamzah kedua kepada huruf mad. Sama seperti hukum Mad Badal — apabila 2 hamzah bertemu, yang kedua diganti dengan huruf mad mengikut baris yang pertama.",
    ayat: "قُلْ أَرَءَيْتُم مَّا تَدْعُونَ مِن دُونِ ٱللَّهِ أَرُونِى مَاذَا خَلَقُوا۟ مِنَ ٱلْأَرْضِ ... ٱئْتُونِى بِكِتَٰبٍ مِّن قَبْلِ هَٰذَآ",
    fokus: "ٱئْتُونِى",
    sebutan: "ee-toonee (bukan 'i'-toonee')",
    nota:
      "Perkataan asal: 'اِئْتُونِي' (dengan 2 hamzah). Hamzah kedua (sukun) diganti dengan huruf Ya mad — menjadi 'إِيتُونِي'.",
  },
];

export function audioUrl(surahNum: number, ayatNum: number): string {
  const s = String(surahNum).padStart(3, "0");
  const a = String(ayatNum).padStart(3, "0");
  return `https://everyayah.com/data/Husary_128kbps/${s}${a}.mp3`;
}
