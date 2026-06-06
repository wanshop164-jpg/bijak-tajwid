"use client";

import Link from "next/link";
import { ChevronLeft, Check, CheckCircle2, ArrowRight } from "lucide-react";
import { Arabic } from "@/components/Arabic";
import { useApp } from "@/components/Providers";

export function IltiqaPageClient() {
  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes("iltiqa");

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
              Iltiqa&apos; Sakinain
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">
              Nun Al-Wiqayah — pertemuan dua huruf sukun
            </p>
          </div>
          <button
            onClick={() => tandaSiap("iltiqa")}
            disabled={siap}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              siap ? "bg-emerald-600 text-white cursor-default" : "bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-stone-800 dark:text-emerald-300 dark:ring-emerald-700"
            }`}
          >
            {siap ? <><CheckCircle2 className="h-4 w-4" />Siap</> : <><Check className="h-4 w-4" />Tanda siap</>}
          </button>
        </div>
      </div>

      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="bg-teal-50 px-6 py-5 dark:bg-teal-950/40">
          <h2 className="text-xl font-bold text-teal-800 dark:text-teal-200">
            Apakah Iltiqa&apos; Sakinain?
          </h2>
        </div>
        <div className="space-y-4 p-6">
          <p className="leading-relaxed text-stone-700 dark:text-stone-200">
            <strong>Iltiqa&apos; Sakinain</strong> bermaksud pertemuan dua huruf yang bertanda sukun.{" "}
            <strong>Nun Al-Wiqayah</strong> pula bermaksud huruf Nun pengganti — Nun yang ditambah
            untuk mengelakkan kesukaran sebutan.
          </p>
          <p className="leading-relaxed text-stone-700 dark:text-stone-200">
            Ia berlaku apabila <strong>tanwin</strong> (baris dua) bertemu dengan{" "}
            <strong>hamzah wasal</strong> ketika sambung bacaan. Tanwin sebenarnya adalah Nun sukun
            yang tersembunyi — bila bertemu hamzah wasal (yang juga sukun), kita perlu pengganti.
          </p>
        </div>
      </article>

      {/* Cara baca */}
      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="bg-emerald-50 px-6 py-5 dark:bg-emerald-950/40">
          <h2 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
            Cara Bacaan
          </h2>
        </div>
        <div className="space-y-5 p-6">
          <ol className="space-y-3 text-stone-700 dark:text-stone-200">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">1</span>
              <span>Tanwin (baris dua) ditukar kepada <strong>satu baris sahaja</strong></span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">2</span>
              <span>Diganti dengan huruf <strong>Nun berbaris kasrah</strong> (نِ)</span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">3</span>
              <span>Sambung ke huruf seterusnya dengan lancar</span>
            </li>
          </ol>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700">
            <div className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Formula
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-center">
              <div className="rounded-lg bg-amber-100 px-3 py-2 dark:bg-amber-950/50">
                <div className="text-[10px] font-semibold text-amber-800 dark:text-amber-200">TANWIN</div>
                <Arabic size="2xl" className="text-amber-900 dark:text-amber-100">ـً ـٍ ـٌ</Arabic>
              </div>
              <span className="text-stone-400">+</span>
              <div className="rounded-lg bg-teal-100 px-3 py-2 dark:bg-teal-950/50">
                <div className="text-[10px] font-semibold text-teal-800 dark:text-teal-200">HAMZAH WASAL</div>
                <Arabic size="2xl" className="text-teal-900 dark:text-teal-100">ٱ</Arabic>
              </div>
              <ArrowRight className="h-5 w-5 text-stone-400" />
              <div className="rounded-lg bg-emerald-100 px-3 py-2 dark:bg-emerald-950/50">
                <div className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-200">BARIS + نِ + HURUF</div>
                <Arabic size="2xl" className="text-emerald-900 dark:text-emerald-100">ـَ ـِ ـُ + نِ</Arabic>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Contoh */}
      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="bg-violet-50 px-6 py-5 dark:bg-violet-950/40">
          <h2 className="text-xl font-bold text-violet-800 dark:text-violet-200">
            Contoh Bacaan
          </h2>
        </div>
        <div className="space-y-3 p-6">
          {[
            { tulisan: "خَيْرًا ٱلْوَصِيَّةَ", bacaan: "khairaniL-waSiyyah", note: "خَيْرًا → خَيْرَنِ + ٱلوصية" },
            { tulisan: "كَرَمَادٍ ٱشْتَدَّتْ", bacaan: "karamaadini-shtaddat", note: "كَرَمَادٍ → كَرَمَادِنِ + ٱشتدت" },
            { tulisan: "عُزَيْرٌ ٱبْنُ ٱللهِ", bacaan: "'uzayruni-bnullaah", note: "عُزَيْرٌ → عُزَيْرُنِ + ٱبن" },
          ].map((c, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700">
              <div className="border-b border-stone-200 bg-white px-5 py-3 text-right dark:border-stone-700 dark:bg-stone-800/50">
                <Arabic size="2xl">{c.tulisan}</Arabic>
              </div>
              <div className="space-y-1 px-5 py-3">
                <div className="text-sm italic text-violet-700 dark:text-violet-300">
                  Dibaca: {c.bacaan}
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">{c.note}</div>
              </div>
            </div>
          ))}
        </div>
      </article>

      <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
        <p className="text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
          <strong>Ingat:</strong> Tanwin (ـً ـٍ ـٌ) ialah jelmaan kepada Nun sukun. Contoh: خَيْرًا
          sebenarnya خَيْرَنْ. Apabila bertemu hamzah wasal, Nun ini dimunculkan semula sebagai نِ.
        </p>
      </div>
    </div>
  );
}
