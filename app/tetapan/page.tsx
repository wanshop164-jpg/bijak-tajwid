"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, User, GraduationCap, Trash2, AlertTriangle, Settings, Sun, Moon } from "lucide-react";
import { useApp } from "@/components/Providers";
import { resetProgress } from "@/lib/storage";
import { resetLencana } from "@/lib/achievements-storage";

export default function TetapanPage() {
  const { progress, hydrated, toggleMod, setupProfile } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  const reset = (): void => {
    resetProgress();
    resetLencana();
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("bijak-tajwid:game:v1");
      window.location.href = "/";
    }
  };

  const tukarRole = (): void => {
    if (!progress.nama) return;
    const baru = progress.role === "cikgu" ? "pelajar" : "cikgu";
    setupProfile(progress.nama, baru);
  };

  if (!hydrated) {
    return <div className="h-32 rounded-2xl bg-white/50 dark:bg-stone-800/50" />;
  }

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70">
        <ChevronLeft className="h-4 w-4" />
        Halaman utama
      </Link>

      <div>
        <div className="mb-1 flex items-center gap-2">
          <Settings className="h-6 w-6 text-emerald-700 dark:text-emerald-300" />
          <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
            Tetapan
          </h1>
        </div>
        <p className="text-sm text-emerald-700/70 dark:text-emerald-300/70">
          Urus profil, peranan, dan data anda
        </p>
      </div>

      {/* Profil */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <h2 className="mb-4 text-sm font-bold text-stone-800 dark:text-stone-100">Profil</h2>
        <div className="space-y-3">
          <Row label="Nama" value={progress.nama ?? "Tiada"} />
          <Row label="Peranan" value={progress.role === "cikgu" ? "Cikgu" : "Pelajar"} />
          <Row label="Streak Semasa" value={`${progress.streak.hari} hari`} />
          <Row label="Modul Selesai" value={`${progress.modulSiap.length}/13`} />
          <Row label="Ayat Ditanda" value={progress.bookmarks.length.toString()} />
        </div>
        <button
          onClick={tukarRole}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800"
        >
          {progress.role === "cikgu" ? <User className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
          Tukar ke Mod {progress.role === "cikgu" ? "Pelajar" : "Cikgu"}
        </button>
      </section>

      {/* Tema */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <h2 className="mb-4 text-sm font-bold text-stone-800 dark:text-stone-100">Tema</h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-stone-700 dark:text-stone-200">
            {progress.mod === "gelap" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            Mod {progress.mod === "gelap" ? "Gelap" : "Terang"}
          </div>
          <button
            onClick={toggleMod}
            className="rounded-full bg-stone-100 px-4 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-200 dark:bg-stone-700 dark:text-stone-200 dark:hover:bg-stone-600"
          >
            Tukar
          </button>
        </div>
      </section>

      {/* Pautan pantas */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <h2 className="mb-4 text-sm font-bold text-stone-800 dark:text-stone-100">Pautan</h2>
        <div className="space-y-2">
          <Link href="/lencana" className="block rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 hover:bg-amber-100 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50">
            🏆 Lihat semua lencana
          </Link>
          <Link href="/bookmark" className="block rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:bg-emerald-950/50">
            🔖 Ayat yang ditanda
          </Link>
          <Link href="/tentang" className="block rounded-xl bg-violet-50 px-4 py-3 text-sm font-medium text-violet-800 hover:bg-violet-100 dark:bg-violet-950/30 dark:text-violet-200 dark:hover:bg-violet-950/50">
            ℹ️ Tentang aplikasi
          </Link>
        </div>
      </section>

      {/* Zon Bahaya */}
      <section className="rounded-2xl bg-rose-50 p-6 ring-1 ring-rose-200 dark:bg-rose-950/20 dark:ring-rose-900">
        <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-200">
          <AlertTriangle className="h-4 w-4" />
          Zon Bahaya
        </h2>
        <p className="mb-3 text-xs text-rose-700/90 dark:text-rose-300/90">
          Padam semua data anda — nama, peranan, kemajuan modul, markah kuiz, lencana, dan bookmark. Tindakan ini tidak boleh dibatalkan.
        </p>
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Padam semua data
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              Ya, padam semua
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="rounded-full bg-stone-200 px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-300 dark:bg-stone-700 dark:text-stone-200"
            >
              Batal
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-stone-500 dark:text-stone-400">{label}</span>
      <span className="font-semibold text-stone-800 dark:text-stone-100">{value}</span>
    </div>
  );
}
