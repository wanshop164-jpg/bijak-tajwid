"use client";

import type { ModuleId, UserProgress, KuizResult } from "./types";

const STORAGE_KEY = "bijak-tajwid:v1";

const defaultProgress: UserProgress = {
  nama: null,
  modulSiap: [],
  kuizSejarah: [],
  mod: "terang",
};

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      nama: parsed.nama ?? null,
      modulSiap: parsed.modulSiap ?? [],
      kuizSejarah: parsed.kuizSejarah ?? [],
      mod: parsed.mod ?? "terang",
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(p: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // localStorage penuh / disabled — abaikan
  }
}

export function setNama(nama: string): UserProgress {
  const current = loadProgress();
  const next: UserProgress = { ...current, nama: nama.trim() || null };
  saveProgress(next);
  return next;
}

export function tandaModulSiap(id: ModuleId): UserProgress {
  const current = loadProgress();
  if (current.modulSiap.includes(id)) return current;
  const next: UserProgress = {
    ...current,
    modulSiap: [...current.modulSiap, id],
  };
  saveProgress(next);
  return next;
}

export function rekodKuiz(result: KuizResult): UserProgress {
  const current = loadProgress();
  // Simpan hanya 10 terbaru
  const sejarah = [result, ...current.kuizSejarah].slice(0, 10);
  const next: UserProgress = { ...current, kuizSejarah: sejarah };
  saveProgress(next);
  return next;
}

export function setMod(mod: UserProgress["mod"]): UserProgress {
  const current = loadProgress();
  const next: UserProgress = { ...current, mod };
  saveProgress(next);
  return next;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
