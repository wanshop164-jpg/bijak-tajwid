"use client";

import { Moon, Sun } from "lucide-react";
import { useApp } from "./Providers";

export function ThemeToggle() {
  const { progress, toggleMod, hydrated } = useApp();
  const gelap = progress.mod === "gelap";

  // Elak hydration mismatch — icon stabil sebelum hydrated
  if (!hydrated) {
    return (
      <div className="h-9 w-9 rounded-full bg-white/80 ring-1 ring-emerald-200 dark:bg-stone-800/80 dark:ring-stone-700" />
    );
  }

  return (
    <button
      onClick={toggleMod}
      aria-label={gelap ? "Tukar ke mod terang" : "Tukar ke mod gelap"}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-emerald-800 ring-1 ring-emerald-200 transition hover:bg-emerald-50 dark:bg-stone-800/80 dark:text-emerald-200 dark:ring-stone-700 dark:hover:bg-stone-800"
    >
      {gelap ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
