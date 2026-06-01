"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Lightbulb, Check, CheckCircle2 } from "lucide-react";
import { HAFS_SPECIFIC, audioUrl } from "@/lib/data/hafs-specific";
import { warnaMap } from "@/lib/colors";
import { Arabic } from "./Arabic";
import { AudioPlayer } from "./AudioPlayer";
import { useApp } from "./Providers";

export function HafsSection() {
  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes("hafs");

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
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
              Keistimewaan Hafs &apos;an &apos;Asim
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">
              Empat tempat unik dalam al-Quran yang hanya wujud dalam Riwayat Hafs
            </p>
          </div>
          <button
            onClick={() => tandaSiap("hafs")}
            disabled={siap}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              siap
                ? "bg-emerald-600 text-white cursor-default"
                : "bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-stone-800 dark:text-emerald-300 dark:ring-emerald-700 dark:hover:bg-stone-700"
            }`}
          >
            {siap ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Modul ini sudah siap
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                Tanda siap
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {HAFS_SPECIFIC.map((h) => {
          const c = warnaMap[h.warna];
          return (
            <article
              key={h.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 transition hover:shadow-md dark:bg-stone-800 dark:ring-stone-700"
            >
              <div className={`flex items-center justify-between ${c.bg} px-6 py-4`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    {h.icon}
                  </span>
                  <div>
                    <h3 className={`text-lg font-bold ${c.text}`}>{h.nama}</h3>
                    <div className="text-xs text-stone-600 dark:text-stone-300">{h.surah}</div>
                  </div>
                </div>
                <span
                  className={`hidden items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-medium ${c.text} ring-1 ${c.ring} sm:inline-flex dark:bg-stone-900`}
                >
                  Unik
                </span>
              </div>

              <div className="space-y-4 p-6">
                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                  {h.maksud}
                </p>

                <div className="rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Ayat
                  </div>
                  <div className="text-right">
                    <Arabic size="xl">{h.ayat}</Arabic>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-stone-200 pt-3 dark:border-stone-700">
                    <span className="text-xs text-stone-500 dark:text-stone-400">Tumpuan</span>
                    <Arabic size="lg" className={c.text}>
                      {h.fokus}
                    </Arabic>
                  </div>
                  <div className="mt-1 text-right text-xs italic text-stone-500 dark:text-stone-400">
                    {h.sebutan}
                  </div>
                </div>

                {/* Audio Player */}
                <div className="rounded-2xl bg-emerald-50/60 p-3 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
                  <AudioPlayer
                    src={audioUrl(h.surahNum, h.ayatNum)}
                    label={`Dengar ${h.surah}`}
                  />
                </div>

                <div className="flex gap-2.5 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <p className="text-xs leading-relaxed text-emerald-900/80 dark:text-emerald-100/80">
                    {h.nota}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
