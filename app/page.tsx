"use client";

import Link from "next/link";
import { BookText, ChevronRight, Sparkles, BookOpen, GraduationCap, Star, Lightbulb } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ModuleCard } from "@/components/ModuleCard";
import { QuizCTA } from "@/components/QuizCTA";
import { WelcomeBanner } from "@/components/WelcomeBanner";
import { DailyChallenge } from "@/components/DailyChallenge";
import { Arabic } from "@/components/Arabic";
import { MODULES, KATEGORI_LABEL } from "@/lib/data/modules";
import { useApp } from "@/components/Providers";

export default function DashboardPage() {
  const { progress, hydrated } = useApp();
  const isCikgu = hydrated && progress.role === "cikgu";

  const asas = MODULES.filter((m) => m.kategori === "asas");
  const hukum = MODULES.filter((m) => m.kategori === "hukum");
  const bacaanKhas = MODULES.filter((m) => m.kategori === "bacaan-khas");

  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <Hero />

      <DailyChallenge />

      {/* GAME CTA — feature paling baharu */}
      <Link
        href="/game"
        className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-rose-600 via-amber-500 to-emerald-600 p-7 text-white shadow-xl shadow-amber-200/50 transition hover:scale-[1.01] hover:shadow-2xl dark:shadow-amber-950/30"
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-300/20 blur-3xl" />
        <div className="absolute -bottom-12 left-1/2 h-32 w-32 rounded-full bg-rose-400/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-lg">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-yellow-900 shadow-md">
              <Sparkles className="h-3 w-3" />
              Baharu!
            </div>
            <h3 className="text-3xl font-bold tracking-tight">Tajwid Rush</h3>
            <p className="mt-1 text-sm text-white/90">
              Game pantas dengan masa 10 saat, 3 nyawa, dan kombo sehingga 5x.
              Uji laju tindak balas tajwid anda!
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur">⏱️ Pantas</span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur">❤️ 3 nyawa</span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur">🔥 Kombo x5</span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur">🏆 Skor Tertinggi</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-6xl">🎮</div>
            <div className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-white">
              Main sekarang
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>

      {/* Cadangan urutan pembelajaran */}
      {hydrated && (
        <section className="rounded-2xl bg-gradient-to-br from-amber-50 to-emerald-50 p-5 ring-1 ring-emerald-200 dark:from-emerald-950/30 dark:to-amber-950/20 dark:ring-emerald-800 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-100">
                {isCikgu ? "Cadangan urutan untuk pelajar baharu" : "Cadangan urutan pembelajaran"}
              </h3>
              <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">
                {isCikgu
                  ? "Urutan ini boleh dijadikan panduan untuk mengajar pelajar baru:"
                  : "Mula dengan asas dahulu, kemudian beralih ke hukum bacaan:"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Makhraj Huruf", "Alif Lam", "Nun Sakinah", "Mim Sakinah", "Mad", "Qalqalah", "Ra & Lam Jalalah", "Bacaan Gharib"].map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200 dark:bg-stone-800 dark:text-emerald-200 dark:ring-emerald-700"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[9px] font-bold text-white">
                      {i + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Al-Quran CTA */}
      <Link
        href="/quran/2"
        className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-emerald-50 to-teal-50 p-8 ring-1 ring-emerald-200 transition hover:-translate-y-0.5 hover:shadow-lg dark:from-emerald-950/40 dark:via-stone-800 dark:to-teal-950/40 dark:ring-emerald-800"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-600/15 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Rasm Uthmani
            </div>
            <div className="mb-2 flex items-center gap-3">
              <BookText className="h-6 w-6 text-emerald-700 dark:text-emerald-300" />
              <h3 className="text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
                Baca Al-Quran (Surah Al-Baqarah)
              </h3>
            </div>
            <p className="text-sm text-stone-700 dark:text-stone-300">
              286 ayat dengan teks Uthmani sahih, audio Sheikh Husary, dan{" "}
              <strong>tanda ayat kegemaran</strong>.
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

      <CategorySection
        title={KATEGORI_LABEL.asas}
        subtitle="Konsep asas yang perlu difahami dahulu"
        icon={<GraduationCap className="h-5 w-5" />}
        modules={asas}
      />

      <CategorySection
        title={KATEGORI_LABEL.hukum}
        subtitle="Hukum bacaan utama"
        icon={<BookOpen className="h-5 w-5" />}
        modules={hukum}
      />

      <CategorySection
        title={KATEGORI_LABEL["bacaan-khas"]}
        subtitle="Bacaan unik Riwayat Hafs 'an 'Asim"
        icon={<Star className="h-5 w-5" />}
        modules={bacaanKhas}
      />

      <QuizCTA />

      <div className="rounded-2xl bg-white/60 px-5 py-4 ring-1 ring-emerald-100 dark:bg-stone-800/60 dark:ring-stone-700">
        <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
          <strong className="text-emerald-800 dark:text-emerald-200">Rujukan:</strong> Kandungan
          modul disusun berasaskan{" "}
          <em>Nota Ringkasan Asas Tajwid Al-Quran Rasm &apos;Uthmani Riwayat Hafs Imam &apos;Asim</em> —
          terbitan <strong>Fatehah Learning Centre</strong>, disusun oleh Ahmad Fitri Bin Mat Rusop,
          disemak oleh Mohd Izwan Bin Ahmad.
        </p>
      </div>
    </div>
  );
}

function CategorySection({
  title, subtitle, icon, modules,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  modules: typeof MODULES;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
          {icon}
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
            {title}
          </h2>
          <p className="text-xs text-emerald-700/70 dark:text-emerald-300/70">{subtitle}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <ModuleCard key={m.id} meta={m} />
        ))}
      </div>
    </section>
  );
}
