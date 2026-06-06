"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Loader2, AlertCircle } from "lucide-react";
import { fetchSurah, type Surah } from "@/lib/quran-api";
import { Arabic } from "./Arabic";
import { AyahCard } from "./AyahCard";

interface SurahViewerProps {
  surahNombor: number;
}

const AYAT_PER_PAGE = 10;

type Status =
  | { kind: "memuat" }
  | { kind: "ralat"; mesej: string }
  | { kind: "siap"; surah: Surah };

export function SurahViewer({ surahNombor }: SurahViewerProps) {
  const [status, setStatus] = useState<Status>({ kind: "memuat" });
  const [page, setPage] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus({ kind: "memuat" });
    setPage(0);
    fetchSurah(surahNombor, { signal: ctrl.signal })
      .then((surah) => {
        if (!ctrl.signal.aborted) setStatus({ kind: "siap", surah });
      })
      .catch((err: unknown) => {
        if (ctrl.signal.aborted) return;
        const mesej = err instanceof Error ? err.message : "Ralat tidak diketahui";
        setStatus({ kind: "ralat", mesej });
      });
    return () => ctrl.abort();
  }, [surahNombor]);

  if (status.kind === "memuat") {
    return (
      <div className="space-y-6">
        <BackLink />
        <div className="flex flex-col items-center justify-center rounded-3xl bg-white px-6 py-20 text-center ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <Loader2 className="h-10 w-10 animate-spin text-emerald-600" />
          <p className="mt-4 text-sm font-medium text-stone-600 dark:text-stone-300">
            Memuat ayat-ayat al-Quran...
          </p>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Sumber teks: Mushaf Madinah (Rasm Uthmani)
          </p>
        </div>
      </div>
    );
  }

  if (status.kind === "ralat") {
    return (
      <div className="space-y-6">
        <BackLink />
        <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-rose-200 dark:bg-stone-800 dark:ring-rose-900">
          <AlertCircle className="mx-auto h-10 w-10 text-rose-600" />
          <h2 className="mt-4 text-xl font-bold text-stone-800 dark:text-stone-100">
            Tidak dapat memuat ayat
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
            {status.mesej}
          </p>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Periksa sambungan internet anda, atau cuba semula sebentar lagi.
          </p>
          <button
            onClick={() => location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Cuba Semula
          </button>
        </div>
      </div>
    );
  }

  const { surah } = status;
  const totalPages = Math.ceil(surah.ayat.length / AYAT_PER_PAGE);
  const start = page * AYAT_PER_PAGE;
  const end = Math.min(start + AYAT_PER_PAGE, surah.ayat.length);
  const ayatPage = surah.ayat.slice(start, end);

  return (
    <div className="space-y-6">
      <BackLink />

      {/* Surah header */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-700 p-8 text-center text-white shadow-lg dark:shadow-emerald-950/50">
        <div className="text-sm uppercase tracking-widest text-emerald-100/80">
          Surah {surah.nombor}
        </div>
        <div className="my-2">
          <Arabic size="3xl" className="text-white">
            {surah.nama}
          </Arabic>
        </div>
        <div className="text-xl font-bold tracking-tight">{surah.namaLatin}</div>
        <div className="mt-1 text-sm text-emerald-100/90">
          {surah.maksud} · {surah.jumlahAyat} ayat · {surah.tempat}
        </div>
      </div>

      {/* Pagination top */}
      <PageNav
        page={page}
        totalPages={totalPages}
        ayatPaparan={{ start: start + 1, end }}
        jumlahAyat={surah.jumlahAyat}
        onChange={setPage}
      />

      {/* Bismillah (except for At-Taubah=9) */}
      {surah.nombor !== 9 && surah.nombor !== 1 && page === 0 && (
        <div className="rounded-2xl bg-white px-6 py-5 text-center ring-1 ring-emerald-100 dark:bg-stone-800 dark:ring-stone-700">
          <Arabic size="2xl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</Arabic>
          <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Dengan nama Allah Yang Maha Pemurah lagi Maha Mengasihani
          </div>
        </div>
      )}

      {/* Ayat list */}
      <div className="space-y-4">
        {ayatPage.map((a) => (
          <AyahCard key={a.nombor} ayah={a} surahNombor={surah.nombor} />
        ))}
      </div>

      {/* Pagination bottom */}
      <PageNav
        page={page}
        totalPages={totalPages}
        ayatPaparan={{ start: start + 1, end }}
        jumlahAyat={surah.jumlahAyat}
        onChange={(p) => {
          setPage(p);
          // Scroll ke atas
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/quran"
      className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70 dark:hover:text-emerald-200"
    >
      <ChevronLeft className="h-4 w-4" />
      Senarai surah
    </Link>
  );
}

interface PageNavProps {
  page: number;
  totalPages: number;
  ayatPaparan: { start: number; end: number };
  jumlahAyat: number;
  onChange: (page: number) => void;
}

function PageNav({ page, totalPages, ayatPaparan, jumlahAyat, onChange }: PageNavProps) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
      <div className="text-xs text-stone-600 dark:text-stone-300">
        Ayat <span className="font-semibold text-stone-800 dark:text-stone-100">
          {ayatPaparan.start}–{ayatPaparan.end}
        </span>{" "}
        daripada {jumlahAyat}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(0, page - 1))}
          disabled={page === 0}
          className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 enabled:hover:bg-stone-200 dark:bg-stone-700 dark:text-stone-200 enabled:dark:hover:bg-stone-600"
        >
          <ChevronLeft className="h-3 w-3" />
          Sebelum
        </button>
        <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
          {page + 1}/{totalPages}
        </span>
        <button
          onClick={() => onChange(Math.min(totalPages - 1, page + 1))}
          disabled={page >= totalPages - 1}
          className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 enabled:hover:bg-stone-200 dark:bg-stone-700 dark:text-stone-200 enabled:dark:hover:bg-stone-600"
        >
          Seterusnya
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
