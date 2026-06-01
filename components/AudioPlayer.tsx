"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Loader2 } from "lucide-react";

interface AudioPlayerProps {
  src: string;
  label?: string;
}

export function AudioPlayer({ src, label = "Dengar bacaan" }: AudioPlayerProps) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [main, setMain] = useState<"idle" | "loading" | "playing">("idle");

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;

    const onPlay = (): void => setMain("playing");
    const onPause = (): void => setMain("idle");
    const onEnded = (): void => setMain("idle");
    const onWaiting = (): void => setMain("loading");
    const onPlaying = (): void => setMain("playing");
    const onError = (): void => setMain("idle");

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const toggle = (): void => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) {
      setMain("loading");
      void audio.play().catch(() => setMain("idle"));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={toggle}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md transition hover:scale-105 hover:bg-emerald-700 disabled:opacity-50"
        aria-label={main === "playing" ? "Jeda audio" : "Main audio"}
        type="button"
      >
        {main === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : main === "playing" ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="ml-0.5 h-4 w-4" />
        )}
      </button>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-stone-700 dark:text-stone-200">
          {label}
        </span>
        <span className="text-[11px] text-stone-500 dark:text-stone-400">
          Sheikh Mahmoud Khalil Al-Husary
        </span>
      </div>
      <audio ref={ref} src={src} preload="none" />
    </div>
  );
}
