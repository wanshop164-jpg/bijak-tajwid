"use client";

import { SEMUA_LENCANA, type Lencana } from "./data/achievements";
import { loadGameStats } from "./game-storage";
import { loadProgress } from "./storage";

const LENCANA_KEY = "bijak-tajwid:lencana:v1";

export interface LencanaTerbuka {
  readonly id: string;
  readonly tarikhBuka: string; // ISO
}

export function loadLencana(): ReadonlyArray<LencanaTerbuka> {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LENCANA_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LencanaTerbuka[];
  } catch {
    return [];
  }
}

export function saveLencana(list: ReadonlyArray<LencanaTerbuka>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LENCANA_KEY, JSON.stringify(list));
  } catch {}
}

/**
 * Semak SEMUA lencana berdasarkan state semasa.
 * Return: senarai lencana yang BAHARU dibuka (untuk papar notifikasi).
 */
export function semakLencana(): ReadonlyArray<Lencana> {
  const terbuka = loadLencana();
  const idTerbuka = new Set(terbuka.map((l) => l.id));
  const progress = loadProgress();
  const gameStats = loadGameStats();

  const baharu: Lencana[] = [];

  for (const lencana of SEMUA_LENCANA) {
    if (idTerbuka.has(lencana.id)) continue;

    let layak = false;
    const { jenis, nilai } = lencana.syarat;

    switch (jenis) {
      case "modul_siap":
        layak = progress.modulSiap.length >= nilai;
        break;
      case "semua_modul":
        layak = progress.modulSiap.length >= nilai;
        break;
      case "kuiz_skor": {
        const tertinggi = progress.kuizSejarah.reduce<number>(
          (m, r) => Math.max(m, Math.round((r.markah / r.jumlah) * 100)),
          0
        );
        layak = tertinggi >= nilai;
        break;
      }
      case "game_skor":
        layak = gameStats.skorTertinggi >= nilai;
        break;
      case "game_kombo":
        layak = gameStats.komboTertinggi >= nilai;
        break;
      case "game_tahap":
        // Tamatkan game tahap tertentu — kita anggap kalau ada game stats + jumlah main > 0 + skor tinggi
        // Simplified: jika skor tertinggi capai threshold tertentu
        if (nilai === 3 && gameStats.skorTertinggi >= 300) layak = true;
        break;
      case "streak":
        layak = progress.streak.hari >= nilai;
        break;
      case "bookmark":
        layak = progress.bookmarks.length >= nilai;
        break;
    }

    if (layak) baharu.push(lencana);
  }

  if (baharu.length > 0) {
    const now = new Date().toISOString();
    const dikemas = [...terbuka, ...baharu.map((l) => ({ id: l.id, tarikhBuka: now }))];
    saveLencana(dikemas);
  }

  return baharu;
}

export function lencanaTerbukaList(): ReadonlyArray<LencanaTerbuka> {
  return loadLencana();
}

export function bilLencana(): { terbuka: number; jumlah: number } {
  return {
    terbuka: loadLencana().length,
    jumlah: SEMUA_LENCANA.length,
  };
}

export function resetLencana(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LENCANA_KEY);
}
