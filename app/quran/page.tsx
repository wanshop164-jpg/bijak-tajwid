import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { SURAH_LIST } from "@/lib/quran-api";
import { Arabic } from "@/components/Arabic";

export const metadata: Metadata = {
  title: "Bacaan Al-Quran · Bijak Tajwid",
  description:
    "Baca al-Quran dengan teks Uthmani, warna tajwid, dan audio bacaan Sheikh Husary.",
};

export default function QuranIndexPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70 dark:hover:text-emerald-200"
        >
          <ChevronLeft className="h-4 w-4" />
          Halaman utama
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
          Bacaan Al-Quran
        </h1>
        <p className="text-emerald-700/70 dark:text-emerald-300/70">
          Teks Uthmani dengan warna tajwid &amp; audio bacaan Sheikh Husary
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-50 px-5 py-4 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
          <p className="text-xs leading-relaxed text-emerald-900/80 dark:text-emerald-100/90">
            Pilih surah untuk mula membaca. Setiap ayat ada audio sendiri dan teks
            berwarna mengikut hukum tajwid (sumber: Quran.com Foundation API).
            Untuk bacaan al-Quran yang sahih, sentiasa rujuk guru bertauliah.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SURAH_LIST.map((s) => (
          <Link
            key={s.nombor}
            href={`/quran/${s.nombor}`}
            className="group flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-stone-800 dark:ring-stone-700"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                {s.nombor}
              </div>
              <div>
                <div className="font-semibold text-stone-800 dark:text-stone-100">
                  {s.namaLatin}
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">
                  {s.maksud} · {s.jumlahAyat} ayat
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Arabic size="lg" className="text-emerald-700 dark:text-emerald-300">
                {s.nama}
              </Arabic>
              <ChevronRight className="h-4 w-4 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-stone-500 dark:text-stone-600 dark:group-hover:text-stone-400" />
            </div>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl bg-stone-50 p-4 text-center text-xs text-stone-500 dark:bg-stone-800/50 dark:text-stone-400">
        Hanya 9 surah ditunjukkan di sini sebagai contoh. Anda boleh akses
        mana-mana surah (1–114) terus melalui URL <code className="rounded bg-stone-200 px-1.5 py-0.5 text-[10px] dark:bg-stone-700">/quran/[nombor]</code>.
      </div>
    </div>
  );
}
