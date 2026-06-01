import Link from "next/link";
import { Trophy, ChevronRight } from "lucide-react";

export function QuizCTA() {
  return (
    <Link
      href="/kuiz"
      className="group relative block overflow-hidden rounded-2xl bg-stone-900 p-8 text-white shadow-lg transition hover:shadow-xl dark:bg-stone-800 dark:ring-1 dark:ring-stone-700"
    >
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="max-w-md">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-200">
            <Trophy className="h-3.5 w-3.5" />
            Cabaran Interaktif
          </div>
          <h3 className="mb-1 text-2xl font-bold tracking-tight">
            Sedia uji kefahaman anda?
          </h3>
          <p className="text-sm text-stone-300">
            25 soalan dalam 7 kategori — pilih topik, dapat maklum balas serta-merta.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-stone-900 transition group-hover:scale-105">
          Mula Kuiz
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
