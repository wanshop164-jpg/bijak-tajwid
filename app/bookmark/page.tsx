"use client";

import Link from "next/link";
import { ChevronLeft, Bookmark, X, BookOpen } from "lucide-react";
import { useApp } from "@/components/Providers";
import { SURAH_LIST } from "@/lib/quran-api";

export default function BookmarkPage() {
  const { progress, hydrated, toggleBookmark } = useApp();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70">
          <ChevronLeft className="h-4 w-4" />
          Halaman utama
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
          Ayat Ditanda
        </h1>
        <p className="text-emerald-700/70 dark:text-emerald-300/70">
          Ayat-ayat kegemaran yang anda tanda untuk rujukan
        </p>
      </div>

      {!hydrated && (
        <div className="rounded-2xl bg-white/50 p-8 text-center ring-1 ring-stone-200 dark:bg-stone-800/50 dark:ring-stone-700">
          <p className="text-sm text-stone-500">Memuat...</p>
        </div>
      )}

      {hydrated && progress.bookmarks.length === 0 && (
        <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <Bookmark className="mx-auto h-10 w-10 text-stone-300 dark:text-stone-600" />
          <h2 className="mt-4 text-lg font-bold text-stone-800 dark:text-stone-100">
            Belum ada ayat ditanda
          </h2>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            Klik ikon{" "}
            <Bookmark className="inline h-3.5 w-3.5" /> pada mana-mana ayat di pembaca al-Quran untuk simpan di sini
          </p>
          <Link
            href="/quran/2"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <BookOpen className="h-4 w-4" />
            Buka Al-Baqarah
          </Link>
        </div>
      )}

      {hydrated && progress.bookmarks.length > 0 && (
        <div className="space-y-3">
          {progress.bookmarks.map((b) => {
            const meta = SURAH_LIST.find((s) => s.nombor === b.surah);
            return (
              <div
                key={`${b.surah}-${b.ayat}`}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700"
              >
                <Link
                  href={`/quran/${b.surah}`}
                  className="flex flex-1 items-center gap-3 hover:opacity-80"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                    <Bookmark className="h-5 w-5 fill-current" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-stone-800 dark:text-stone-100">
                      {meta?.namaLatin ?? `Surah ${b.surah}`} · Ayat {b.ayat}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {meta?.maksud}
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => toggleBookmark(b.surah, b.ayat)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-rose-50 hover:text-rose-600 dark:bg-stone-700 dark:text-stone-400 dark:hover:bg-rose-950"
                  aria-label="Buang dari ditanda"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
