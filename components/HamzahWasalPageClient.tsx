"use client";

import Link from "next/link";
import { ChevronLeft, Check, CheckCircle2, AlertTriangle } from "lucide-react";
import { Arabic } from "@/components/Arabic";
import { useApp } from "@/components/Providers";

export function HamzahWasalPageClient() {
  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes("hamzah-wasal");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70">
          <ChevronLeft className="h-4 w-4" />
          Halaman utama
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
              Cara Bacaan Hamzah Wasal
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">
              Hamzah ٱ — hanya dibariskan ketika memulakan bacaan
            </p>
          </div>
          <button
            onClick={() => tandaSiap("hamzah-wasal")}
            disabled={siap}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              siap ? "bg-emerald-600 text-white cursor-default" : "bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-stone-800 dark:text-emerald-300 dark:ring-emerald-700"
            }`}
          >
            {siap ? <><CheckCircle2 className="h-4 w-4" />Siap</> : <><Check className="h-4 w-4" />Tanda siap</>}
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
        <p className="text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
          Hamzah Wasal ialah hamzah pada awal kalimah yang ditulis dengan alif &amp; simbol seperti
          kepala huruf Shod (ٱ). Ia <strong>dibariskan ketika memulakan</strong> bacaan, tetapi
          <strong> digugurkan</strong> bila bacaan disambung dari perkataan sebelumnya.
        </p>
      </div>

      {/* PADA KATA NAMA */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
          A. Pada Kata Nama (Isim)
        </h2>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <div className="border-b border-stone-200 bg-amber-50 px-5 py-3 dark:border-stone-700 dark:bg-amber-950/30">
            <div className="text-sm font-bold text-amber-800 dark:text-amber-200">
              1. Alif Lam Ma&apos;rifah (ٱلْـ) → baca dengan Fathah
            </div>
          </div>
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱلْقَمَرُ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">al-Qamar</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱلشَّمْسُ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">asy-Syams</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱلضُّحَى</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">aD-Duhaa</span>
            </div>
          </div>
        </article>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <div className="border-b border-stone-200 bg-amber-50 px-5 py-3 dark:border-stone-700 dark:bg-amber-950/30">
            <div className="text-sm font-bold text-amber-800 dark:text-amber-200">
              2. Isim Nakirah (tanpa Alif Lam) → baca dengan Kasrah
            </div>
          </div>
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱبْنُ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">ibnu</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱسْمُ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">ismu</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱمْرَأَتِي</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">imra-atee</span>
            </div>
          </div>
        </article>
      </section>

      {/* PADA KATA PERBUATAN */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
          B. Pada Kata Perbuatan (Fi&apos;il) — lihat baris huruf KETIGA
        </h2>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <div className="border-b border-stone-200 bg-teal-50 px-5 py-3 dark:border-stone-700 dark:bg-teal-950/30">
            <div className="text-sm font-bold text-teal-800 dark:text-teal-200">
              Huruf ketiga berbaris Fathah / Kasrah → Hamzah Wasal baca Kasrah
            </div>
          </div>
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱهْدِنَا</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">ihdinaa (د berbaris kasrah)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱقْرَأْ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">iqra&apos; (ر berbaris fathah)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱرْجِعِي</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">irji&apos;ee (ج berbaris kasrah)</span>
            </div>
          </div>
        </article>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <div className="border-b border-stone-200 bg-teal-50 px-5 py-3 dark:border-stone-700 dark:bg-teal-950/30">
            <div className="text-sm font-bold text-teal-800 dark:text-teal-200">
              Huruf ketiga berbaris Dhammah → Hamzah Wasal baca Dhammah
            </div>
          </div>
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱنظُرُوا۟</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">unZuroo (ظ berbaris dhammah)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱقْتُلُوا۟</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">uqtuloo (ت berbaris dhammah)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900/50">
              <Arabic size="2xl">ٱرْكُضْ</Arabic>
              <span className="text-sm italic text-stone-600 dark:text-stone-400">urkuD (ك berbaris dhammah)</span>
            </div>
          </div>
        </article>
      </section>

      {/* PENGECUALIAN */}
      <article className="overflow-hidden rounded-2xl bg-rose-50 ring-1 ring-rose-200 dark:bg-rose-950/30 dark:ring-rose-800">
        <div className="flex items-center gap-2 border-b border-rose-200 px-5 py-3 dark:border-rose-800">
          <AlertTriangle className="h-4 w-4 text-rose-700 dark:text-rose-300" />
          <div className="text-sm font-bold text-rose-800 dark:text-rose-200">
            Pengecualian: 6 perkataan
          </div>
        </div>
        <div className="p-5">
          <p className="mb-3 text-xs text-rose-900/90 dark:text-rose-100/90">
            6 perkataan ini huruf ketiganya dhammah, tetapi hamzah wasalnya dibaca dengan{" "}
            <strong>Kasrah</strong>:
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {["ٱمْشُوا", "ٱمْضُوا۟", "ٱقْضُوا۟", "ٱغْدُوا۟", "ٱبْنُوا۟", "ٱئْتُونِي"].map((p, i) => (
              <div key={i} className="rounded-lg bg-white px-3 py-2 text-center ring-1 ring-rose-200 dark:bg-stone-800 dark:ring-rose-700">
                <Arabic size="xl" className="text-rose-800 dark:text-rose-200">
                  {p}
                </Arabic>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
