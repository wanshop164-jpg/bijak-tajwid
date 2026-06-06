"use client";

import type { GameTahap } from "./data/game-questions";

export interface GameStats {
  readonly skorTertinggi: number;
  readonly komboTertinggi: number;
  readonly jumlahPermainan: number;
  readonly jumlahBetul: number;
  readonly jumlahSoalan: number;
}

const KEY = "bijak-tajwid:game:v1";

const defaultStats: GameStats = {
  skorTertinggi: 0,
  komboTertinggi: 0,
  jumlahPermainan: 0,
  jumlahBetul: 0,
  jumlahSoalan: 0,
};

export function loadGameStats(): GameStats {
  if (typeof window === "undefined") return defaultStats;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaultStats;
    const parsed = JSON.parse(raw) as Partial<GameStats>;
    return {
      skorTertinggi: parsed.skorTertinggi ?? 0,
      komboTertinggi: parsed.komboTertinggi ?? 0,
      jumlahPermainan: parsed.jumlahPermainan ?? 0,
      jumlahBetul: parsed.jumlahBetul ?? 0,
      jumlahSoalan: parsed.jumlahSoalan ?? 0,
    };
  } catch {
    return defaultStats;
  }
}

export function saveGameStats(s: GameStats): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function rekodPermainan(
  skor: number,
  komboTertinggiInRun: number,
  betul: number,
  jumlah: number
): GameStats {
  const current = loadGameStats();
  const next: GameStats = {
    skorTertinggi: Math.max(current.skorTertinggi, skor),
    komboTertinggi: Math.max(current.komboTertinggi, komboTertinggiInRun),
    jumlahPermainan: current.jumlahPermainan + 1,
    jumlahBetul: current.jumlahBetul + betul,
    jumlahSoalan: current.jumlahSoalan + jumlah,
  };
  saveGameStats(next);
  return next;
}

export type { GameTahap };
