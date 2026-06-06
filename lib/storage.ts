"use client";

import type { ModuleId, UserProgress, KuizResult, UserRole, BookmarkAyat, Streak } from "./types";

const STORAGE_KEY = "bijak-tajwid:v2";

const todayISO = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const defaultProgress: UserProgress = {
  nama: null,
  role: null,
  modulSiap: [],
  kuizSejarah: [],
  mod: "terang",
  streak: { hari: 0, tarikhTerakhir: "" },
  bookmarks: [],
};

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Cuba muat dari v1 jika ada (migrate)
      const oldRaw = window.localStorage.getItem("bijak-tajwid:v1");
      if (oldRaw) {
        const old = JSON.parse(oldRaw) as Partial<UserProgress>;
        return {
          ...defaultProgress,
          nama: old.nama ?? null,
          modulSiap: old.modulSiap ?? [],
          kuizSejarah: old.kuizSejarah ?? [],
          mod: old.mod ?? "terang",
        };
      }
      return defaultProgress;
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      nama: parsed.nama ?? null,
      role: parsed.role ?? null,
      modulSiap: parsed.modulSiap ?? [],
      kuizSejarah: parsed.kuizSejarah ?? [],
      mod: parsed.mod ?? "terang",
      streak: parsed.streak ?? { hari: 0, tarikhTerakhir: "" },
      bookmarks: parsed.bookmarks ?? [],
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(p: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {}
}

export function setNamaDanRole(nama: string, role: UserRole): UserProgress {
  const current = loadProgress();
  const next: UserProgress = { ...current, nama: nama.trim() || null, role };
  saveProgress(next);
  return next;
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
  const next: UserProgress = { ...current, modulSiap: [...current.modulSiap, id] };
  saveProgress(next);
  return next;
}

export function rekodKuiz(result: KuizResult): UserProgress {
  const current = loadProgress();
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

// Streak: panggil sekali setiap kali user buka app
export function updateStreak(): UserProgress {
  const current = loadProgress();
  const today = todayISO();
  const last = current.streak.tarikhTerakhir;

  if (last === today) {
    // Sudah buka hari ini — tiada perubahan
    return current;
  }

  // Kira jarak antara hari ini dan terakhir
  let newStreak: Streak;
  if (!last) {
    newStreak = { hari: 1, tarikhTerakhir: today };
  } else {
    const lastDate = new Date(last + "T00:00:00");
    const todayDate = new Date(today + "T00:00:00");
    const diffDays = Math.round((todayDate.getTime() - lastDate.getTime()) / 86400000);
    if (diffDays === 1) {
      newStreak = { hari: current.streak.hari + 1, tarikhTerakhir: today };
    } else {
      // Putus — mula semula
      newStreak = { hari: 1, tarikhTerakhir: today };
    }
  }

  const next: UserProgress = { ...current, streak: newStreak };
  saveProgress(next);
  return next;
}

export function toggleBookmark(surah: number, ayat: number): UserProgress {
  const current = loadProgress();
  const exists = current.bookmarks.find((b) => b.surah === surah && b.ayat === ayat);
  let bookmarks: BookmarkAyat[];
  if (exists) {
    bookmarks = current.bookmarks.filter((b) => !(b.surah === surah && b.ayat === ayat));
  } else {
    bookmarks = [
      { surah, ayat, tarikh: new Date().toISOString() },
      ...current.bookmarks,
    ].slice(0, 50);
  }
  const next: UserProgress = { ...current, bookmarks };
  saveProgress(next);
  return next;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem("bijak-tajwid:v1");
}
