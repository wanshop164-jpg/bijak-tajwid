// Sistem Lencana Pencapaian — Bijak Tajwid SAS
// Lencana dibuka berdasarkan aktiviti dalam app

export type LencanaKategori = "pembelajaran" | "kuiz" | "game" | "quran" | "konsistensi";

export interface Lencana {
  readonly id: string;
  readonly nama: string;
  readonly desc: string;
  readonly icon: string; // emoji
  readonly kategori: LencanaKategori;
  readonly warna: "emerald" | "amber" | "rose" | "teal" | "violet" | "sky" | "yellow";
  readonly syarat: {
    readonly jenis:
      | "modul_siap"
      | "semua_modul"
      | "kuiz_skor"
      | "game_skor"
      | "game_kombo"
      | "streak"
      | "bookmark"
      | "game_tahap";
    readonly nilai: number;
  };
}

export const SEMUA_LENCANA: ReadonlyArray<Lencana> = [
  // ─── PEMBELAJARAN ────────────────────────────────────────
  {
    id: "first-step",
    nama: "Langkah Pertama",
    desc: "Lengkapkan modul pertama anda",
    icon: "🌱",
    kategori: "pembelajaran",
    warna: "emerald",
    syarat: { jenis: "modul_siap", nilai: 1 },
  },
  {
    id: "learner",
    nama: "Pelajar Tekun",
    desc: "Lengkapkan 5 modul pembelajaran",
    icon: "📚",
    kategori: "pembelajaran",
    warna: "teal",
    syarat: { jenis: "modul_siap", nilai: 5 },
  },
  {
    id: "scholar",
    nama: "Cendekiawan Tajwid",
    desc: "Lengkapkan SEMUA 13 modul",
    icon: "🎓",
    kategori: "pembelajaran",
    warna: "violet",
    syarat: { jenis: "semua_modul", nilai: 13 },
  },

  // ─── KUIZ ───────────────────────────────────────────────
  {
    id: "quiz-rookie",
    nama: "Pemula Kuiz",
    desc: "Dapat 50% dalam mana-mana kuiz",
    icon: "✏️",
    kategori: "kuiz",
    warna: "sky",
    syarat: { jenis: "kuiz_skor", nilai: 50 },
  },
  {
    id: "quiz-pro",
    nama: "Pakar Kuiz",
    desc: "Dapat 80% atau lebih dalam kuiz",
    icon: "📝",
    kategori: "kuiz",
    warna: "amber",
    syarat: { jenis: "kuiz_skor", nilai: 80 },
  },
  {
    id: "quiz-master",
    nama: "Juara Kuiz",
    desc: "Dapat markah penuh 100%",
    icon: "💯",
    kategori: "kuiz",
    warna: "rose",
    syarat: { jenis: "kuiz_skor", nilai: 100 },
  },

  // ─── GAME ───────────────────────────────────────────────
  {
    id: "game-100",
    nama: "Pemain Permulaan",
    desc: "Dapat 100 mata dalam Tajwid Rush",
    icon: "🎮",
    kategori: "game",
    warna: "emerald",
    syarat: { jenis: "game_skor", nilai: 100 },
  },
  {
    id: "game-500",
    nama: "Pemain Hebat",
    desc: "Dapat 500 mata dalam game",
    icon: "🏆",
    kategori: "game",
    warna: "amber",
    syarat: { jenis: "game_skor", nilai: 500 },
  },
  {
    id: "game-1000",
    nama: "Legenda Tajwid",
    desc: "Dapat 1000 mata dalam game",
    icon: "👑",
    kategori: "game",
    warna: "yellow",
    syarat: { jenis: "game_skor", nilai: 1000 },
  },
  {
    id: "combo-master",
    nama: "Master Kombo",
    desc: "Capai kombo 10 berturut-turut",
    icon: "🔥",
    kategori: "game",
    warna: "rose",
    syarat: { jenis: "game_kombo", nilai: 10 },
  },
  {
    id: "hard-mode",
    nama: "Penakluk Tahap Sukar",
    desc: "Tamatkan game tahap Sukar",
    icon: "⚔️",
    kategori: "game",
    warna: "violet",
    syarat: { jenis: "game_tahap", nilai: 3 },
  },

  // ─── QURAN ──────────────────────────────────────────────
  {
    id: "first-bookmark",
    nama: "Penanda Pertama",
    desc: "Tanda ayat al-Quran pertama anda",
    icon: "🔖",
    kategori: "quran",
    warna: "amber",
    syarat: { jenis: "bookmark", nilai: 1 },
  },
  {
    id: "collector",
    nama: "Pengumpul Ayat",
    desc: "Tanda 10 ayat kegemaran",
    icon: "📑",
    kategori: "quran",
    warna: "teal",
    syarat: { jenis: "bookmark", nilai: 10 },
  },

  // ─── KONSISTENSI ────────────────────────────────────────
  {
    id: "streak-3",
    nama: "Konsisten 3 Hari",
    desc: "Buka app 3 hari berturut-turut",
    icon: "📅",
    kategori: "konsistensi",
    warna: "emerald",
    syarat: { jenis: "streak", nilai: 3 },
  },
  {
    id: "streak-7",
    nama: "Seminggu Tekun",
    desc: "Buka app 7 hari berturut-turut",
    icon: "⭐",
    kategori: "konsistensi",
    warna: "amber",
    syarat: { jenis: "streak", nilai: 7 },
  },
  {
    id: "streak-30",
    nama: "Sebulan Cemerlang",
    desc: "Buka app 30 hari berturut-turut",
    icon: "🌟",
    kategori: "konsistensi",
    warna: "yellow",
    syarat: { jenis: "streak", nilai: 30 },
  },
];

export const KATEGORI_LENCANA: Readonly<Record<LencanaKategori, string>> = {
  pembelajaran: "Pembelajaran",
  kuiz: "Kuiz",
  game: "Game",
  quran: "Al-Quran",
  konsistensi: "Konsistensi",
};
