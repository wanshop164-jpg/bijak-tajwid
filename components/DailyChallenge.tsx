"use client";

import { useEffect, useState } from "react";
import { Calendar, CheckCircle2, XCircle, Lightbulb, Star } from "lucide-react";
import { GAME_SOALAN } from "@/lib/data/game-questions";

const KEY_TARIKH = "bijak-tajwid:daily:tarikh";
const KEY_INDEX = "bijak-tajwid:daily:index";
const KEY_DIJAWAB = "bijak-tajwid:daily:dijawab";
const KEY_BETUL = "bijak-tajwid:daily:betul";

function todayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Pilih soalan berdasarkan tarikh (deterministic — sama untuk semua user pada hari yg sama)
function pilihSoalanHariIni(): number {
  const t = todayString();
  // Gunakan hash mudah dari tarikh
  let hash = 0;
  for (let i = 0; i < t.length; i++) {
    hash = (hash * 31 + t.charCodeAt(i)) >>> 0;
  }
  return hash % GAME_SOALAN.length;
}

export function DailyChallenge() {
  const [hydrated, setHydrated] = useState(false);
  const [dijawab, setDijawab] = useState(false);
  const [betul, setBetul] = useState(false);
  const [pilihan, setPilihan] = useState<number | null>(null);

  const idx = pilihSoalanHariIni();
  const soalan = GAME_SOALAN[idx];

  useEffect(() => {
    const today = todayString();
    try {
      const tarikhTersimpan = localStorage.getItem(KEY_TARIKH);
      if (tarikhTersimpan === today) {
        const dj = localStorage.getItem(KEY_DIJAWAB) === "1";
        const bt = localStorage.getItem(KEY_BETUL) === "1";
        setDijawab(dj);
        setBetul(bt);
      } else {
        // Hari baru — reset
        localStorage.setItem(KEY_TARIKH, today);
        localStorage.setItem(KEY_INDEX, String(idx));
        localStorage.removeItem(KEY_DIJAWAB);
        localStorage.removeItem(KEY_BETUL);
      }
    } catch {}
    setHydrated(true);
  }, [idx]);

  const jawab = (i: number): void => {
    if (dijawab || !soalan) return;
    const b = i === soalan.jawapan;
    setPilihan(i);
    setBetul(b);
    setDijawab(true);
    try {
      localStorage.setItem(KEY_DIJAWAB, "1");
      localStorage.setItem(KEY_BETUL, b ? "1" : "0");
    } catch {}
  };

  if (!hydrated || !soalan) {
    return <div className="h-32 rounded-2xl bg-white/50 dark:bg-stone-800/50" />;
  }

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 p-6 text-white shadow-lg dark:from-violet-800 dark:to-purple-900">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/80">Cabaran</div>
            <div className="text-base font-bold tracking-tight">Soalan Hari Ini</div>
          </div>
        </div>
        {dijawab && (
          <div className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
            betul ? "bg-emerald-400 text-emerald-950" : "bg-rose-400 text-rose-950"
          }`}>
            {betul ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
            {betul ? "Betul" : "Salah"}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
        <div className="mb-3 text-center text-[11px] font-medium uppercase tracking-wider text-white/80">
          Kenal pasti hukum bagi bahagian ditonjolkan
        </div>
        <div
          className="text-center"
          dir="rtl"
          lang="ar"
          style={{ fontFamily: "var(--font-amiri), serif", fontSize: "2rem", lineHeight: 1.8 }}
        >
          {soalan.segmen.map((s, i) => (
            <span
              key={i}
              className={s.tonjol ? "inline-block rounded-lg bg-yellow-300 px-2 py-0.5 text-stone-900" : ""}
            >
              {s.teks}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {soalan.pilihan.map((p, i) => {
          const isCorrect = i === soalan.jawapan;
          const isPicked = i === pilihan;
          let cls = "bg-white/15 hover:bg-white/25 backdrop-blur";
          if (dijawab) {
            if (isCorrect) cls = "bg-emerald-400/90 text-emerald-950";
            else if (isPicked) cls = "bg-rose-400/90 text-rose-950";
            else cls = "bg-white/10 opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => jawab(i)}
              disabled={dijawab}
              className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition disabled:cursor-not-allowed ${cls}`}
            >
              <span className="mr-2 inline-block rounded bg-white/20 px-1 py-0.5 text-[10px] font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {p}
            </button>
          );
        })}
      </div>

      {dijawab && (
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/15 px-3 py-2.5 text-xs backdrop-blur">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-300" />
          <span className="leading-relaxed">{soalan.hint}</span>
        </div>
      )}

      {!dijawab && (
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-white/80">
          <Star className="h-3 w-3" />
          Cabaran baharu setiap hari!
        </div>
      )}
    </section>
  );
}
