// Pengantara API al-Quran — Rasm Uthmani sahaja (tiada warna tajwid)
// Sumber teks: api.alquran.cloud (Mushaf Madinah, Rasm Uthmani)
// Sumber audio: everyayah.com (Sheikh Mahmoud Khalil Al-Husary)

export interface Ayah {
  readonly nombor: number;
  readonly teksUthmani: string;
  readonly audio: string;
}

export interface Surah {
  readonly nombor: number;
  readonly nama: string;
  readonly namaLatin: string;
  readonly maksud: string;
  readonly jumlahAyat: number;
  readonly tempat: "Makki" | "Madani";
  readonly ayat: ReadonlyArray<Ayah>;
}

export function audioUrlAyah(surah: number, ayah: number): string {
  const s = String(surah).padStart(3, "0");
  const a = String(ayah).padStart(3, "0");
  return `https://everyayah.com/data/Husary_128kbps/${s}${a}.mp3`;
}

export const SURAH_LIST: ReadonlyArray<{
  readonly nombor: number;
  readonly namaLatin: string;
  readonly nama: string;
  readonly maksud: string;
  readonly jumlahAyat: number;
  readonly tempat: "Makki" | "Madani";
}> = [
  { nombor: 1, namaLatin: "Al-Fatihah", nama: "ٱلْفَاتِحَة", maksud: "Pembukaan", jumlahAyat: 7, tempat: "Makki" },
  { nombor: 2, namaLatin: "Al-Baqarah", nama: "ٱلْبَقَرَة", maksud: "Sapi Betina", jumlahAyat: 286, tempat: "Madani" },
  { nombor: 3, namaLatin: "Ali 'Imran", nama: "آلِ عِمْرَان", maksud: "Keluarga 'Imran", jumlahAyat: 200, tempat: "Madani" },
  { nombor: 11, namaLatin: "Hud", nama: "هُود", maksud: "Nabi Hud", jumlahAyat: 123, tempat: "Makki" },
  { nombor: 12, namaLatin: "Yusuf", nama: "يُوسُف", maksud: "Nabi Yusuf", jumlahAyat: 111, tempat: "Makki" },
  { nombor: 18, namaLatin: "Al-Kahf", nama: "ٱلْكَهْف", maksud: "Gua", jumlahAyat: 110, tempat: "Makki" },
  { nombor: 36, namaLatin: "Ya-Sin", nama: "يس", maksud: "Ya Sin", jumlahAyat: 83, tempat: "Makki" },
  { nombor: 41, namaLatin: "Fussilat", nama: "فُصِّلَت", maksud: "Yang Dijelaskan", jumlahAyat: 54, tempat: "Makki" },
  { nombor: 49, namaLatin: "Al-Hujurat", nama: "ٱلْحُجُرَات", maksud: "Bilik-bilik", jumlahAyat: 18, tempat: "Madani" },
  { nombor: 55, namaLatin: "Ar-Rahman", nama: "ٱلرَّحْمَٰن", maksud: "Yang Maha Pemurah", jumlahAyat: 78, tempat: "Madani" },
  { nombor: 67, namaLatin: "Al-Mulk", nama: "ٱلْمُلْك", maksud: "Kerajaan", jumlahAyat: 30, tempat: "Makki" },
  { nombor: 75, namaLatin: "Al-Qiyamah", nama: "ٱلْقِيَامَة", maksud: "Hari Kiamat", jumlahAyat: 40, tempat: "Makki" },
  { nombor: 83, namaLatin: "Al-Muthaffifin", nama: "ٱلْمُطَفِّفِين", maksud: "Orang Curang", jumlahAyat: 36, tempat: "Makki" },
  { nombor: 112, namaLatin: "Al-Ikhlas", nama: "ٱلْإِخْلَاص", maksud: "Keikhlasan", jumlahAyat: 4, tempat: "Makki" },
  { nombor: 113, namaLatin: "Al-Falaq", nama: "ٱلْفَلَق", maksud: "Waktu Subuh", jumlahAyat: 5, tempat: "Makki" },
  { nombor: 114, namaLatin: "An-Nas", nama: "ٱلنَّاس", maksud: "Manusia", jumlahAyat: 6, tempat: "Makki" },
];

interface AcAyahRaw {
  numberInSurah: number;
  text: string;
}

interface AcResponse {
  code: number;
  data: {
    number: number;
    name: string;
    englishName: string;
    numberOfAyahs: number;
    revelationType: string;
    ayahs: AcAyahRaw[];
  };
}

const AC_BASE = "https://api.alquran.cloud/v1";

export async function fetchSurah(
  surahNum: number,
  options?: { signal?: AbortSignal }
): Promise<Surah> {
  const meta = SURAH_LIST.find((s) => s.nombor === surahNum);
  const url = `${AC_BASE}/surah/${surahNum}/quran-uthmani`;
  const r = await fetch(url, { signal: options?.signal });
  if (!r.ok) throw new Error(`Gagal memuat surah: HTTP ${r.status}`);
  const j = (await r.json()) as AcResponse;
  if (j.code !== 200) throw new Error("Respons API tidak sah");

  const ayat: Ayah[] = j.data.ayahs.map((a) => ({
    nombor: a.numberInSurah,
    teksUthmani: a.text,
    audio: audioUrlAyah(surahNum, a.numberInSurah),
  }));

  return {
    nombor: surahNum,
    nama: meta?.nama ?? j.data.name,
    namaLatin: meta?.namaLatin ?? j.data.englishName,
    maksud: meta?.maksud ?? "",
    jumlahAyat: ayat.length,
    tempat: meta?.tempat ?? (j.data.revelationType === "Meccan" ? "Makki" : "Madani"),
    ayat,
  };
}
