"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Award, Lock } from "lucide-react";
import { SEMUA_LENCANA, KATEGORI_LENCANA, type LencanaKategori } from "@/lib/data/achievements";
import { loadLencana, type LencanaTerbuka } from "@/lib/achievements-storage";

const WARNA_MAP: Record<string, string> = {
  emerald: "from-emerald-500 to-teal-600",
  amber: "from-amber-500 to-orange-600",
  rose: "from-rose-500 to-pink-600",
  teal: "from-teal-500 to-emerald-600",
  violet: "from-violet-500 to-purple-600",
  sky: "from-sky-500 to-blue-600",
  yellow: "from-yellow-400 to-amber-500",
};

export default function LencanaPage() {
  const [terbuka, setTerbuka] = useState<ReadonlyArray<LencanaTerbuka>>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTerbuka(loadLencana());
    setHydrated(true);
  }, []);

  const idTerbuka = new Set(terbuka.map((l) => l.id));
  const bilangan = idTerbuka.size;
  const jumlah = SEMUA_LENCANA.length;
  const peratus = Math.round((bilangan / jumlah) * 100);

  const kategoriList: LencanaKategori[] = ["pembelajaran", "kuiz", "game", "quran", "konsistensi"];

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70">
        <ChevronLeft className="h-4 w-4" />
        Halaman utama
      </Link>

      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-xl sm:p-8">
        <div className="flex items-center gap-3">
          <Award className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Koleksi Lencana</h1>
            <div className="text-xs text-white/80">
              {hydrated ? `${bilangan} dari ${jumlah} dibuka (${peratus}%)` : "Memuat..."}
            </div>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-1000"
            style={{ width: `${peratus}%` }}
          />
        </div>
      </div>

      {kategoriList.map((kat) => {
        const lencanaKat = SEMUA_LENCANA.filter((l) => l.kategori === kat);
        return (
          <section key={kat}>
            <h2 className="mb-3 text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
              {KATEGORI_LENCANA[kat]}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lencanaKat.map((l) => {
                const isOpen = idTerbuka.has(l.id);
                return (
                  <div
                    key={l.id}
                    className={`relative overflow-hidden rounded-2xl p-4 ring-1 transition ${
                      isOpen
                        ? "bg-white shadow-sm ring-stone-200 dark:bg-stone-800 dark:ring-stone-700"
                        : "bg-stone-100 ring-stone-200 opacity-60 dark:bg-stone-900 dark:ring-stone-800"
                    }`}
                  >
                    {isOpen && (
                      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${WARNA_MAP[l.warna]}`} />
                    )}
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${
                          isOpen ? `bg-gradient-to-br ${WARNA_MAP[l.warna]}` : "bg-stone-200 dark:bg-stone-700"
                        }`}
                      >
                        {isOpen ? l.icon : <Lock className="h-5 w-5 text-stone-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-bold ${isOpen ? "text-stone-800 dark:text-stone-100" : "text-stone-500 dark:text-stone-400"}`}>
                          {l.nama}
                        </div>
                        <div className={`mt-0.5 text-xs ${isOpen ? "text-stone-600 dark:text-stone-300" : "text-stone-400 dark:text-stone-500"}`}>
                          {l.desc}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
