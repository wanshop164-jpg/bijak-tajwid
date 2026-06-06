"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { KuizResult, ModuleId, UserProgress, UserRole } from "@/lib/types";
import {
  loadProgress,
  rekodKuiz,
  setMod as saveMod,
  setNamaDanRole as saveNamaRole,
  setNama as saveNama,
  tandaModulSiap,
  toggleBookmark as toggleBookmarkStorage,
  updateStreak,
} from "@/lib/storage";

interface AppContextValue {
  progress: UserProgress;
  hydrated: boolean;
  setupProfile: (nama: string, role: UserRole) => void;
  setNama: (nama: string) => void;
  tandaSiap: (id: ModuleId) => void;
  rekodMarkah: (r: KuizResult) => void;
  toggleMod: () => void;
  toggleBookmark: (surah: number, ayat: number) => void;
  isBookmarked: (surah: number, ayat: number) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const initialProgress: UserProgress = {
  nama: null,
  role: null,
  modulSiap: [],
  kuizSejarah: [],
  mod: "terang",
  streak: { hari: 0, tarikhTerakhir: "" },
  bookmarks: [],
};

export function Providers({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Load + update streak pada hydrate
    const p = updateStreak();
    setProgress(p);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (progress.mod === "gelap") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [progress.mod, hydrated]);

  const setupProfile = useCallback((nama: string, role: UserRole) => {
    setProgress(saveNamaRole(nama, role));
  }, []);

  const setNama = useCallback((nama: string) => {
    setProgress(saveNama(nama));
  }, []);

  const tandaSiap = useCallback((id: ModuleId) => {
    setProgress(tandaModulSiap(id));
  }, []);

  const rekodMarkah = useCallback((r: KuizResult) => {
    setProgress(rekodKuiz(r));
  }, []);

  const toggleMod = useCallback(() => {
    setProgress((p) => {
      const next = p.mod === "terang" ? "gelap" : "terang";
      return saveMod(next);
    });
  }, []);

  const toggleBookmark = useCallback((surah: number, ayat: number) => {
    setProgress(toggleBookmarkStorage(surah, ayat));
  }, []);

  const isBookmarked = useCallback(
    (surah: number, ayat: number): boolean => {
      return progress.bookmarks.some((b) => b.surah === surah && b.ayat === ayat);
    },
    [progress.bookmarks]
  );

  return (
    <AppContext.Provider
      value={{
        progress, hydrated,
        setupProfile, setNama, tandaSiap, rekodMarkah, toggleMod,
        toggleBookmark, isBookmarked,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp() perlu digunakan dalam <Providers>");
  return ctx;
}
