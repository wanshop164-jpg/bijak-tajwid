"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

const DISMISSED_KEY = "bijak-tajwid:pwa-dismissed";

export function PWAInstaller() {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Daftar service worker
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .catch(() => {
            // SW gagal daftar — abaikan, app masih berfungsi
          });
      });
    }

    // Listener untuk install prompt
    const handler = (e: Event): void => {
      e.preventDefault();
      const ev = e as BeforeInstallPromptEvent;
      setPrompt(ev);
      // Hanya papar kalau belum di-dismiss
      try {
        const dismissed = localStorage.getItem(DISMISSED_KEY);
        if (!dismissed) setShow(true);
      } catch {
        setShow(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const install = async (): Promise<void> => {
    if (!prompt) return;
    await prompt.prompt();
    const result = await prompt.userChoice;
    if (result.outcome === "accepted") {
      setShow(false);
    }
  };

  const tutup = (): void => {
    setShow(false);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {}
  };

  if (!show || !prompt) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-2xl bg-emerald-600 p-4 text-white shadow-2xl sm:inset-x-auto sm:right-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
          <Download className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold">Pasang Bijak Tajwid SAS</div>
          <div className="mt-0.5 text-xs text-white/90">
            Pasang di telefon untuk akses pantas dan boleh guna luar talian!
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={install}
              className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
            >
              Pasang
            </button>
            <button
              onClick={tutup}
              className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium hover:bg-white/30"
            >
              Nanti
            </button>
          </div>
        </div>
        <button
          onClick={tutup}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
          aria-label="Tutup"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
