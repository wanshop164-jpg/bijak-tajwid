// Tipe data untuk seluruh aplikasi Bijak Tajwid

export type Warna = "emerald" | "amber" | "rose" | "teal" | "violet" | "sky";

export type ModuleId = "nun" | "mim" | "mad" | "hafs" | "qalqalah" | "ra" | "lam";

export type QuizCategory =
  | "all"
  | "nun"
  | "mim"
  | "mad"
  | "hafs"
  | "qalqalah"
  | "ra"
  | "lam";

export interface Contoh {
  readonly arab: string;
  readonly rumi: string;
  readonly titik: string;
}

export interface HukumTajwid {
  readonly id: string;
  readonly nama: string;
  readonly huruf: string;
  readonly warna: Warna;
  readonly maksud: string;
  readonly contoh: ReadonlyArray<Contoh>;
  readonly nota: string;
}

export interface HafsKhas {
  readonly id: string;
  readonly nama: string;
  readonly surah: string;
  readonly surahNum: number;
  readonly ayatNum: number;
  readonly warna: Warna;
  readonly icon: string;
  readonly maksud: string;
  readonly ayat: string;
  readonly fokus: string;
  readonly sebutan: string;
  readonly nota: string;
}

export interface SoalanKuiz {
  readonly soalan: string;
  readonly arab: string;
  readonly pilihan: ReadonlyArray<string>;
  readonly jawapan: number;
  readonly penerangan: string;
  readonly kategori: Exclude<QuizCategory, "all">;
}

export interface ModuleMeta {
  readonly id: ModuleId;
  readonly path: string;
  readonly title: string;
  readonly desc: string;
  readonly count: string;
  readonly warna: Warna;
}

// localStorage progress shape
export interface UserProgress {
  readonly nama: string | null;
  readonly modulSiap: ReadonlyArray<ModuleId>;
  readonly kuizSejarah: ReadonlyArray<KuizResult>;
  readonly mod: "terang" | "gelap";
}

export interface KuizResult {
  readonly tarikh: string; // ISO date
  readonly markah: number;
  readonly jumlah: number;
  readonly kategori: QuizCategory;
}
