"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ChevronRight,
  Compass,
  Sparkles,
  BookOpen,
  Star,
  CheckCircle2,
  Zap,
  Type,
  Circle,
  Mic,
  Combine,
  MapPin,
  StopCircle,
  ArrowRightLeft,
  Bookmark,
} from "lucide-react";
import type { ModuleMeta, Warna } from "@/lib/types";
import { useApp } from "./Providers";

interface ModuleCardProps {
  meta: ModuleMeta;
}

const iconMap: Record<ModuleMeta["id"], ReactNode> = {
  makhraj: <Mic className="h-6 w-6" />,
  "alif-lam": <Circle className="h-6 w-6" />,
  "hamzah-wasal": <Bookmark className="h-6 w-6" />,
  waqaf: <StopCircle className="h-6 w-6" />,
  nun: <Compass className="h-6 w-6" />,
  mim: <Sparkles className="h-6 w-6" />,
  "jenis-idgham": <Combine className="h-6 w-6" />,
  mad: <BookOpen className="h-6 w-6" />,
  qalqalah: <Zap className="h-6 w-6" />,
  ra: <Type className="h-6 w-6" />,
  "lam-jalalah": <MapPin className="h-6 w-6" />,
  iltiqa: <ArrowRightLeft className="h-6 w-6" />,
  hafs: <Star className="h-6 w-6" />,
};

interface Tint {
  readonly gradient: string;
  readonly ring: string;
  readonly accent: string;
  readonly dot: string;
}

const tints: Record<Warna, Tint> = {
  emerald: { gradient: "from-emerald-500/15 to-emerald-700/5 dark:from-emerald-500/20 dark:to-emerald-900/10", ring: "ring-emerald-200 dark:ring-emerald-800", accent: "text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
  teal: { gradient: "from-teal-500/15 to-teal-700/5 dark:from-teal-500/20 dark:to-teal-900/10", ring: "ring-teal-200 dark:ring-teal-800", accent: "text-teal-700 dark:text-teal-300", dot: "bg-teal-500" },
  rose: { gradient: "from-rose-500/15 to-rose-700/5 dark:from-rose-500/20 dark:to-rose-900/10", ring: "ring-rose-200 dark:ring-rose-800", accent: "text-rose-700 dark:text-rose-300", dot: "bg-rose-500" },
  amber: { gradient: "from-amber-500/15 to-amber-700/5 dark:from-amber-500/20 dark:to-amber-900/10", ring: "ring-amber-200 dark:ring-amber-800", accent: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
  violet: { gradient: "from-violet-500/15 to-violet-700/5 dark:from-violet-500/20 dark:to-violet-900/10", ring: "ring-violet-200 dark:ring-violet-800", accent: "text-violet-700 dark:text-violet-300", dot: "bg-violet-500" },
  sky: { gradient: "from-sky-500/15 to-sky-700/5 dark:from-sky-500/20 dark:to-sky-900/10", ring: "ring-sky-200 dark:ring-sky-800", accent: "text-sky-700 dark:text-sky-300", dot: "bg-sky-500" },
};

export function ModuleCard({ meta }: ModuleCardProps) {
  const t = tints[meta.warna];
  const { progress, hydrated } = useApp();
  const siap = hydrated && progress.modulSiap.includes(meta.id);

  return (
    <Link
      href={meta.path}
      className={`group relative overflow-hidden rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ${t.ring} transition hover:-translate-y-1 hover:shadow-lg dark:bg-stone-800`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${t.gradient} opacity-60`} />

      {siap && (
        <div className="absolute right-3 top-3 z-10">
          <div className="flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
            <CheckCircle2 className="h-3 w-3" />
            Siap
          </div>
        </div>
      )}

      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white ${t.accent} ring-1 ${t.ring} dark:bg-stone-900`}>
            {iconMap[meta.id]}
          </div>
          {!siap && (
            <span className={`inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-xs font-medium ${t.accent} ring-1 ${t.ring} dark:bg-stone-900/80`}>
              <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
              {meta.count}
            </span>
          )}
        </div>

        <h3 className="mb-1 text-lg font-bold tracking-tight text-stone-800 dark:text-stone-100">
          {meta.title}
        </h3>
        <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">{meta.desc}</p>

        <div className={`inline-flex items-center gap-1 text-sm font-medium ${t.accent}`}>
          {siap ? "Ulang kaji" : "Buka modul"}
          <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
