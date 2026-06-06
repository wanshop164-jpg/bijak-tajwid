import Link from "next/link";
import { Sparkles, GraduationCap, Trophy } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl text-white shadow-xl shadow-emerald-200/50 dark:shadow-emerald-950/50">
      {/* Background imej sekolah SAS */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/sas-school.jpg)" }}
        aria-hidden="true"
      />
      {/* Overlay gradient hijau supaya teks jelas */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/85 via-emerald-800/75 to-teal-800/85" />

      <div className="relative max-w-xl p-8 sm:p-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          Sekolah Sultan Alam Shah · Since 1963
        </div>

        <h1 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Bijak Tajwid <span className="text-emerald-100">SAS</span>
          <br />
          <span className="text-base font-medium text-emerald-100/90 sm:text-lg">
            Cita · Usaha · Jaya
          </span>
        </h1>

        <p className="text-emerald-50/90">
          Aplikasi interaktif belajar tajwid mengikut Riwayat Hafs &apos;an &apos;Asim — 13 modul lengkap, audio sebenar, dan kuiz interaktif.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/makhraj"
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
