"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  Lightbulb,
  Home,
  Shuffle,
} from "lucide-react";
import { QUIZ, filterQuiz, shuffleQuiz } from "@/lib/data/quiz";
import type { QuizCategory, SoalanKuiz } from "@/lib/types";
import { Arabic } from "./Arabic";
import { CornerMotif } from "./CornerMotif";
import { useApp } from "./Providers";

const KATEGORI: ReadonlyArray<{ readonly id: QuizCategory; readonly label: string }> = [
  { id: "all", label: "Semua" },
  { id: "nun", label: "Nun & Tanwin" },
  { id: "mim", label: "Mim Sakinah" },
  { id: "mad", label: "Mad" },
  { id: "qalqalah", label: "Qalqalah" },
  { id: "ra", label: "Ra" },
  { id: "lam", label: "Lam" },
  { id: "hafs", label: "Hafs Khas" },
];

export function QuizSection() {
  const { rekodMarkah } = useApp();
  const [kategori, setKategori] = useState<QuizCategory>("all");
  const [questions, setQuestions] = useState<SoalanKuiz[]>(() =>
    shuffleQuiz(filterQuiz("all"))
  );
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [savedThisRound, setSavedThisRound] = useState(false);

  const total = questions.length;

  const progress = useMemo(
    () => (total > 0 ? ((idx + (answered ? 1 : 0)) / total) * 100 : 0),
    [idx, answered, total]
  );

  const tukarKategori = (k: QuizCategory): void => {
    const filtered = filterQuiz(k);
    setKategori(k);
    setQuestions(shuffleQuiz(filtered));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setAnswered(false);
    setSavedThisRound(false);
  };

  const reset = (): void => {
    setQuestions(shuffleQuiz(filterQuiz(kategori)));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setAnswered(false);
    setSavedThisRound(false);
  };

  const q = questions[idx];
  if (!q) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 text-center ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <p className="text-stone-600 dark:text-stone-300">
          Tiada soalan untuk kategori ini.
        </p>
        <button
          onClick={() => tukarKategori("all")}
          className="mt-4 rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white dark:bg-emerald-600"
        >
          Kembali ke semua kategori
        </button>
      </div>
    );
  }

  const isLast = idx === total - 1;

  const pick = (i: number): void => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === q.jawapan) setScore((s) => s + 1);
  };

  const next = (): void => {
    if (isLast) {
      // Rekod markah sekali sahaja
      if (!savedThisRound) {
        const finalScore = score + (selected === q.jawapan ? 0 : 0); // score sudah dikemaskini di pick
        rekodMarkah({
          tarikh: new Date().toISOString(),
          markah: finalScore,
          jumlah: total,
          kategori,
        });
        setSavedThisRound(true);
      }
      setDone(true);
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  if (done) {
    const percent = Math.round((score / total) * 100);
    const remark =
      percent >= 80
        ? {
            label: "Cemerlang!",
            msg: "Sangat bagus — anda menguasai topik ini dengan baik.",
          }
        : percent >= 50
        ? {
            label: "Bagus!",
            msg: "Anda di landasan yang betul — ulang kaji modul untuk markah lebih tinggi.",
          }
        : {
            label: "Teruskan berusaha",
            msg: "Jangan putus asa — kembali ke modul pembelajaran dan cuba lagi.",
          };

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
          <div className="relative bg-gradient-to-br from-emerald-700 to-teal-700 px-8 py-10 text-center text-white">
            <CornerMotif className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-white/10" />
            <Trophy className="mx-auto mb-3 h-12 w-12" />
            <div className="text-sm uppercase tracking-wider text-emerald-100/90">
              Markah Anda
            </div>
            <div className="my-2 text-6xl font-bold">
              {score}
              <span className="text-3xl text-emerald-200/70">/{total}</span>
            </div>
            <div className="text-xl font-semibold">{remark.label}</div>
            <div className="mt-1 text-sm text-emerald-50/90">{remark.msg}</div>
          </div>
          <div className="space-y-3 p-6">
            <button
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              <RotateCcw className="h-4 w-4" />
              Cuba Lagi (soalan dirawak)
            </button>
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-stone-700 ring-1 ring-stone-200 transition hover:bg-stone-50 dark:bg-stone-700 dark:text-stone-100 dark:ring-stone-600 dark:hover:bg-stone-600"
            >
              <Home className="h-4 w-4" />
              Kembali ke Halaman Utama
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-1">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70 dark:hover:text-emerald-200"
        >
          <ChevronLeft className="h-4 w-4" />
          Halaman utama
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:text-4xl">
          Kuiz Tajwid
        </h1>
        <p className="text-emerald-700/70 dark:text-emerald-300/70">
          Pilih kategori, jawab, dan dapat maklum balas serta-merta.
        </p>
      </div>

      {/* Kategori */}
      <div className="flex flex-wrap gap-2">
        {KATEGORI.map((k) => {
          const isActive = k.id === kategori;
          return (
            <button
              key={k.id}
              onClick={() => tukarKategori(k.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition ${
                isActive
                  ? "bg-stone-900 text-white ring-stone-900 dark:bg-emerald-500 dark:ring-emerald-500"
                  : "bg-white text-stone-700 ring-stone-200 hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-300 dark:ring-stone-700 dark:hover:bg-stone-700"
              }`}
            >
              {k.label}
            </button>
          );
        })}
        <button
          onClick={() => tukarKategori(kategori)}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800"
          title="Rawakkan soalan semula"
        >
          <Shuffle className="h-3 w-3" />
          Rawak
        </button>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-stone-600 dark:text-stone-300">
          <span>
            Soalan {idx + 1} dari {total}
          </span>
          <span>Markah: {score}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <article className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="space-y-5 p-6 sm:p-8">
          <h2 className="text-lg font-bold leading-relaxed text-stone-800 dark:text-stone-100">
            {q.soalan}
          </h2>

          {q.arab !== "—" && (
            <div className="rounded-2xl bg-emerald-50 px-5 py-6 text-right ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
              <Arabic size="3xl" className="text-emerald-900 dark:text-emerald-100">
                {q.arab}
              </Arabic>
            </div>
          )}

          <div className="space-y-2.5">
            {q.pilihan.map((p, i) => {
              const isCorrect = i === q.jawapan;
              const isSelected = i === selected;
              let style =
                "bg-white text-stone-700 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900/50 dark:text-stone-200 dark:ring-stone-700 dark:hover:bg-stone-700";
              if (answered) {
                if (isCorrect)
                  style =
                    "bg-emerald-50 text-emerald-900 ring-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-100 dark:ring-emerald-700";
                else if (isSelected)
                  style =
                    "bg-rose-50 text-rose-900 ring-rose-300 dark:bg-rose-950/40 dark:text-rose-100 dark:ring-rose-700";
                else
                  style =
                    "bg-white text-stone-400 ring-stone-200 dark:bg-stone-900/50 dark:text-stone-500 dark:ring-stone-700";
              }
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={answered}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-left text-sm font-medium ring-1 transition ${style}`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        answered && isCorrect
                          ? "bg-emerald-600 text-white"
                          : answered && isSelected
                          ? "bg-rose-600 text-white"
                          : "bg-stone-100 text-stone-600 dark:bg-stone-700 dark:text-stone-300"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    {p}
                  </span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {answered && (
            <div
              className={`rounded-2xl p-5 ring-1 ${
                selected === q.jawapan
                  ? "bg-emerald-50 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800"
                  : "bg-amber-50 ring-amber-200 dark:bg-amber-950/30 dark:ring-amber-800"
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                {selected === q.jawapan ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-300" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200">
                      Betul!
                    </span>
                  </>
                ) : (
                  <>
                    <Lightbulb className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">
                      Penjelasan
                    </span>
                  </>
                )}
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  selected === q.jawapan
                    ? "text-emerald-900/80 dark:text-emerald-100/90"
                    : "text-amber-900/80 dark:text-amber-100/90"
                }`}
              >
                {q.penerangan}
              </p>
            </div>
          )}

          {answered && (
            <button
              onClick={next}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              {isLast ? "Lihat Markah Akhir" : "Soalan Seterusnya"}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </article>

      {/* Total available */}
      <div className="text-center text-xs text-stone-500 dark:text-stone-400">
        {QUIZ.length} soalan tersedia dalam semua kategori
      </div>
    </div>
  );
}
