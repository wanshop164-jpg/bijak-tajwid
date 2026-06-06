"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Flame, Trophy, Zap, Clock } from "lucide-react";
import {
  filterIkutTahap,
  rawakkanSoalan,
  type GameSoalan,
  type GameTahap,
} from "@/lib/data/game-questions";

const MASA_SOALAN_MS = 10000; // 10 saat
const BONUS_PANTAS_MS = 3000; // <3 saat untuk bonus
const MASA_BONUS_MS = 2000; // +2 saat bila betul

interface GamePlayProps {
  tahap: GameTahap;
  onSelesai: (hasil: GameHasil) => void;
}

export interface GameHasil {
  skor: number;
  betul: number;
  jumlah: number;
  komboTertinggi: number;
  tahap: GameTahap;
  soalanSilap: ReadonlyArray<{ soalan: GameSoalan; dijawab: number }>;
}

type Status = "main" | "betul" | "salah" | "masa-tamat";

export function GamePlay({ tahap, onSelesai }: GamePlayProps) {
  const semuaSoalan = useMemo(
    () => rawakkanSoalan(filterIkutTahap(tahap)),
    [tahap]
  );

  const [idx, setIdx] = useState(0);
  const [skor, setSkor] = useState(0);
  const [nyawa, setNyawa] = useState(3);
  const [kombo, setKombo] = useState(0);
  const [komboTertinggi, setKomboTertinggi] = useState(0);
  const [status, setStatus] = useState<Status>("main");
  const [masaTinggal, setMasaTinggal] = useState(MASA_SOALAN_MS);
  const [betul, setBetul] = useState(0);
  const [silap, setSilap] = useState<{ soalan: GameSoalan; dijawab: number }[]>([]);
  const [jawapanDipilih, setJawapanDipilih] = useState<number | null>(null);

  const startTimeRef = useRef<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const soalan = semuaSoalan[idx];

  // Timer
  useEffect(() => {
    if (status !== "main" || !soalan) return;

    startTimeRef.current = performance.now();
    setMasaTinggal(MASA_SOALAN_MS);

    intervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startTimeRef.current;
      const remaining = MASA_SOALAN_MS - elapsed;
      if (remaining <= 0) {
        setMasaTinggal(0);
        if (intervalRef.current) clearInterval(intervalRef.current);
        handleMasaTamat();
      } else {
        setMasaTinggal(remaining);
      }
    }, 50);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, status]);

  const handleMasaTamat = (): void => {
    if (!soalan) return;
    setKombo(0);
    const nyawaBaru = nyawa - 1;
    setNyawa(nyawaBaru);
    setSilap((s) => [...s, { soalan, dijawab: -1 }]);
    setStatus("masa-tamat");
    setTimeout(() => {
      if (nyawaBaru <= 0) {
        tamatkan(skor, betul, idx + 1);
      } else {
        keSoalanSeterusnya();
      }
    }, 1200);
  };

  const handlePilih = (i: number): void => {
    if (status !== "main" || !soalan) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    const elapsed = performance.now() - startTimeRef.current;
    setJawapanDipilih(i);

    if (i === soalan.jawapan) {
      // Betul
      const komboBaru = kombo + 1;
      const multiplier = Math.min(5, 1 + Math.floor(komboBaru / 3));
      const pantasBonus = elapsed < BONUS_PANTAS_MS ? 5 : 0;
      const tambahanSkor = (10 + pantasBonus) * multiplier;

      setSkor((s) => s + tambahanSkor);
      setKombo(komboBaru);
      setKomboTertinggi((k) => Math.max(k, komboBaru));
      setBetul((b) => b + 1);
      setStatus("betul");

      setTimeout(() => keSoalanSeterusnya(), 900);
    } else {
      // Salah
      setKombo(0);
      const nyawaBaru = nyawa - 1;
      setNyawa(nyawaBaru);
      setSilap((s) => [...s, { soalan, dijawab: i }]);
      setStatus("salah");

      setTimeout(() => {
        if (nyawaBaru <= 0) {
          tamatkan(skor, betul, idx + 1);
        } else {
          keSoalanSeterusnya();
        }
      }, 1500);
    }
  };

  const keSoalanSeterusnya = (): void => {
    if (idx + 1 >= semuaSoalan.length) {
      tamatkan(skor, betul, semuaSoalan.length);
      return;
    }
    setIdx((i) => i + 1);
    setStatus("main");
    setJawapanDipilih(null);
  };

  const tamatkan = (s: number, b: number, jum: number): void => {
    if (!soalan) return;
    onSelesai({
      skor: s,
      betul: b,
      jumlah: jum,
      komboTertinggi,
      tahap,
      soalanSilap: silap,
    });
  };

  if (!soalan) {
    return <div className="p-8 text-center">Memuat soalan...</div>;
  }

  const masaPeratus = (masaTinggal / MASA_SOALAN_MS) * 100;
  const masaWarna =
    masaTinggal < 3000
      ? "bg-rose-500"
      : masaTinggal < 6000
      ? "bg-amber-500"
      : "bg-emerald-500";
  const masaSaat = Math.ceil(masaTinggal / 1000);

  const komboMultiplier = Math.min(5, 1 + Math.floor(kombo / 3));

  return (
    <div className="space-y-4">
      {/* HUD */}
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700 sm:p-4">
        {/* Nyawa */}
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`h-5 w-5 ${
                i < nyawa
                  ? "fill-rose-500 text-rose-500"
                  : "text-stone-300 dark:text-stone-600"
              }`}
            />
          ))}
        </div>

        {/* Skor */}
        <div className="flex items-center gap-1.5">
          <Trophy className="h-4 w-4 text-amber-500" />
          <div className="text-lg font-bold text-stone-800 dark:text-stone-100 sm:text-xl">
            {skor.toLocaleString()}
          </div>
        </div>

        {/* Kombo */}
        <div className={`flex items-center gap-1.5 ${kombo >= 3 ? "animate-pulse" : ""}`}>
          <Flame
            className={`h-5 w-5 ${
              kombo >= 3 ? "text-orange-500" : "text-stone-400 dark:text-stone-500"
            }`}
          />
          <div
            className={`text-lg font-bold ${
              kombo >= 3
                ? "text-orange-600 dark:text-orange-400"
                : "text-stone-500 dark:text-stone-400"
            }`}
          >
            x{komboMultiplier}
          </div>
        </div>
      </div>

      {/* Timer bar */}
      <div className="rounded-full bg-stone-200 p-1 dark:bg-stone-700">
        <div className="relative h-3 overflow-hidden rounded-full">
          <div
            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-100 ${masaWarna}`}
            style={{ width: `${masaPeratus}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-1 text-[10px] font-bold text-white drop-shadow">
              <Clock className="h-2.5 w-2.5" />
              {masaSaat}s
            </div>
          </div>
        </div>
      </div>

      {/* Soalan */}
      <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700 sm:p-8">
        <div className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Apakah hukum bagi bahagian yang ditonjolkan?
        </div>

        <div
          className="quran-text text-center"
          dir="rtl"
          lang="ar"
          style={{ fontSize: "2.5rem", lineHeight: 1.8 }}
        >
          {soalan.segmen.map((s, i) => (
            <span
              key={i}
              className={
                s.tonjol
                  ? "inline-block rounded-lg bg-amber-200 px-2 py-0.5 text-amber-900 dark:bg-amber-500/30 dark:text-amber-100"
                  : ""
              }
            >
              {s.teks}
            </span>
          ))}
        </div>

        <div className="mt-3 text-center text-[11px] text-stone-400 dark:text-stone-500">
          Soalan {idx + 1} / {semuaSoalan.length}
        </div>
      </div>

      {/* Jawapan */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {soalan.pilihan.map((p, i) => {
          const isCorrect = i === soalan.jawapan;
          const isPicked = i === jawapanDipilih;
          let cls =
            "bg-white text-stone-700 ring-stone-200 hover:bg-emerald-50 hover:ring-emerald-300 dark:bg-stone-800 dark:text-stone-200 dark:ring-stone-700 dark:hover:bg-emerald-950/30";

          if (status === "betul" || status === "salah" || status === "masa-tamat") {
            if (isCorrect) {
              cls = "bg-emerald-100 text-emerald-900 ring-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100 dark:ring-emerald-600";
            } else if (isPicked) {
              cls = "bg-rose-100 text-rose-900 ring-rose-400 dark:bg-rose-950/50 dark:text-rose-100 dark:ring-rose-600";
            } else {
              cls = "bg-stone-100 text-stone-400 ring-stone-200 dark:bg-stone-900 dark:text-stone-500 dark:ring-stone-800";
            }
          }

          return (
            <button
              key={i}
              onClick={() => handlePilih(i)}
              disabled={status !== "main"}
              className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left font-medium ring-2 transition disabled:cursor-not-allowed ${cls}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  (status === "betul" || status === "salah" || status === "masa-tamat") && isCorrect
                    ? "bg-emerald-600 text-white"
                    : (status === "betul" || status === "salah" || status === "masa-tamat") && isPicked
                    ? "bg-rose-600 text-white"
                    : "bg-stone-100 text-stone-600 dark:bg-stone-700 dark:text-stone-300"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-sm">{p}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {status === "betul" && (
        <div className="rounded-2xl bg-emerald-100 px-5 py-3 text-center ring-2 ring-emerald-300 dark:bg-emerald-950/50 dark:ring-emerald-600">
          <div className="flex items-center justify-center gap-2 text-emerald-800 dark:text-emerald-200">
            <Zap className="h-5 w-5" />
            <span className="text-base font-bold">BETUL!</span>
            {kombo >= 3 && (
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-white">
                <Flame className="h-3 w-3" />
                Kombo {kombo}!
              </span>
            )}
          </div>
        </div>
      )}

      {status === "salah" && (
        <div className="rounded-2xl bg-rose-100 px-5 py-3 ring-2 ring-rose-300 dark:bg-rose-950/50 dark:ring-rose-600">
          <div className="text-center text-sm font-semibold text-rose-800 dark:text-rose-200">
            Salah! {soalan.hint}
          </div>
        </div>
      )}

      {status === "masa-tamat" && (
        <div className="rounded-2xl bg-amber-100 px-5 py-3 ring-2 ring-amber-300 dark:bg-amber-950/50 dark:ring-amber-600">
          <div className="text-center text-sm font-semibold text-amber-800 dark:text-amber-200">
            Masa tamat! {soalan.hint}
          </div>
        </div>
      )}
    </div>
  );
}
