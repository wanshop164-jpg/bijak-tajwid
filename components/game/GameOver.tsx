"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Flame,
  Target,
  RotateCcw,
  Home,
  Sparkles,
  XCircle,
  CheckCircle2,
  Award,
} from "lucide-react";
import type { GameHasil } from "./GamePlay";
import { rekodPermainan, type GameStats } from "@/lib/game-storage";

interface GameOverProps {
  hasil: GameHasil;
  onMainSemula: () => void;
  onKembali: () => void;
}

export function GameOver({ hasil, onMainSemula, onKembali }: GameOverProps) {
  const [stats, setStats] = useState<GameStats | null>(null);
  const [rekodBaru, setRekodBaru] = useState(false);

  useEffect(() => {
    // Rekod hanya sekali pada mount
    const sebelumnya = (() => {
      try {
        const raw = window.localStorage.getItem("bijak-tajwid:game:v1");
        if (!raw) return 0;
        const p = JSON.parse(raw) as { skorTertinggi?: number };
        return p.skorTertinggi ?? 0;
      } catch {
        return 0;
      }
    })();
    const baru = rekodPermainan(hasil.skor, hasil.komboTertinggi, hasil.betul, hasil.jumlah);
    setStats(baru);
    if (hasil.skor > sebelumnya && sebelumnya > 0) setRekodBaru(true);
    else if (hasil.skor > 0 && sebelumnya === 0) setRekodBaru(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ketepatan = hasil.jumlah > 0 ? Math.round((hasil.betul / hasil.jumlah) * 100) : 0;
  const tahapNama = hasil.tahap === 1 ? "Senang" : hasil.tahap === 2 ? "Sederhana" : "Sukar";

  const remark = (() => {
    if (ketepatan >= 90) return { teks: "Cemerlang!", icon: "🏆", warna: "from-amber-500 to-orange-600" };
    if (ketepatan >= 70) return { teks: "Bagus!", icon: "⭐", warna: "from-emerald-500 to-teal-600" };
    if (ketepatan >= 50) return { teks: "Baik!", icon: "👍", warna: "from-sky-500 to-blue-600" };
    return { teks: "Cuba Lagi", icon: "💪", warna: "from-violet-500 to-purple-600" };
  })();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`overflow-hidden rounded-3xl bg-gradient-to-br ${remark.warna} p-8 text-center text-white shadow-xl`}>
        {rekodBaru && (
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold uppercase tracking-widest text-yellow-900 shadow-md">
            <Sparkles className="h-3.5 w-3.5" />
            Rekod Baru!
          </div>
        )}
        <div className="text-6xl">{remark.icon}</div>
        <div className="mt-2 text-2xl font-bold">{remark.teks}</div>
        <div className="mt-1 text-xs uppercase tracking-widest text-white/80">
          Tahap {hasil.tahap} · {tahapNama}
        </div>

        <div className="my-5 text-7xl font-bold tracking-tight">
          {hasil.skor.toLocaleString()}
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <div className="text-2xl font-bold">{hasil.betul}/{hasil.jumlah}</div>
            <div className="text-xs uppercase tracking-wider text-white/70">Betul</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{ketepatan}%</div>
            <div className="text-xs uppercase tracking-wider text-white/70">Ketepatan</div>
          </div>
          <div>
            <div className="text-2xl font-bold">x{hasil.komboTertinggi || 0}</div>
            <div className="text-xs uppercase tracking-wider text-white/70">Kombo</div>
          </div>
        </div>
      </div>

      {/* All-time stats */}
      {stats && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <BigStat icon={<Trophy className="h-4 w-4" />} label="Skor Tertinggi" value={stats.skorTertinggi} highlight={rekodBaru} />
          <BigStat icon={<Flame className="h-4 w-4" />} label="Kombo Terbaik" value={`x${stats.komboTertinggi}`} />
          <BigStat icon={<Target className="h-4 w-4" />} label="Jumlah Main" value={stats.jumlahPermainan} />
          <BigStat icon={<Award className="h-4 w-4" />} label="Soalan Betul" value={stats.jumlahBetul} />
        </div>
      )}

      {/* Review wrong answers */}
      {hasil.soalanSilap.length > 0 && (
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <h3 className="mb-3 text-sm font-bold text-stone-800 dark:text-stone-100">
            Soalan yang anda terlepas ({hasil.soalanSilap.length})
          </h3>
          <div className="space-y-2.5">
            {hasil.soalanSilap.map((s, i) => (
              <div
                key={i}
                className="rounded-xl bg-stone-50 px-4 py-3 ring-1 ring-stone-200 dark:bg-stone-900/50 dark:ring-stone-700"
              >
                <div className="mb-1.5 text-right text-xl" dir="rtl" lang="ar" style={{ fontFamily: "var(--font-amiri), serif" }}>
                  {s.soalan.segmen.map((seg, j) => (
                    <span
                      key={j}
                      className={seg.tonjol ? "rounded bg-amber-200 px-1 dark:bg-amber-500/30" : ""}
                    >
                      {seg.teks}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                    {s.soalan.pilihan[s.soalan.jawapan]}
                  </span>
                  {s.dijawab >= 0 && s.dijawab !== s.soalan.jawapan && (
                    <>
                      <XCircle className="ml-1 h-3.5 w-3.5 text-rose-500" />
                      <span className="text-rose-600 line-through dark:text-rose-400">
                        {s.soalan.pilihan[s.dijawab]}
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-1 text-[11px] italic text-stone-500 dark:text-stone-400">
                  {s.soalan.hint}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onMainSemula}
          className="flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-stone-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
        >
          <RotateCcw className="h-4 w-4" />
          Main Lagi
        </button>
        <button
          onClick={onKembali}
          className="flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-stone-700 ring-1 ring-stone-200 transition hover:bg-stone-50 dark:bg-stone-700 dark:text-stone-100 dark:ring-stone-600 dark:hover:bg-stone-600"
        >
          Tukar Tahap
        </button>
      </div>

      <Link
        href="/"
        className="flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-xs font-medium text-stone-500 ring-1 ring-stone-200 hover:text-stone-700 dark:bg-stone-800 dark:text-stone-400 dark:ring-stone-700"
      >
        <Home className="h-3.5 w-3.5" />
        Halaman Utama
      </Link>
    </div>
  );
}

function BigStat({
  icon, label, value, highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-2xl p-3 shadow-sm ring-1 transition ${
      highlight
        ? "bg-amber-50 ring-amber-300 dark:bg-amber-950/40 dark:ring-amber-700"
        : "bg-white ring-stone-200 dark:bg-stone-800 dark:ring-stone-700"
    }`}>
      <div className={`mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${
        highlight ? "text-amber-700 dark:text-amber-300" : "text-stone-500 dark:text-stone-400"
      }`}>
        {icon}
        {label}
      </div>
      <div className={`text-xl font-bold ${
        highlight ? "text-amber-800 dark:text-amber-200" : "text-stone-800 dark:text-stone-100"
      }`}>
        {value}
      </div>
    </div>
  );
}
