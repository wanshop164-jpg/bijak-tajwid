// Soalan untuk Tajwid Rush — berdasarkan Nota Fatehah Learning Centre
// Setiap soalan ada segmen Arab (dgn bahagian yang ditonjolkan), 4 pilihan, dan kategori

export type GameKategori = "nun" | "mim" | "mad" | "qalqalah" | "ra" | "lam" | "hafs";
export type GameTahap = 1 | 2 | 3; // 1=Senang, 2=Sederhana, 3=Sukar

export interface GameSegment {
  readonly teks: string;
  readonly tonjol?: boolean;
}

export interface GameSoalan {
  readonly id: string;
  readonly segmen: ReadonlyArray<GameSegment>;
  readonly pilihan: ReadonlyArray<string>;
  readonly jawapan: number;
  readonly hint: string;
  readonly kategori: GameKategori;
  readonly tahap: GameTahap;
}

export const GAME_SOALAN: ReadonlyArray<GameSoalan> = [
  // ─── NUN SAKINAH & TANWIN (Tahap 1-2) ──────────────────────────
  {
    id: "g-n1",
    segmen: [{ teks: "مَنْ ", tonjol: true }, { teks: "ءَامَنَ" }],
    pilihan: ["Izhar Halqi", "Idgham", "Iqlab", "Ikhfa' Haqiqi"],
    jawapan: 0,
    hint: "ن sukun + ء (hamzah) — huruf halkum",
    kategori: "nun",
    tahap: 1,
  },
  {
    id: "g-n2",
    segmen: [{ teks: "مِنْ ", tonjol: true }, { teks: "عِلْمٍ" }],
    pilihan: ["Ikhfa' Haqiqi", "Izhar Halqi", "Idgham", "Iqlab"],
    jawapan: 1,
    hint: "ن sukun + ع — Izhar Halqi (6 huruf halkum)",
    kategori: "nun",
    tahap: 1,
  },
  {
    id: "g-n3",
    segmen: [{ teks: "مَن ", tonjol: true }, { teks: "يَّقُولُ" }],
    pilihan: ["Izhar Halqi", "Idgham Bi Ghunnah", "Iqlab", "Idgham Bila Ghunnah"],
    jawapan: 1,
    hint: "ن + ي (huruf ينمو) = Idgham dgn dengung",
    kategori: "nun",
    tahap: 1,
  },
  {
    id: "g-n4",
    segmen: [{ teks: "مِن ", tonjol: true }, { teks: "رَّبِّهِمْ" }],
    pilihan: ["Idgham Bi Ghunnah", "Idgham Bila Ghunnah", "Izhar Halqi", "Ikhfa'"],
    jawapan: 1,
    hint: "ن + ر = Idgham TANPA dengung (huruf ل ر)",
    kategori: "nun",
    tahap: 1,
  },
  {
    id: "g-n5",
    segmen: [{ teks: "مِنۢ ", tonjol: true }, { teks: "بَعْدِ" }],
    pilihan: ["Idgham", "Izhar Halqi", "Iqlab", "Ikhfa'"],
    jawapan: 2,
    hint: "ن + ب — bunyi nun tukar jadi mim (dgn dengung)",
    kategori: "nun",
    tahap: 1,
  },
  {
    id: "g-n6",
    segmen: [{ teks: "عَن ", tonjol: true }, { teks: "صَلَاتِهِمْ" }],
    pilihan: ["Idgham", "Ikhfa' Haqiqi", "Izhar Halqi", "Iqlab"],
    jawapan: 1,
    hint: "ن + ص — antara 15 huruf Ikhfa' Haqiqi",
    kategori: "nun",
    tahap: 2,
  },
  {
    id: "g-n7",
    segmen: [{ teks: "أَن ", tonjol: true }, { teks: "تَزَكَّىٰ" }],
    pilihan: ["Izhar Halqi", "Idgham", "Ikhfa' Haqiqi", "Iqlab"],
    jawapan: 2,
    hint: "ن + ت — huruf Ikhfa', dibaca samar dgn dengung",
    kategori: "nun",
    tahap: 2,
  },
  {
    id: "g-n8",
    segmen: [{ teks: "كِتَابٌ ", tonjol: true }, { teks: "مُّبِينٌ" }],
    pilihan: ["Idgham Bila Ghunnah", "Idgham Bi Ghunnah", "Izhar Halqi", "Ikhfa'"],
    jawapan: 1,
    hint: "Tanwin + م — Idgham dgn dengung",
    kategori: "nun",
    tahap: 2,
  },
  {
    id: "g-n9",
    segmen: [{ teks: "غَفُورٌ ", tonjol: true }, { teks: "حَلِيمٌ" }],
    pilihan: ["Ikhfa'", "Idgham", "Izhar Halqi", "Iqlab"],
    jawapan: 2,
    hint: "Tanwin + ح — antara huruf halkum (Izhar)",
    kategori: "nun",
    tahap: 2,
  },
  {
    id: "g-n10",
    segmen: [{ teks: "خُلُقٍ ", tonjol: true }, { teks: "عَظِيمٍ" }],
    pilihan: ["Izhar Halqi", "Iqlab", "Ikhfa'", "Idgham"],
    jawapan: 0,
    hint: "Tanwin + ع — Izhar Halqi",
    kategori: "nun",
    tahap: 2,
  },

  // ─── MIM SAKINAH (Tahap 1-2) ───────────────────────────────────
  {
    id: "g-m1",
    segmen: [{ teks: "تَرْمِيهِم ", tonjol: true }, { teks: "بِحِجَارَةٍ" }],
    pilihan: ["Izhar Syafawi", "Idgham Mimi", "Ikhfa' Syafawi", "Iqlab"],
    jawapan: 2,
    hint: "م sukun + ب — Ikhfa' Syafawi (dengung)",
    kategori: "mim",
    tahap: 1,
  },
  {
    id: "g-m2",
    segmen: [{ teks: "لَهُم ", tonjol: true }, { teks: "مَّا" }],
    pilihan: ["Idgham Mislain", "Ikhfa' Syafawi", "Izhar Syafawi", "Iqlab"],
    jawapan: 0,
    hint: "م sukun + م — Idgham Mislain Soghir (dengung)",
    kategori: "mim",
    tahap: 1,
  },
  {
    id: "g-m3",
    segmen: [{ teks: "لَهُمْ ", tonjol: true }, { teks: "فِيهَا" }],
    pilihan: ["Idgham Mimi", "Ikhfa' Syafawi", "Izhar Syafawi", "Iqlab"],
    jawapan: 2,
    hint: "م + ف — bukan م atau ب, jadi Izhar (jelas)",
    kategori: "mim",
    tahap: 2,
  },
  {
    id: "g-m4",
    segmen: [{ teks: "أَمْ ", tonjol: true }, { teks: "تَسْأَلُهُمْ" }],
    pilihan: ["Ikhfa' Syafawi", "Izhar Syafawi", "Idgham Mimi", "Iqlab"],
    jawapan: 1,
    hint: "م + ت — Izhar Syafawi",
    kategori: "mim",
    tahap: 2,
  },
  {
    id: "g-m5",
    segmen: [{ teks: "عَلَيْهِمْ ", tonjol: true }, { teks: "غَيْرِ" }],
    pilihan: ["Izhar Syafawi", "Ikhfa' Syafawi", "Idgham Mimi", "Iqlab"],
    jawapan: 0,
    hint: "م + غ — Izhar Syafawi (selain م dan ب)",
    kategori: "mim",
    tahap: 2,
  },

  // ─── MAD (Tahap 2-3) ───────────────────────────────────────────
  {
    id: "g-md1",
    segmen: [{ teks: "جَآءَ", tonjol: true }],
    pilihan: ["Mad Asli", "Mad Wajib Muttasil", "Mad Jaiz Munfasil", "Mad Lazim"],
    jawapan: 1,
    hint: "Huruf mad ا + hamzah ء dalam 1 perkataan = Mad Wajib",
    kategori: "mad",
    tahap: 1,
  },
  {
    id: "g-md2",
    segmen: [{ teks: "بِمَآ ", tonjol: true }, { teks: "أُنزِلَ" }],
    pilihan: ["Mad Wajib Muttasil", "Mad Asli", "Mad Jaiz Munfasil", "Mad Lin"],
    jawapan: 2,
    hint: "Mad + hamzah, tapi DUA perkataan = Mad Jaiz",
    kategori: "mad",
    tahap: 2,
  },
  {
    id: "g-md3",
    segmen: [{ teks: "ٱلضَّآلِّينَ", tonjol: true }],
    pilihan: ["Mad Wajib", "Mad Lazim Kalimi Muthaqqal", "Mad Jaiz", "Mad 'Aridh"],
    jawapan: 1,
    hint: "Mad + huruf bersabdu (لّ) = Mad Lazim 6 harakat",
    kategori: "mad",
    tahap: 3,
  },
  {
    id: "g-md4",
    segmen: [{ teks: "قَالَ", tonjol: true }],
    pilihan: ["Mad Wajib", "Mad Lazim", "Mad Asli (Thabi'i)", "Mad Badal"],
    jawapan: 2,
    hint: "Huruf mad biasa, tiada hamzah/sukun = Mad Asli 2 harakat",
    kategori: "mad",
    tahap: 1,
  },
  {
    id: "g-md5",
    segmen: [{ teks: "خَوْفٍ", tonjol: true }],
    pilihan: ["Mad Lin", "Mad Asli", "Mad Badal", "Mad 'Iwadh"],
    jawapan: 0,
    hint: "وْ sukun selepas fathah + huruf akhir waqaf = Mad Lin",
    kategori: "mad",
    tahap: 2,
  },
  {
    id: "g-md6",
    segmen: [{ teks: "حَكِيمًا", tonjol: true }, { teks: " (waqaf)" }],
    pilihan: ["Mad Asli", "Mad Wajib", "Mad 'Iwadh", "Mad Badal"],
    jawapan: 2,
    hint: "Fathatain (ـً) di hujung + waqaf = Mad 'Iwadh 2 harakat",
    kategori: "mad",
    tahap: 2,
  },
  {
    id: "g-md7",
    segmen: [{ teks: "ءَامَنَ", tonjol: true }],
    pilihan: ["Mad Wajib", "Mad Badal", "Mad Lin", "Mad 'Iwadh"],
    jawapan: 1,
    hint: "Hamzah + huruf mad = Mad Badal (asal 2 hamzah)",
    kategori: "mad",
    tahap: 2,
  },
  {
    id: "g-md8",
    segmen: [{ teks: "ٱلْعَالَمِينَ", tonjol: true }, { teks: " (waqaf)" }],
    pilihan: ["Mad Wajib", "Mad 'Aridh Lissukun", "Mad Lazim", "Mad Lin"],
    jawapan: 1,
    hint: "Huruf akhir disukunkan kerana waqaf = 'Aridh (2/4/6)",
    kategori: "mad",
    tahap: 3,
  },

  // ─── QALQALAH (Tahap 1-2) ──────────────────────────────────────
  {
    id: "g-q1",
    segmen: [{ teks: "يَقْطَعُونَ", tonjol: true }],
    pilihan: ["Qalqalah Sughra", "Qalqalah Kubra", "Tiada Qalqalah", "Qalqalah Akbar"],
    jawapan: 0,
    hint: "ق sukun di tengah kalimah = Sughra (pantulan ringan)",
    kategori: "qalqalah",
    tahap: 1,
  },
  {
    id: "g-q2",
    segmen: [{ teks: "ٱلْفَلَقْ", tonjol: true }],
    pilihan: ["Qalqalah Sughra", "Qalqalah Kubra", "Mad Asli", "Tiada Qalqalah"],
    jawapan: 1,
    hint: "ق sukun di hujung (waqaf) = Kubra (pantulan kuat)",
    kategori: "qalqalah",
    tahap: 1,
  },
  {
    id: "g-q3",
    segmen: [{ teks: "أَدْبَارَهَا", tonjol: true }],
    pilihan: ["Qalqalah Kubra", "Tiada Qalqalah", "Qalqalah Sughra", "Ikhfa'"],
    jawapan: 2,
    hint: "د sukun di tengah = Sughra",
    kategori: "qalqalah",
    tahap: 1,
  },
  {
    id: "g-q4",
    segmen: [{ teks: "ٱلصَّمَدْ", tonjol: true }],
    pilihan: ["Qalqalah Sughra", "Mad", "Qalqalah Kubra", "Idgham"],
    jawapan: 2,
    hint: "د sukun di hujung ayat (waqaf) = Kubra",
    kategori: "qalqalah",
    tahap: 2,
  },
  {
    id: "g-q5",
    segmen: [{ teks: "وَتَبَّ", tonjol: true }],
    pilihan: ["Qalqalah Kubra", "Qalqalah Akbar", "Qalqalah Sughra", "Mad"],
    jawapan: 1,
    hint: "ب bersabdu di hujung (waqaf) = Akbar (paling kuat)",
    kategori: "qalqalah",
    tahap: 3,
  },

  // ─── RA (Tahap 2) ──────────────────────────────────────────────
  {
    id: "g-r1",
    segmen: [{ teks: "رَ", tonjol: true }, { teks: "بَّنَا" }],
    pilihan: ["Ra Tarqiq", "Ra Tafkhim", "Jawazul Wajhayn", "Tiada hukum"],
    jawapan: 1,
    hint: "ر berbaris fathah = Tafkhim (tebal)",
    kategori: "ra",
    tahap: 1,
  },
  {
    id: "g-r2",
    segmen: [{ teks: "رِ", tonjol: true }, { teks: "جَالٌ" }],
    pilihan: ["Ra Tafkhim", "Ra Tarqiq", "Jawazul Wajhayn", "Idgham"],
    jawapan: 1,
    hint: "ر berbaris kasrah = Tarqiq (nipis)",
    kategori: "ra",
    tahap: 1,
  },
  {
    id: "g-r3",
    segmen: [{ teks: "فِرْ", tonjol: true }, { teks: "عَوْنَ" }],
    pilihan: ["Ra Tafkhim", "Jawazul Wajhayn", "Ra Tarqiq", "Idgham"],
    jawapan: 2,
    hint: "ر sukun selepas kasrah asli = Tarqiq",
    kategori: "ra",
    tahap: 2,
  },
  {
    id: "g-r4",
    segmen: [{ teks: "فِرْ", tonjol: true }, { teks: "قٍ" }],
    pilihan: ["Ra Tafkhim", "Ra Tarqiq", "Jawazul Wajhayn", "Iqlab"],
    jawapan: 2,
    hint: "ر sukun + kasrah, diikuti isti'la berkasrah = harus dua-dua",
    kategori: "ra",
    tahap: 3,
  },

  // ─── LAM (Tahap 1-2) ───────────────────────────────────────────
  {
    id: "g-l1",
    segmen: [{ teks: "ٱلْ", tonjol: true }, { teks: "قَمَرُ" }],
    pilihan: ["Lam Syamsiah", "Lam Qamariah", "Lam Jalalah", "Tiada hukum"],
    jawapan: 1,
    hint: "ال + ق (huruf qamariah) — Lam dibaca jelas",
    kategori: "lam",
    tahap: 1,
  },
  {
    id: "g-l2",
    segmen: [{ teks: "ٱل", tonjol: true }, { teks: "شَّمْسُ" }],
    pilihan: ["Lam Qamariah", "Lam Syamsiah", "Idgham", "Mad"],
    jawapan: 1,
    hint: "ال + ش (huruf syamsiah) — Lam senyap, ش bersabdu",
    kategori: "lam",
    tahap: 1,
  },
  {
    id: "g-l3",
    segmen: [{ teks: "ٱل", tonjol: true }, { teks: "رَّحْمَٰنُ" }],
    pilihan: ["Lam Syamsiah", "Lam Qamariah", "Idgham Bila Ghunnah", "Iqlab"],
    jawapan: 0,
    hint: "ال + ر (huruf syamsiah) — Lam senyap",
    kategori: "lam",
    tahap: 1,
  },
  {
    id: "g-l4",
    segmen: [{ teks: "ٱلْ", tonjol: true }, { teks: "حَمْدُ" }],
    pilihan: ["Lam Syamsiah", "Lam Qamariah", "Lam Jalalah", "Idgham"],
    jawapan: 1,
    hint: "ال + ح (qamariah) — Lam dibaca jelas",
    kategori: "lam",
    tahap: 2,
  },
  {
    id: "g-l5",
    segmen: [{ teks: "مِنَ ", tonjol: true }, { teks: "ٱللَّهِ" }],
    pilihan: ["Lam Tarqiq", "Lam Taghliz (Tafkhim)", "Lam Syamsiah", "Lam Qamariah"],
    jawapan: 1,
    hint: "Selepas baris atas/depan = Lam Jalalah tebal (Taghliz)",
    kategori: "lam",
    tahap: 2,
  },

  // ─── HAFS BACAAN GHARIB (Tahap 3) ──────────────────────────────
  {
    id: "g-h1",
    segmen: [{ teks: "مَجْر۪ىٰهَا", tonjol: true }],
    pilihan: ["Isymam", "Imalah", "Tashil", "Naql"],
    jawapan: 1,
    hint: "Bunyi alif dimiringkan ke 'e' (Hud:41) — hanya 1 tempat",
    kategori: "hafs",
    tahap: 3,
  },
  {
    id: "g-h2",
    segmen: [{ teks: "ءَا۬عْجَمِيٌّ", tonjol: true }],
    pilihan: ["Naql", "Imalah", "Tashil", "Isymam"],
    jawapan: 2,
    hint: "Hamzah kedua dilembutkan (Fussilat:44)",
    kategori: "hafs",
    tahap: 3,
  },
  {
    id: "g-h3",
    segmen: [{ teks: "لَا تَأْمَ۫نَّا", tonjol: true }],
    pilihan: ["Tashil", "Imalah", "Isymam", "Naql"],
    jawapan: 2,
    hint: "Bibir dibulatkan tanpa bunyi (Yusuf:11)",
    kategori: "hafs",
    tahap: 3,
  },
  {
    id: "g-h4",
    segmen: [{ teks: "بِئْسَ ٱلِٱسْمُ", tonjol: true }],
    pilihan: ["Imalah", "Naql", "Isymam", "Saktah"],
    jawapan: 1,
    hint: "Kasrah hamzah dipindah ke Lam (Al-Hujurat:11)",
    kategori: "hafs",
    tahap: 3,
  },
  {
    id: "g-h5",
    segmen: [{ teks: "عِوَجَا ۜ قَيِّمًا", tonjol: true }],
    pilihan: ["Imalah", "Naql", "Saktah", "Idgham"],
    jawapan: 2,
    hint: "Berhenti seketika tanpa nafas baru (Al-Kahfi:1)",
    kategori: "hafs",
    tahap: 3,
  },
];

// Helper: rawakkan soalan
export function rawakkanSoalan<T>(arr: ReadonlyArray<T>): T[] {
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

// Filter ikut tahap
export function filterIkutTahap(tahap: GameTahap | "all"): ReadonlyArray<GameSoalan> {
  if (tahap === "all") return GAME_SOALAN;
  return GAME_SOALAN.filter((s) => s.tahap <= tahap);
}
