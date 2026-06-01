"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  CheckCircle2,
  Check,
} from "lucide-react";
import type { HukumTajwid, ModuleId } from "@/lib/types";
import { warnaMap } from "@/lib/colors";
import { Arabic } from "./Arabic";
import { useApp } from "./Providers";

interface LearningSectionProps {
  tajuk: string;
  sari: string;
  data: ReadonlyArray<HukumTajwid>;
  moduleId: ModuleId;
}

export function LearningSection({ tajuk, sari, data, moduleId }: LearningSectionProps) {
  const firstId = data[0]?.id ?? "";
  const [activeId, setActiveId] = useState<string>(firstId);
  const active = data.find((d) => d.id === activeId) ?? data[0];

  const { progress, hydrated, tandaSiap } = useApp();
  const siap = hydrated && progress.modulSiap.includes(moduleId);

  if (!active) return null;
  const c = warnaMap[active.warna];

  return (
    <div className="space-y-6">
      {/* Page title */}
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
              {tajuk}
            </h1>
            <p className="text-emerald-700/70 dark:text-emerald-300/70">{sari}</p>
          </div>
          <button
            onClick={() => tandaSiap(moduleId)}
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

      {/* Tab pills */}
      <div className="flex flex-wrap gap-2">
        {data.map((d) => {
          const isActive = d.id === activeId;
          const dc = warnaMap[d.warna];
          return (
            <button
              key={d.id}
              onClick={() => setActiveId(d.id)}
              className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${
                isActive
                  ? "bg-stone-900 text-white ring-stone-900 dark:bg-emerald-100 dark:text-stone-900 dark:ring-emerald-100"
                  : "bg-white text-stone-700 ring-stone-200 hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-200 dark:ring-stone-700 dark:hover:bg-stone-700"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${dc.dot}`} />
              {d.nama}
            </button>
          );
        })}
      </div>

      {/* Card */}
      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className={`flex items-center gap-3 ${c.bg} px-6 py-4`}>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold ${c.text} ring-1 ${c.ring} dark:bg-stone-900`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
            Hukum
          </span>
          <h2 className={`text-xl font-bold tracking-tight ${c.text}`}>{active.nama}</h2>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {/* Huruf */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Huruf
            </div>
            <div
              className={`inline-block rounded-xl ${c.bg} px-4 py-3 ${c.text} ring-1 ${c.ring}`}
            >
              <Arabic size="lg">{active.huruf}</Arabic>
            </div>
          </div>

          {/* Maksud */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Maksud
            </div>
            <p className="leading-relaxed text-stone-700 dark:text-stone-200">{active.maksud}</p>
          </div>

          {/* Contoh */}
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Contoh Bacaan
            </div>
            <div className="space-y-3">
              {active.contoh.map((ct, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-3 dark:border-stone-700 dark:bg-stone-800/50">
                    <span className={`text-xs font-medium ${c.text}`}>{ct.titik}</span>
                    <span className="text-xs text-stone-500 dark:text-stone-400">Contoh {i + 1}</span>
                  </div>
                  <div className="flex flex-col items-end gap-2 px-5 py-5">
                    <Arabic size="2xl" className={c.text}>
                      {ct.arab}
                    </Arabic>
                    <span className="text-sm italic text-stone-500 dark:text-stone-400">{ct.rumi}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nota Hafs */}
          <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
            <div className="mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-emerald-700 dark:text-emerald-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200">
                Nota Hafs &apos;an &apos;Asim
              </span>
            </div>
            <p className="text-sm leading-relaxed text-emerald-900/80 dark:text-emerald-100/80">
              {active.nota}
            </p>
          </div>
        </div>
      </article>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        <ChunkNav data={data} activeId={activeId} setActiveId={setActiveId} dir="prev" />
        <ChunkNav data={data} activeId={activeId} setActiveId={setActiveId} dir="next" />
      </div>
    </div>
  );
}

interface ChunkNavProps {
  data: ReadonlyArray<HukumTajwid>;
  activeId: string;
  setActiveId: (id: string) => void;
  dir: "prev" | "next";
}

function ChunkNav({ data, activeId, setActiveId, dir }: ChunkNavProps) {
  const i = data.findIndex((d) => d.id === activeId);
  const target = dir === "prev" ? data[i - 1] : data[i + 1];
  if (!target) return <div />;

  return (
    <button
      onClick={() => setActiveId(target.id)}
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 ring-1 ring-stone-200 transition hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-200 dark:ring-stone-700 dark:hover:bg-stone-700"
    >
      {dir === "prev" && <ChevronLeft className="h-4 w-4" />}
      {target.nama}
      {dir === "next" && <ChevronRight className="h-4 w-4" />}
    </button>
  );
}
