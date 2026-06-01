import type { SoalanKuiz, QuizCategory } from "../types";

export const QUIZ: ReadonlyArray<SoalanKuiz> = [
  // ─── Nun Sakinah & Tanwin ────────────────────────────────────────────
  {
    soalan: "Apakah hukum bacaan bagi Nun mati apabila bertemu huruf ع (Ain)?",
    arab: "مِنْ عِلْمٍ",
    pilihan: ["Idgham", "Ikhfa' Haqiqi", "Izhar Halqi", "Iqlab"],
    jawapan: 2,
    penerangan:
      "Huruf ع adalah satu daripada enam huruf halkum (ء، هـ، ع، ح، غ، خ). Maka hukumnya ialah Izhar Halqi — dibaca jelas tanpa dengung.",
    kategori: "nun",
  },
  {
    soalan: "Apakah hukum bagi kalimah 'مِنۢ بَعْدِ'?",
    arab: "مِنۢ بَعْدِ",
    pilihan: ["Idgham bila ghunnah", "Iqlab", "Izhar Halqi", "Ikhfa' Syafawi"],
    jawapan: 1,
    penerangan:
      "Nun mati bertemu Ba (ب) — wajib menukar bunyi Nun kepada Mim samar berserta ghunnah. Tanda kecil 'ۢ' di atas Nun ialah isyarat Iqlab.",
    kategori: "nun",
  },
  {
    soalan: "Apakah hukum 'مَنْ يَّقُولُ' dalam ilmu tajwid?",
    arab: "مَنْ يَّقُولُ",
    pilihan: [
      "Idgham Ma'al Ghunnah",
      "Idgham Bila Ghunnah",
      "Izhar Mutlak",
      "Ikhfa' Haqiqi",
    ],
    jawapan: 0,
    penerangan:
      "Nun mati bertemu Ya' (ي) yang merupakan huruf 'يَنْمُو'. Maka berlaku Idgham Ma'al Ghunnah — diserapkan dengan dengung 2 harakat.",
    kategori: "nun",
  },
  {
    soalan: "Berapa banyak huruf Ikhfa' Haqiqi semuanya?",
    arab: "—",
    pilihan: ["6 huruf", "15 huruf", "10 huruf", "26 huruf"],
    jawapan: 1,
    penerangan:
      "Huruf Ikhfa' Haqiqi ada 15: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك. Selebihnya tergolong dalam hukum lain.",
    kategori: "nun",
  },
  {
    soalan: "Manakah contoh Idgham Bila Ghunnah?",
    arab: "—",
    pilihan: ["مَنْ يَّعْمَلْ", "مِنْ رَّبِّهِمْ", "مَنْ ءَامَنَ", "مِنۢ بَعْدِ"],
    jawapan: 1,
    penerangan:
      "مِنْ رَّبِّهِمْ — Nun mati bertemu Ra (ر), salah satu dari dua huruf Idgham Bila Ghunnah (ل ر). Dibaca terus tanpa dengung.",
    kategori: "nun",
  },

  // ─── Mim Sakinah ─────────────────────────────────────────────────────
  {
    soalan: "Apakah hukum Mim mati apabila bertemu huruf Ba (ب)?",
    arab: "تَرْمِيهِم بِحِجَارَةٍ",
    pilihan: ["Izhar Syafawi", "Idgham Mimi", "Ikhfa' Syafawi", "Iqlab"],
    jawapan: 2,
    penerangan:
      "Pertemuan Mim mati dengan Ba menghasilkan Ikhfa' Syafawi — disamarkan bunyi Mim dengan dengung 2 harakat.",
    kategori: "mim",
  },
  {
    soalan: "Apakah hukum 'لَهُم مَّا'?",
    arab: "لَهُم مَّا",
    pilihan: ["Izhar Syafawi", "Idgham Mimi", "Ikhfa' Syafawi", "Idgham Mutajanisain"],
    jawapan: 1,
    penerangan:
      "Mim mati bertemu Mim berbaris — Idgham Mimi (Mutamathilain). Diserapkan dengan dengung penuh 2 harakat.",
    kategori: "mim",
  },
  {
    soalan: "Mim mati bertemu Fa (ف) — apakah hukumnya?",
    arab: "لَهُمْ فِيهَا",
    pilihan: ["Ikhfa' Syafawi", "Izhar Syafawi", "Idgham Mimi", "Iqlab"],
    jawapan: 1,
    penerangan:
      "Mim mati bertemu Fa atau Waw memerlukan perhatian khas — dibaca Izhar Syafawi (jelas) walaupun makhrajnya berdekatan.",
    kategori: "mim",
  },

  // ─── Mad ──────────────────────────────────────────────────────────────
  {
    soalan:
      "Berapakah kadar harakat bagi Mad Wajib Muttasil dalam Riwayat Hafs (Tariq Shatibiyyah)?",
    arab: "جَآءَ",
    pilihan: ["2 harakat", "4 atau 5 harakat", "6 harakat", "1 harakat"],
    jawapan: 1,
    penerangan:
      "Mad Wajib Muttasil dipanjangkan 4 atau 5 harakat. Kadar masyhur dalam Tariq Shatibiyyah ialah 4 harakat (tawassut).",
    kategori: "mad",
  },
  {
    soalan: "Apakah kadar Mad Lazim?",
    arab: "ٱلضَّآلِّينَ",
    pilihan: ["2 harakat", "4 harakat", "6 harakat — wajib", "Bebas pilih"],
    jawapan: 2,
    penerangan:
      "Mad Lazim wajib dipanjangkan 6 harakat — tiada pilihan lain. Berlaku apabila mad bertemu huruf bersukun asli.",
    kategori: "mad",
  },
  {
    soalan: "Apakah jenis Mad bagi 'بِمَآ أُنزِلَ'?",
    arab: "بِمَآ أُنزِلَ",
    pilihan: [
      "Mad Wajib Muttasil",
      "Mad Jaiz Munfasil",
      "Mad Asli",
      "Mad Lazim",
    ],
    jawapan: 1,
    penerangan:
      "Huruf mad di hujung kalimah (بِمَآ) bertemu hamzah di kalimah seterusnya (أُنزِلَ) — Mad Jaiz Munfasil. Kadar 4-5 harakat (mengikut kadar Mad Wajib anda).",
    kategori: "mad",
  },
  {
    soalan: "Berapa kadar Mad Asli?",
    arab: "قَالَ",
    pilihan: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"],
    jawapan: 1,
    penerangan:
      "Mad Asli (Tabi'i) hanya 2 harakat sahaja — asas bagi semua mad lain.",
    kategori: "mad",
  },

  // ─── Hafs Khas ────────────────────────────────────────────────────────
  {
    soalan: "Di manakah satu-satunya tempat bacaan Imalah dalam Riwayat Hafs?",
    arab: "مَجْر۪ىٰهَا",
    pilihan: [
      "Surah Yusuf:11",
      "Surah Hud:41",
      "Surah Fussilat:44",
      "Surah Al-Hujurat:11",
    ],
    jawapan: 1,
    penerangan:
      "Imalah berlaku hanya pada kalimah 'مَجْر۪ىٰهَا' dalam Surah Hud ayat 41 — dibaca 'majreehaa' dengan bunyi miring ke 'e'.",
    kategori: "hafs",
  },
  {
    soalan: "Manakah bacaan yang menggambarkan Isymam (Surah Yusuf:11)?",
    arab: "لَا تَأْمَ۫نَّا",
    pilihan: [
      "Memanjangkan Mim 6 harakat",
      "Mencakup bibir tanpa bunyi semasa sebut نَّا",
      "Menukar Nun kepada Mim",
      "Memendekkan bacaan",
    ],
    jawapan: 1,
    penerangan:
      "Isymam ialah isyarat visual — bibir dibulatkan seperti hendak menyebut huruf berbaris depan, tetapi tiada bunyi vokal dikeluarkan.",
    kategori: "hafs",
  },
  {
    soalan: "Tashil dalam Surah Fussilat:44 berlaku pada kalimah mana?",
    arab: "ءَا۬عْجَمِيٌّ",
    pilihan: ["ءَايَٰتُهُۥٓ", "ءَا۬عْجَمِيٌّ", "وَعَرَبِيٌّ", "فُصِّلَتْ"],
    jawapan: 1,
    penerangan:
      "Tashil berlaku pada hamzah kedua dalam 'ءَا۬عْجَمِيٌّ' — disebut antara hamzah dan alif (dilembutkan).",
    kategori: "hafs",
  },
  {
    soalan: "Apa yang berlaku dalam Naql (Surah Al-Hujurat:11)?",
    arab: "بِئْسَ ٱلِٱسْمُ",
    pilihan: [
      "Hamzah ditambah",
      "Baris hamzah dipindah ke Lam, hamzah gugur",
      "Mim ditukar Nun",
      "Alif dipanjangkan",
    ],
    jawapan: 1,
    penerangan:
      "Naql: kasrah hamzah qat' dalam 'ٱلْإِسْمُ' dipindahkan kepada Lam sukun sebelumnya, lalu hamzah digugurkan — menjadi 'bi'salismu'.",
    kategori: "hafs",
  },

  // ─── Qalqalah ─────────────────────────────────────────────────────────
  {
    soalan: "Apakah lima huruf Qalqalah?",
    arab: "قُطْبُ جَدٍّ",
    pilihan: ["ق ط ب ج د", "ت ث ج د ذ", "ء ه ع ح غ", "ي ر م ل و"],
    jawapan: 0,
    penerangan:
      "Lima huruf Qalqalah adalah ق ط ب ج د — boleh diingat dengan kalimah 'قُطْبُ جَدٍّ' (qutbu jaddin).",
    kategori: "qalqalah",
  },
  {
    soalan: "Apakah jenis Qalqalah bagi 'يَقْطَعُونَ'?",
    arab: "يَقْطَعُونَ",
    pilihan: ["Qalqalah Sughra", "Qalqalah Kubra", "Qalqalah Akbar", "Tiada qalqalah"],
    jawapan: 0,
    penerangan:
      "Huruf ق bersukun di tengah kalimah — Qalqalah Sughra (pantulan ringan). Kubra hanya di hujung ayat ketika waqaf.",
    kategori: "qalqalah",
  },
  {
    soalan: "Bila berlaku Qalqalah Kubra?",
    arab: "ٱلْفَلَقْ",
    pilihan: [
      "Di tengah kalimah",
      "Di hujung kalimah ketika waqaf",
      "Selepas mad lazim",
      "Sebelum tanwin",
    ],
    jawapan: 1,
    penerangan:
      "Qalqalah Kubra berlaku apabila huruf qalqalah berada di hujung kalimah dan diwaqafkan — pantulan lebih kuat.",
    kategori: "qalqalah",
  },

  // ─── Ra ───────────────────────────────────────────────────────────────
  {
    soalan: "Apakah hukum Ra dalam 'رَبَّنَا'?",
    arab: "رَبَّنَا",
    pilihan: ["Ra Tarqiq", "Ra Tafkhim", "Ra Jawazul Wajhayn", "Tiada hukum"],
    jawapan: 1,
    penerangan:
      "Ra berbaris atas (fathah) — wajib dibaca tafkhim (tebal). Lidah diangkat ke lelangit atas.",
    kategori: "ra",
  },
  {
    soalan: "Bila Ra dibaca Tarqiq (nipis)?",
    arab: "رِجَالٌ",
    pilihan: [
      "Ra berbaris atas",
      "Ra berbaris depan",
      "Ra berbaris bawah",
      "Ra sukun selepas dhammah",
    ],
    jawapan: 2,
    penerangan:
      "Ra berbaris bawah (kasrah) wajib tarqiq — dibaca nipis. Juga apabila Ra sukun didahului baris bawah asli.",
    kategori: "ra",
  },

  // ─── Lam ──────────────────────────────────────────────────────────────
  {
    soalan: "Apakah hukum Lam dalam 'ٱلْقَمَرُ'?",
    arab: "ٱلْقَمَرُ",
    pilihan: ["Lam Syamsiah", "Lam Qamariah", "Lam Jalalah", "Tiada hukum"],
    jawapan: 1,
    penerangan:
      "ق adalah huruf qamariah — Lam dibaca jelas (لْ). 14 huruf qamariah: ابغ حجك وخف عقيمه.",
    kategori: "lam",
  },
  {
    soalan: "Bila Lam tidak dibaca (senyap)?",
    arab: "ٱلشَّمْسُ",
    pilihan: [
      "Apabila bertemu huruf qamariah",
      "Apabila bertemu huruf syamsiah",
      "Apabila berada di hujung kalimah",
      "Apabila sebelum hamzah",
    ],
    jawapan: 1,
    penerangan:
      "Lam Syamsiah — Lam tidak dibaca, huruf selepasnya disabdukan. Contoh: ٱلشَّمْسُ dibaca 'asy-syamsu', bukan 'al-syamsu'.",
    kategori: "lam",
  },
  {
    soalan: "Manakah contoh Lam Syamsiah?",
    arab: "—",
    pilihan: ["ٱلْكِتَابُ", "ٱلْحَمْدُ", "ٱلرَّحْمَٰنُ", "ٱلْقَمَرُ"],
    jawapan: 2,
    penerangan:
      "ٱلرَّحْمَٰنُ — Ra adalah huruf syamsiah, jadi Lam senyap dan Ra disabdukan. Dibaca 'ar-rahmaan'.",
    kategori: "lam",
  },
];

export function filterQuiz(kategori: QuizCategory): ReadonlyArray<SoalanKuiz> {
  if (kategori === "all") return QUIZ;
  return QUIZ.filter((q) => q.kategori === kategori);
}

export function shuffleQuiz<T>(arr: ReadonlyArray<T>): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i];
    const b = copy[j];
    if (a !== undefined && b !== undefined) {
      copy[i] = b;
      copy[j] = a;
    }
  }
  return copy;
}
