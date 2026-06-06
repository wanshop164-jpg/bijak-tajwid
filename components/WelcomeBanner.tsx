"use client";

import { useState } from "react";
import { Edit3, CheckCircle2, BookOpen, Trophy, Flame, GraduationCap, User } from "lucide-react";
import { useApp } from "./Providers";
import { MODULES } from "@/lib/data/modules";

export function WelcomeBanner() {
  const { progress, hydrated, setNama } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  if (!hydrated || progress.role === null) {
    // Tunjukkan placeholder ketika hydrating atau role belum dipilih
    return (
      <div className="h-24 rounded-2xl bg-white/50 ring-1 ring-emerald-100 dark:bg-stone-800/50 dark:ring-stone-700" />
    );
  }

  const moduluPenuh = MODULES.length;
  const moduluSiap = progress.modulSiap.length;
  const peratus = Math.round((moduluSiap / moduluPenuh) * 100);

  const kuizTerbaik = progress.kuizSejarah.reduce<number>(
    (max, r) => Math.max(max, Math.round((r.markah / r.jumlah) * 100)),
    0
  );

  const sapaan = (() => {
    const jam = new Date().getHours();
    if (jam < 12) return "Selamat pagi";
    if (jam < 15) return "Selamat tengah hari";
    if (jam < 19) return "Selamat petang";
    return "Selamat malam";
  })();

  const isCikgu = progress.role === "cikgu";
  const namaPanggil = progress.nama ?? (isCikgu ? "Cikgu" : "Pelajar");
  const prefix = isCikgu ? "Cikgu" : "";

  const simpanNama = (): void => {
    setNama(draft);
    setEditing(false);
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-white/70 p-5 ring-1 ring-emerald-100 backdrop-blur dark:bg-stone-800/70 dark:ring-stone-700 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Role badge */}
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {isCikgu ? <GraduationCap className="h-3 w-3" /> : <User className="h-3 w-3" />}
            {isCikgu ? "Mod Cikgu" : "Mod Pelajar"}
          </div>

          {editing ? (
            <div className="flex items-center gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") simpanNama();
                  if (e.key === "Escape") setEditing(false);
                }}
                placeholder="Nama anda…"
                autoFocus
                maxLength={30}
                className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-stone-800 ring-1 ring-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-stone-900 dark:text-stone-100 dark:ring-stone-600"
              />
              <button
                onClick={simpanNama}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Simpan
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setDraft(progress.nama ?? "");
                setEditing(true);
              }}
              className="group flex items-center gap-2 text-left"
            >
              <div>
                <div className="text-xs font-medium text-emerald-700/70 dark:text-emerald-300/70">
                  {sapaan},
                </div>
                <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-2xl">
                  {prefix && <span className="text-emerald-700/80 dark:text-emerald-300/80">{prefix}</span>}
                  {namaPanggil}
                  <Edit3 className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-60" />
                </div>
              </div>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-right">
          {progress.streak.hari > 0 && (
            <div>
              <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400">
                <Flame className="h-3 w-3 text-orange-500" />
                Streak
              </div>
              <div className="text-lg font-bold text-orange-600 dark:text-orange-400">
                {progress.streak.hari}<span className="text-xs text-stone-400 dark:text-stone-500">hari</span>
              </div>
            </div>
          )}
          <div>
            <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400">
              <BookOpen className="h-3 w-3" />
              Modul
            </div>
            <div className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
              {moduluSiap}<span className="text-stone-400 dark:text-stone-500">/{moduluPenuh}</span>
            </div>
          </div>
          {kuizTerbaik > 0 && (
            <div>
              <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400">
                <Trophy className="h-3 w-3" />
                Kuiz
              </div>
              <div className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
                {kuizTerbaik}%
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-medium text-stone-500 dark:text-stone-400">
          <span>Kemajuan pembelajaran</span>
          <span>{peratus}%</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-200/70 dark:bg-stone-700/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700"
            style={{ width: `${peratus}%` }}
          />
        </div>
      </div>

      {moduluSiap === moduluPenuh && moduluPenuh > 0 && (
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          Tahniah! Anda telah lengkapkan semua modul.
        </div>
      )}
    </section>
  );
}
