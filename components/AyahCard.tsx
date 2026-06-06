"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import type { Ayah } from "@/lib/quran-api";
import { AudioPlayer } from "./AudioPlayer";
import { useApp } from "./Providers";

interface AyahCardProps {
  ayah: Ayah;
  surahNombor: number;
}

export function AyahCard({ ayah, surahNombor }: AyahCardProps) {
  const { isBookmarked, toggleBookmark, hydrated } = useApp();
  const marked = hydrated && isBookmarked(surahNombor, ayah.nombor);

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
      <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-3 dark:border-stone-700 dark:bg-stone-900/50">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
            {ayah.nombor}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">Ayat {ayah.nombor}</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleBookmark(surahNombor, ayah.nombor)}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              marked
                ? "bg-amber-500 text-white hover:bg-amber-600"
                : "bg-white text-stone-500 ring-1 ring-stone-200 hover:bg-amber-50 hover:text-amber-600 dark:bg-stone-800 dark:text-stone-400 dark:ring-stone-600 dark:hover:bg-amber-950"
            }`}
            aria-label={marked ? "Buang dari ditanda" : "Tanda ayat"}
            type="button"
          >
            {marked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </button>
          <div className="text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500">
            Rasm Uthmani
          </div>
        </div>
      </div>

      <div className="px-5 py-7 text-right">
        <div className="quran-text" dir="rtl" lang="ar">
          {ayah.teksUthmani}
        </div>
      </div>

      <div className="border-t border-stone-200 bg-emerald-50/40 px-5 py-3 dark:border-stone-700 dark:bg-emerald-950/20">
        <AudioPlayer src={ayah.audio} label={`Dengar ayat ${ayah.nombor}`} />
      </div>

      <div className="border-t border-stone-200 px-5 py-2 text-[10px] text-stone-400 dark:border-stone-700 dark:text-stone-500">
        Bacaan: Sheikh Mahmoud Khalil Al-Husary · Surah {surahNombor}:{ayah.nombor}
      </div>
    </article>
  );
}
