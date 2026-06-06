"use client";

import Link from "next/link";
import { ChevronLeft, Check, CheckCircle2, Info } from "lucide-react";
import { WAQAF } from "@/lib/data/waqaf";
import { warnaMap } from "@/lib/colors";
import { Arabic } from "@/components/Arabic";
import { useApp } from "@/components/Providers";

export function WaqafPageClient() {
  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes("waqaf");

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
              Tanda-tanda Waqaf
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">
              Tanda berhenti yang muncul dalam mushaf — kenali maksudnya
            </p>
          </div>
          <button
            onClick={() => tandaSiap("waqaf")}
            disabled={siap}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              siap ? "bg-emerald-600 text-white cursor-default" : "bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-stone-800 dark:text-emerald-300 dark:ring-emerald-700"
            }`}
          >
            {siap ? <><CheckCircle2 className="h-4 w-4" />Siap</> : <><Check className="h-4 w-4" />Tanda siap</>}
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
          <p className="text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
            <strong>Waqaf</strong> bermaksud berhenti pada akhir ayat atau pertengahan ayat. Tanda waqaf
            membantu pembaca memilih tempat yang sesuai untuk mengambil nafas tanpa merosakkan makna ayat.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {WAQAF.map((w, i) => {
          const c = warnaMap[w.warna];
          return (
            <article
              key={i}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:shadow-md dark:bg-stone-800 dark:ring-stone-700"
            >
              <div className={`flex items-center justify-between ${c.bg} px-5 py-3`}>
                <div className={`text-2xl font-bold ${c.text}`} dir="rtl" lang="ar" style={{ fontFamily: "var(--font-amiri), serif" }}>
                  {w.tanda}
                </div>
                <Arabic size="lg" className={c.text}>
                  {w.namaArab}
                </Arabic>
              </div>
              <div className="p-5">
                <div className="mb-1.5 text-sm font-bold tracking-tight text-stone-800 dark:text-stone-100">
                  {w.nama}
                </div>
                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {w.maksud}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200 dark:bg-amber-950/30 dark:ring-amber-800">
        <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90">
          <strong>Petua:</strong> Walaupun tanda waqaf memberi panduan, pembaca tetap perlu berusaha
          memilih tempat berhenti yang sesuai mengikut makna ayat. Jangan berhenti di pertengahan
          ayat sehingga merosakkan maksud.
        </p>
      </div>
    </div>
  );
}
