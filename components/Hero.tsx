import Link from "next/link";
import { Sparkles, GraduationCap, Trophy } from "lucide-react";
import { CornerMotif } from "./CornerMotif";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 p-8 text-white shadow-xl shadow-emerald-200/50 sm:p-12 dark:shadow-emerald-950/50">
      <CornerMotif className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 text-white/20" />
      <CornerMotif className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 text-white/10" />

      <div className="relative max-w-xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          Riwayat Hafs &apos;an &apos;Asim
        </div>

        <h1 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Belajar Tajwid dengan Mudah,
          <br />
          <span className="text-emerald-100">Faham dengan Jelas.</span>
        </h1>

        <p className="text-emerald-50/90">
          Aplikasi interaktif untuk pelajar baharu memahami kaedah bacaan al-Quran
          mengikut Tariq Shatibiyyah. 7 modul, audio sebenar, dan 25 soalan kuiz.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/nun-sakinah"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 shadow-sm transition hover:scale-[1.02] hover:bg-emerald-50"
          >
            <GraduationCap className="h-4 w-4" />
            Mula Belajar
          </Link>
          <Link
            href="/kuiz"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-900/30 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-emerald-900/50"
          >
            <Trophy className="h-4 w-4" />
            Cuba Kuiz
          </Link>
        </div>
      </div>
    </section>
  );
}
