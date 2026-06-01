"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { KuizResult, ModuleId, UserProgress } from "@/lib/types";
import {
  loadProgress,
  rekodKuiz,
  setMod as saveMod,
  setNama as saveNama,
  tandaModulSiap,
} from "@/lib/storage";

interface AppContextValue {
  progress: UserProgress;
  hydrated: boolean;
  setNama: (nama: string) => void;
  tandaSiap: (id: ModuleId) => void;
  rekodMarkah: (r: KuizResult) => void;
  toggleMod: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const initialProgress: UserProgress = {
  nama: null,
  modulSiap: [],
  kuizSejarah: [],
  mod: "terang",
};

export function Providers({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);
  const [hydrated, setHydrated] = useState(false);

  // Muat data dari localStorage selepas mount (elak SSR mismatch)
  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setHydrated(true);
  }, []);

  // Sync class 'dark' pada <html>
  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (progress.mod === "gelap") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [progress.mod, hydrated]);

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

  return (
    <AppContext.Provider
      value={{ progress, hydrated, setNama, tandaSiap, rekodMarkah, toggleMod }}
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
