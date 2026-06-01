"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-md"
      style={{ background: "rgba(247,251,248,0.85)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 dark:bg-stone-900/85">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-md shadow-emerald-200 transition-transform group-hover:scale-105 dark:shadow-emerald-950">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="text-left">
            <div className="text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-100">
              Bijak Tajwid
            </div>
            <div className="text-xs text-emerald-700/70 dark:text-emerald-300/70">
              Hafs &apos;an &apos;Asim · Tariq Shatibiyyah
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {!isHome && (
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200 transition hover:bg-emerald-50 dark:bg-stone-800/80 dark:text-emerald-200 dark:ring-stone-700 dark:hover:bg-stone-800"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Utama</span>
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
