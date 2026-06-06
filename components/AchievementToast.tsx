"use client";

import { useEffect, useState } from "react";
import { Award, X } from "lucide-react";
import type { Lencana } from "@/lib/data/achievements";
import { semakLencana } from "@/lib/achievements-storage";
import { useApp } from "./Providers";

export function AchievementToast() {
  const { progress, hydrated } = useApp();
  const [pendingLencana, setPendingLencana] = useState<Lencana[]>([]);
  const [aktif, setAktif] = useState<Lencana | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    // Semak setiap kali progress berubah
    const baharu = semakLencana();
    if (baharu.length > 0) {
      setPendingLencana((prev) => [...prev, ...baharu]);
    }
  }, [hydrated, progress.modulSiap.length, progress.kuizSejarah.length, progress.streak.hari, progress.bookmarks.length]);

  // Process queue
  useEffect(() => {
    if (aktif !== null) return;
    if (pendingLencana.length === 0) return;
    const next = pendingLencana[0];
    if (!next) return;
    setAktif(next);
    setPendingLencana((prev) => prev.slice(1));

    const timer = setTimeout(() => {
      setAktif(null);
    }, 4500);

    return () => clearTimeout(timer);
  }, [pendingLencana, aktif]);

  if (!aktif) return null;

  const warnaMap: Record<Lencana["warna"], string> = {
    emerald: "from-emerald-500 to-teal-600",
    amber: "from-amber-500 to-orange-600",
    rose: "from-rose-500 to-pink-600",
    teal: "from-teal-500 to-emerald-600",
    violet: "from-violet-500 to-purple-600",
    sky: "from-sky-500 to-blue-600",
    yellow: "from-yellow-400 to-amber-500",
  };

  return (
    <div className="fixed left-1/2 top-20 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 animate-bounce-in">
      <div className={`flex items-center gap-3 rounded-2xl bg-gradient-to-br ${warnaMap[aktif.warna]} p-4 text-white shadow-2xl`}>
        <div className="text-4xl">{aktif.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/90">
            <Award className="h-3 w-3" />
            Lencana Dibuka!
          </div>
          <div className="text-sm font-bold">{aktif.nama}</div>
          <div className="text-xs text-white/90">{aktif.desc}</div>
        </div>
        <button
          onClick={() => setAktif(null)}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
          aria-label="Tutup"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
