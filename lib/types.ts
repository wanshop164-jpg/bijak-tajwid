export type Warna = "emerald" | "amber" | "rose" | "teal" | "violet" | "sky";

export type ModuleId =
  | "makhraj" | "alif-lam" | "nun" | "mim" | "jenis-idgham"
  | "mad" | "ra" | "lam-jalalah" | "qalqalah" | "waqaf"
  | "hamzah-wasal" | "iltiqa" | "hafs";

export type QuizCategory = "all" | "nun" | "mim" | "mad" | "hafs" | "qalqalah" | "ra" | "lam";

export type UserRole = "cikgu" | "pelajar" | null;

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
  readonly kategori: "asas" | "hukum" | "bacaan-khas";
}

export interface KuizResult {
  readonly tarikh: string;
  readonly markah: number;
  readonly jumlah: number;
  readonly kategori: QuizCategory;
}

export interface Streak {
  readonly hari: number;
  readonly tarikhTerakhir: string; // ISO date YYYY-MM-DD
}

export interface BookmarkAyat {
  readonly surah: number;
  readonly ayat: number;
  readonly tarikh: string; // ISO timestamp
}

export interface UserProgress {
  readonly nama: string | null;
  readonly role: UserRole;
  readonly modulSiap: ReadonlyArray<ModuleId>;
  readonly kuizSejarah: ReadonlyArray<KuizResult>;
  readonly mod: "terang" | "gelap";
  readonly streak: Streak;
  readonly bookmarks: ReadonlyArray<BookmarkAyat>;
}

export interface MakhrajKategori {
  readonly id: string;
  readonly nama: string;
  readonly namaLatin: string;
  readonly maksud: string;
  readonly huruf: string;
  readonly bilHuruf: number;
  readonly sub: ReadonlyArray<MakhrajSub>;
  readonly warna: Warna;
  readonly icon: string;
}

export interface MakhrajSub {
  readonly tempat: string;
  readonly huruf: string;
}

export interface TandaWaqaf {
  readonly tanda: string;
  readonly namaArab: string;
  readonly nama: string;
  readonly maksud: string;
  readonly warna: Warna;
}
