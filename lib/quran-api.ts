// Pengantara API al-Quran
// Primary: api.quran.com (memberi teks Uthmani dgn HTML tajwid)
// Sumber audio: everyayah.com (Sheikh Mahmoud Khalil Al-Husary)

export interface Ayah {
  readonly nombor: number; // nombor ayat dalam surah
  readonly teksUthmani: string; // teks asas
  readonly teksTajwid: string | null; // teks dgn HTML tajweed (boleh null)
  readonly terjemahan: string | null;
  readonly audio: string; // URL audio mp3
}

export interface Surah {
  readonly nombor: number;
  readonly nama: string; // Arabic name
  readonly namaLatin: string; // transliteration
  readonly maksud: string; // English meaning
  readonly jumlahAyat: number;
  readonly tempat: "Makki" | "Madani";
  readonly ayat: ReadonlyArray<Ayah>;
}

// URL audio per ayat dari everyayah.com (Sheikh Husary 128kbps)
export function audioUrlAyah(surah: number, ayah: number): string {
  const s = String(surah).padStart(3, "0");
  const a = String(ayah).padStart(3, "0");
  return `https://everyayah.com/data/Husary_128kbps/${s}${a}.mp3`;
}

// Metadata 114 surah (statik, untuk surah list page)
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
  { nombor: 36, namaLatin: "Ya-Sin", nama: "يس", maksud: "Ya Sin", jumlahAyat: 83, tempat: "Makki" },
  { nombor: 55, namaLatin: "Ar-Rahman", nama: "ٱلرَّحْمَٰن", maksud: "Yang Maha Pemurah", jumlahAyat: 78, tempat: "Madani" },
  { nombor: 67, namaLatin: "Al-Mulk", nama: "ٱلْمُلْك", maksud: "Kerajaan", jumlahAyat: 30, tempat: "Makki" },
  { nombor: 112, namaLatin: "Al-Ikhlas", nama: "ٱلْإِخْلَاص", maksud: "Keikhlasan", jumlahAyat: 4, tempat: "Makki" },
  { nombor: 113, namaLatin: "Al-Falaq", nama: "ٱلْفَلَق", maksud: "Waktu Subuh", jumlahAyat: 5, tempat: "Makki" },
  { nombor: 114, namaLatin: "An-Nas", nama: "ٱلنَّاس", maksud: "Manusia", jumlahAyat: 6, tempat: "Makki" },
];

// Tipe respons mentah dari API
interface QcVerse {
  verse_number: number;
  text_uthmani: string;
  text_uthmani_tajweed?: string;
}

interface QcResponse {
  verses: QcVerse[];
  pagination?: { total_records: number; total_pages: number; current_page: number };
}

interface AcAyahRaw {
  numberInSurah: number;
  text: string;
}

interface AcResponse {
  code: number;
  status: string;
  data: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
    ayahs: AcAyahRaw[];
  };
}

const QC_BASE = "https://api.quran.com/api/v4";
const AC_BASE = "https://api.alquran.cloud/v1";

/**
 * Cuba dapatkan ayat dengan HTML tajwid dari Quran.com.
 * Jika gagal, fallback ke alquran.cloud (tanpa tajwid HTML).
 */
export async function fetchSurah(
  surahNum: number,
  options?: { signal?: AbortSignal }
): Promise<Surah> {
  const meta = SURAH_LIST.find((s) => s.nombor === surahNum);
  const ayat = await fetchAyahs(surahNum, options).catch(async (err) => {
    if (options?.signal?.aborted) throw err;
    // Fallback
    return await fetchAyahsFallback(surahNum, options);
  });

  return {
    nombor: surahNum,
    nama: meta?.nama ?? "",
    namaLatin: meta?.namaLatin ?? `Surah ${surahNum}`,
    maksud: meta?.maksud ?? "",
    jumlahAyat: ayat.length,
    tempat: meta?.tempat ?? "Makki",
    ayat,
  };
}

async function fetchAyahs(
  surahNum: number,
  options?: { signal?: AbortSignal }
): Promise<Ayah[]> {
  // Quran.com API: ambil semua ayat dgn text_uthmani_tajweed
  // Per_page max 50 — paging dgn page_size 50
  const all: QcVerse[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const url = `${QC_BASE}/quran/verses/uthmani_tajweed?chapter_number=${surahNum}&per_page=50&page=${page}`;
    const r = await fetch(url, { signal: options?.signal });
    if (!r.ok) throw new Error(`Quran.com API ${r.status}`);
    const j = (await r.json()) as QcResponse;
    if (Array.isArray(j.verses)) all.push(...j.verses);
    if (j.pagination) {
      totalPages = j.pagination.total_pages;
      page++;
    } else {
      break;
    }
  } while (page <= totalPages);

  // Strict: kalau kosong, throw supaya fallback dipakai
  if (all.length === 0) throw new Error("Quran.com kosong");

  return all.map<Ayah>((v) => ({
    nombor: v.verse_number,
    teksUthmani: v.text_uthmani,
    teksTajwid: v.text_uthmani_tajweed ?? null,
    terjemahan: null,
    audio: audioUrlAyah(surahNum, v.verse_number),
  }));
}

async function fetchAyahsFallback(
  surahNum: number,
  options?: { signal?: AbortSignal }
): Promise<Ayah[]> {
  const url = `${AC_BASE}/surah/${surahNum}/quran-uthmani`;
  const r = await fetch(url, { signal: options?.signal });
  if (!r.ok) throw new Error(`alquran.cloud ${r.status}`);
  const j = (await r.json()) as AcResponse;
  if (j.code !== 200) throw new Error("Respons API tidak sah");

  return j.data.ayahs.map<Ayah>((a) => ({
    nombor: a.numberInSurah,
    teksUthmani: a.text,
    teksTajwid: null, // tiada dari fallback
    terjemahan: null,
    audio: audioUrlAyah(surahNum, a.numberInSurah),
  }));
}
