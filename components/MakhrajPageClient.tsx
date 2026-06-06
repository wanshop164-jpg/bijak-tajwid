"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Check, CheckCircle2 } from "lucide-react";
import { MAKHRAJ } from "@/lib/data/makhraj";
import { warnaMap } from "@/lib/colors";
import { Arabic } from "@/components/Arabic";
import { useApp } from "@/components/Providers";

export function MakhrajPageClient() {
  const [activeId, setActiveId] = useState<string>(MAKHRAJ[0]?.id ?? "");
  const active = MAKHRAJ.find((m) => m.id === activeId) ?? MAKHRAJ[0];
  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes("makhraj");

  if (!active) return null;
  const c = warnaMap[active.warna];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70"
        >
          <ChevronLeft className="h-4 w-4" />
          Halaman utama
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
              Makhraj Huruf
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">
              5 tempat keluar huruf hijaiyyah · 17 makhraj khusus
            </p>
          </div>
          <button
            onClick={() => tandaSiap("makhraj")}
            disabled={siap}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              siap
                ? "bg-emerald-600 text-white cursor-default"
                : "bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-stone-800 dark:text-emerald-300 dark:ring-emerald-700 dark:hover:bg-stone-700"
            }`}
          >
            {siap ? <><CheckCircle2 className="h-4 w-4" />Siap</> : <><Check className="h-4 w-4" />Tanda siap</>}
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {MAKHRAJ.map((m) => {
          const isActive = m.id === activeId;
          const mc = warnaMap[m.warna];
          return (
            <button
              key={m.id}
              onClick={() => setActiveId(m.id)}
              className={`flex flex-col items-center gap-1 rounded-xl px-3 py-3 ring-1 transition ${
                isActive
                  ? "bg-stone-900 text-white ring-stone-900 dark:bg-emerald-100 dark:text-stone-900 dark:ring-emerald-100"
                  : "bg-white text-stone-700 ring-stone-200 hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-200 dark:ring-stone-700"
              }`}
            >
              <span className="text-2xl">{m.icon}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">
                {m.namaLatin}
              </span>
              <span className={`text-[10px] ${isActive ? "opacity-80" : mc.text}`}>
                {m.bilHuruf} huruf
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail card */}
      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className={`${c.bg} px-6 py-5`}>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{active.icon}</span>
            <div>
              <Arabic size="2xl" className={c.text}>
                {active.nama}
              </Arabic>
              <div className={`text-xs font-medium ${c.text} opacity-80`}>
                {active.namaLatin}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Maksud
            </div>
            <p className="leading-relaxed text-stone-700 dark:text-stone-200">
              {active.maksud}
            </p>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Huruf-huruf ({active.bilHuruf} huruf)
            </div>
            <div className={`rounded-xl ${c.bg} px-5 py-4 text-center ring-1 ${c.ring}`}>
              <Arabic size="3xl" className={c.text}>
                {active.huruf}
              </Arabic>
            </div>
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Tempat Keluar Khusus
            </div>
            <div className="space-y-2.5">
              {active.sub.map((s, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl bg-stone-50 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700"
                >
                  <div className="flex flex-col gap-1.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-sm text-stone-700 dark:text-stone-200">
                      <span className={`mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${c.bg} ${c.text}`}>
                        {String.fromCharCode(97 + i)}
                      </span>
                      {s.tempat}
                    </span>
                    <Arabic size="lg" className={`${c.text} sm:text-right`}>
                      {s.huruf}
                    </Arabic>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
