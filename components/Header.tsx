"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Bookmark, Settings, Award } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useApp } from "./Providers";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { progress, hydrated } = useApp();

  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-md"
      style={{ background: "rgba(247,251,248,0.85)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 dark:bg-stone-900/85">
        <Link href="/" className="group flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-md shadow-emerald-200 transition-transform group-hover:scale-105 dark:shadow-emerald-950">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="text-left min-w-0">
            <div className="flex items-center gap-2 text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
              <span className="truncate">Bijak Tajwid</span>
              <span className="hidden rounded-md bg-emerald-700/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200 sm:inline">
                SAS
              </span>
            </div>
            <div className="truncate text-xs text-emerald-700/70 dark:text-emerald-300/70">
              Sekolah Sultan Alam Shah · Hafs
            </div>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          {hydrated && progress.bookmarks.length > 0 && (
            <Link
              href="/bookmark"
              className="hidden h-9 items-center gap-1 rounded-full bg-white/80 px-2.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200 hover:bg-amber-50 dark:bg-stone-800/80 dark:text-amber-300 dark:ring-amber-800 sm:inline-flex"
              aria-label="Ayat ditanda"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {progress.bookmarks.length}
            </Link>
          )}
          <Link
            href="/lencana"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/80 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-50 dark:bg-stone-800/80 dark:text-amber-300 dark:ring-amber-800 sm:inline-flex"
            aria-label="Lencana"
          >
            <Award className="h-4 w-4" />
          </Link>
          <Link
            href="/tetapan"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50 dark:bg-stone-800/80 dark:text-emerald-200 dark:ring-stone-700"
            aria-label="Tetapan"
          >
            <Settings className="h-4 w-4" />
          </Link>
          {!isHome && (
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50 dark:bg-stone-800/80 dark:text-emerald-200 dark:ring-stone-700"
              aria-label="Halaman utama"
            >
              <Home className="h-4 w-4" />
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
