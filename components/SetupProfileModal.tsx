"use client";

import { useState } from "react";
import { GraduationCap, User, ChevronRight, BookOpen } from "lucide-react";
import { useApp } from "./Providers";
import type { UserRole } from "@/lib/types";

export function SetupProfileModal() {
  const { progress, hydrated, setupProfile } = useApp();
  const [step, setStep] = useState<"role" | "nama">("role");
  const [role, setRole] = useState<UserRole>(null);
  const [nama, setNama] = useState("");

  // Hanya papar jika user belum setup
  if (!hydrated) return null;
  if (progress.role !== null) return null;

  const submit = (): void => {
    if (!role || !nama.trim()) return;
    setupProfile(nama, role);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      {/* Background imej sekolah */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url(/sas-school.jpg)" }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-emerald-200 dark:bg-stone-800 dark:ring-stone-700">
        {/* Header dengan logo */}
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-700 to-teal-700 px-6 py-7 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-100/90">
                Sekolah Sultan Alam Shah
              </div>
              <div className="text-xl font-bold tracking-tight">Bijak Tajwid</div>
            </div>
          </div>
        </div>

        {step === "role" && (
          <div className="space-y-5 p-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
                Selamat datang!
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
                Sila pilih peranan anda untuk pengalaman yang lebih sesuai
              </p>
            </div>

            <div className="grid gap-3">
              <button
                onClick={() => setRole("cikgu")}
                className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left ring-1 transition ${
                  role === "cikgu"
                    ? "bg-emerald-50 ring-emerald-400 dark:bg-emerald-950/40 dark:ring-emerald-500"
                    : "bg-white ring-stone-200 hover:bg-stone-50 dark:bg-stone-900/50 dark:ring-stone-700 dark:hover:bg-stone-800"
                }`}
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  role === "cikgu"
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                }`}>
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-stone-800 dark:text-stone-100">Saya Cikgu</div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Akses penuh + cadangan untuk mengajar pelajar
                  </div>
                </div>
              </button>

              <button
                onClick={() => setRole("pelajar")}
                className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left ring-1 transition ${
                  role === "pelajar"
                    ? "bg-amber-50 ring-amber-400 dark:bg-amber-950/40 dark:ring-amber-500"
                    : "bg-white ring-stone-200 hover:bg-stone-50 dark:bg-stone-900/50 dark:ring-stone-700 dark:hover:bg-stone-800"
                }`}
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  role === "pelajar"
                    ? "bg-amber-600 text-white"
                    : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                }`}>
                  <User className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-stone-800 dark:text-stone-100">Saya Pelajar</div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Belajar tajwid dengan urutan dicadangkan
                  </div>
                </div>
              </button>
            </div>

            <button
              onClick={() => setStep("nama")}
              disabled={!role}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              Teruskan
              <ChevronRight className="h-4 w-4" />
            </button>

            <p className="text-center text-[10px] text-stone-400 dark:text-stone-500">
              Pilihan disimpan di pelayar anda — boleh ubah bila-bila masa
            </p>
          </div>
        )}

        {step === "nama" && (
          <div className="space-y-5 p-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
                Siapa nama anda?
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
                Supaya kami boleh sapa anda dengan mesra
              </p>
            </div>

            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && nama.trim()) submit();
              }}
              placeholder={role === "cikgu" ? "Cth: Ustaz Ahmad" : "Cth: Aiman"}
              autoFocus
              maxLength={30}
              className="w-full rounded-xl bg-stone-50 px-4 py-3 text-base font-medium text-stone-800 ring-1 ring-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-stone-900 dark:text-stone-100 dark:ring-stone-700"
            />

            <div className="flex gap-2">
              <button
                onClick={() => setStep("role")}
                className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-stone-700 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-700 dark:text-stone-200 dark:ring-stone-600"
              >
                Kembali
              </button>
              <button
                onClick={submit}
                disabled={!nama.trim()}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-700"
              >
                Mula belajar
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
