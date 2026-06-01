import Link from "next/link";
import { BookText, ChevronRight, Sparkles } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ModuleCard } from "@/components/ModuleCard";
import { QuizCTA } from "@/components/QuizCTA";
import { WelcomeBanner } from "@/components/WelcomeBanner";
import { Arabic } from "@/components/Arabic";
import { MODULES } from "@/lib/data/modules";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <Hero />

      {/* Al-Quran Reader CTA */}
      <Link
        href="/quran/2"
        className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-emerald-50 to-teal-50 p-8 ring-1 ring-emerald-200 transition hover:-translate-y-0.5 hover:shadow-lg dark:from-emerald-950/40 dark:via-stone-800 dark:to-teal-950/40 dark:ring-emerald-800"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-600/15 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Baharu
            </div>
            <div className="mb-2 flex items-center gap-3">
              <BookText className="h-6 w-6 text-emerald-700 dark:text-emerald-300" />
              <h3 className="text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
                Baca Surah Al-Baqarah
              </h3>
            </div>
            <p className="text-sm text-stone-700 dark:text-stone-300">
              286 ayat dengan teks Uthmani, <strong>warna tajwid</strong>, dan
              audio bacaan Sheikh Husary untuk setiap ayat.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              Mula baca
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </div>
          <div className="text-right">
            <Arabic size="3xl" className="text-emerald-800 dark:text-emerald-200">
              ٱلْبَقَرَة
            </Arabic>
            <div className="mt-1 text-xs text-emerald-700/70 dark:text-emerald-300/70">
              Surah ke-2 · 286 ayat
            </div>
          </div>
        </div>
      </Link>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
              Modul Pembelajaran
            </h2>
            <p className="text-sm text-emerald-700/70 dark:text-emerald-300/70">
              7 modul lengkap meliputi semua hukum tajwid asas
            </p>
          </div>
          <Link
            href="/quran"
            className="hidden text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-300 sm:inline"
          >
            Lihat semua surah →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <ModuleCard key={m.id} meta={m} />
          ))}
        </div>
      </section>

      <QuizCTA />
    </div>
  );
}
