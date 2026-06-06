"use client";

import { useEffect, useState } from "react";
import {
  Zap,
  Flame,
  Trophy,
  Target,
  ChevronRight,
  Sparkles,
  Award,
  TrendingUp,
} from "lucide-react";
import type { GameTahap } from "@/lib/data/game-questions";
import { loadGameStats, type GameStats } from "@/lib/game-storage";

interface GameMenuProps {
  onMula: (tahap: GameTahap) => void;
}

const TAHAP_INFO: ReadonlyArray<{
  tahap: GameTahap;
  nama: string;
  desc: string;
  warna: string;
  textColor: string;
  icon: React.ReactNode;
}> = [
  {
    tahap: 1,
    nama: "Senang",
    desc: "Hukum asas: Nun Sakinah, Mim Sakinah",
    warna: "bg-emerald-500 hover:bg-emerald-600",
    textColor: "text-emerald-50",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    tahap: 2,
    nama: "Sederhana",
    desc: "Tambah Mad, Qalqalah, Ra & Lam",
    warna: "bg-amber-500 hover:bg-amber-600",
    textColor: "text-amber-50",
    icon: <Target className="h-5 w-5" />,
  },
  {
    tahap: 3,
    nama: "Sukar",
    desc: "Semua hukum + Bacaan Gharib Hafs",
    warna: "bg-rose-500 hover:bg-rose-600",
    textColor: "text-rose-50",
    icon: <Flame className="h-5 w-5" />,
  },
];

export function GameMenu({ onMula }: GameMenuProps) {
  const [stats, setStats] = useState<GameStats | null>(null);

  useEffect(() => {
    setStats(loadGameStats());
  }, []);

  const ketepatan = stats && stats.jumlahSoalan > 0
    ? Math.round((stats.jumlahBetul / stats.jumlahSoalan) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-rose-600 via-amber-600 to-emerald-600 p-8 text-center text-white shadow-xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur">
          <Zap className="h-3.5 w-3.5" />
          Game Tajwid
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Tajwid Rush</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/90">
          Jawab pantas. Jangan silap. Bina kombo. Pecahkan rekod sendiri.
        </p>
      </div>

      {/* Game stats */}
      {stats && stats.jumlahPermainan > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard
            icon={<Trophy className="h-4 w-4 text-amber-600" />}
            label="Skor Tertinggi"
            value={stats.skorTertinggi}
          />
          <StatCard
            icon={<Flame className="h-4 w-4 text-orange-600" />}
            label="Kombo Tertinggi"
            value={`${stats.komboTertinggi}x`}
          />
          <StatCard
            icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
            label="Ketepatan"
            value={`${ketepatan}%`}
          />
          <StatCard
            icon={<Award className="h-4 w-4 text-violet-600" />}
            label="Main"
            value={stats.jumlahPermainan}
          />
        </div>
      )}

      {/* How to play */}
      <div className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200 dark:bg-amber-950/30 dark:ring-amber-800">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-100">
          <Sparkles className="h-4 w-4" />
          Cara Bermain
        </h3>
        <ul className="space-y-1.5 text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90">
          <li>⏱️ <strong>10 saat</strong> untuk setiap soalan — pilih jawapan yang betul</li>
          <li>❤️ <strong>3 nyawa</strong> — jawapan salah atau masa tamat = hilang 1 nyawa</li>
          <li>🔥 <strong>Kombo</strong> — betul berturut-turut bina pendaraban (sampai 5x)</li>
          <li>⚡ <strong>Bonus pantas</strong> — jawab kurang 3 saat = markah tambahan</li>
          <li>🏆 Game tamat bila nyawa habis. Pecahkan skor tertinggi anda!</li>
        </ul>
      </div>

      {/* Difficulty selection */}
      <div>
        <h2 className="mb-3 text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
          Pilih Tahap Kesukaran
        </h2>
        <div className="space-y-3">
          {TAHAP_INFO.map((t) => (
            <button
              key={t.tahap}
              onClick={() => onMula(t.tahap)}
              className={`group flex w-full items-center gap-4 rounded-2xl ${t.warna} p-5 text-left shadow-md transition hover:scale-[1.01] hover:shadow-lg`}
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 ${t.textColor} backdrop-blur`}>
                {t.icon}
              </div>
              <div className="flex-1">
                <div className={`text-lg font-bold tracking-tight ${t.textColor}`}>
                  Tahap {t.tahap}: {t.nama}
                </div>
                <div className={`text-xs ${t.textColor} opacity-90`}>
                  {t.desc}
                </div>
              </div>
              <ChevronRight className={`h-5 w-5 ${t.textColor} transition group-hover:translate-x-1`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon, label, value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
      <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
        {icon}
        {label}
      </div>
      <div className="text-xl font-bold text-stone-800 dark:text-stone-100">{value}</div>
    </div>
  );
}
