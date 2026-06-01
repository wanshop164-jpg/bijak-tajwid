import type { Warna } from "./types";

export interface WarnaSet {
  readonly bg: string;
  readonly text: string;
  readonly ring: string;
  readonly dot: string;
}

export const warnaMap: Readonly<Record<Warna, WarnaSet>> = {
  emerald: {
    bg: "bg-emerald-100 dark:bg-emerald-950/40",
    text: "text-emerald-800 dark:text-emerald-200",
    ring: "ring-emerald-200 dark:ring-emerald-800",
    dot: "bg-emerald-500",
  },
  amber: {
    bg: "bg-amber-100 dark:bg-amber-950/40",
    text: "text-amber-800 dark:text-amber-200",
    ring: "ring-amber-200 dark:ring-amber-800",
    dot: "bg-amber-500",
  },
  rose: {
    bg: "bg-rose-100 dark:bg-rose-950/40",
    text: "text-rose-800 dark:text-rose-200",
    ring: "ring-rose-200 dark:ring-rose-800",
    dot: "bg-rose-500",
  },
  teal: {
    bg: "bg-teal-100 dark:bg-teal-950/40",
    text: "text-teal-800 dark:text-teal-200",
    ring: "ring-teal-200 dark:ring-teal-800",
    dot: "bg-teal-500",
  },
  violet: {
    bg: "bg-violet-100 dark:bg-violet-950/40",
    text: "text-violet-800 dark:text-violet-200",
    ring: "ring-violet-200 dark:ring-violet-800",
    dot: "bg-violet-500",
  },
  sky: {
    bg: "bg-sky-100 dark:bg-sky-950/40",
    text: "text-sky-800 dark:text-sky-200",
    ring: "ring-sky-200 dark:ring-sky-800",
    dot: "bg-sky-500",
  },
};
