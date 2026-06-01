"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import type { Ayah } from "@/lib/quran-api";
import { AudioPlayer } from "./AudioPlayer";

interface AyahCardProps {
  ayah: Ayah;
  surahNombor: number;
}

export function AyahCard({ ayah, surahNombor }: AyahCardProps) {
  const [showInfo, setShowInfo] = useState(false);
  const adaTajwid = ayah.teksTajwid !== null && ayah.teksTajwid !== "";

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-3 dark:border-stone-700 dark:bg-stone-900/50">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
            {ayah.nombor}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            Ayat {ayah.nombor}
          </div>
        </div>
        <button
          onClick={() => setShowInfo((v) => !v)}
          className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-300 dark:ring-stone-600 dark:hover:bg-stone-700"
          aria-label="Petunjuk warna tajwid"
          type="button"
        >
          <Info className="h-3 w-3" />
          Petunjuk
        </button>
      </div>

      {/* Teks Arab */}
      <div className="px-5 py-7 text-right">
        {adaTajwid ? (
          <div
            className="quran-text quran-tajweed"
            dir="rtl"
            lang="ar"
            // Teks dari API Quran.com yang dipercayai — selamat dirender
            dangerouslySetInnerHTML={{ __html: ayah.teksTajwid as string }}
          />
        ) : (
          <div className="quran-text" dir="rtl" lang="ar">
            {ayah.teksUthmani}
          </div>
        )}
      </div>

      {/* Audio Player */}
      <div className="border-t border-stone-200 bg-emerald-50/40 px-5 py-3 dark:border-stone-700 dark:bg-emerald-950/20">
        <AudioPlayer
          src={ayah.audio}
          label={`Dengar ayat ${ayah.nombor}`}
        />
      </div>

      {/* Petunjuk warna (collapsible) */}
      {showInfo && (
        <div className="border-t border-stone-200 bg-stone-50 px-5 py-4 text-xs dark:border-stone-700 dark:bg-stone-900/50">
          <div className="mb-2 font-semibold text-stone-700 dark:text-stone-200">
            Petunjuk warna tajwid:
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            <LegendItem color="#16a34a" label="Idgham bila ghunnah" />
            <LegendItem color="#059669" label="Idgham ma'al ghunnah" />
            <LegendItem color="#dc2626" label="Mad Wajib/Lazim" />
            <LegendItem color="#ea580c" label="Mad Asli" />
            <LegendItem color="#9333ea" label="Qalqalah" />
            <LegendItem color="#ca8a04" label="Ikhfa'" />
            <LegendItem color="#0284c7" label="Iqlab" />
            <LegendItem color="#7c3aed" label="Lam Syamsiah" />
            <LegendItem color="#64748b" label="Hamzah Wasl" />
          </div>
          {!adaTajwid && (
            <div className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800">
              Warna tajwid tidak tersedia untuk ayat ini — sumber data API guna teks Uthmani biasa sahaja.
            </div>
          )}
        </div>
      )}

      {/* Audio note */}
      <div className="border-t border-stone-200 px-5 py-2 text-[10px] text-stone-400 dark:border-stone-700 dark:text-stone-500">
        Bacaan: Sheikh Mahmoud Khalil Al-Husary · Surah {surahNombor}:{ayah.nombor}
      </div>
    </article>
  );
}

interface LegendItemProps {
  color: string;
  label: string;
}

function LegendItem({ color, label }: LegendItemProps) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-stone-600 dark:text-stone-300">{label}</span>
    </div>
  );
}
