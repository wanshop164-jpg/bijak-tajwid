"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { GameTahap } from "@/lib/data/game-questions";
import { GameMenu } from "./GameMenu";
import { GamePlay, type GameHasil } from "./GamePlay";
import { GameOver } from "./GameOver";

type Layar = "menu" | "main" | "tamat";

export function GameContainer() {
  const [layar, setLayar] = useState<Layar>("menu");
  const [tahap, setTahap] = useState<GameTahap>(1);
  const [hasil, setHasil] = useState<GameHasil | null>(null);

  const mulaPermainan = (t: GameTahap): void => {
    setTahap(t);
    setLayar("main");
  };

  const tamatkan = (h: GameHasil): void => {
    setHasil(h);
    setLayar("tamat");
  };

  const mainSemula = (): void => {
    setHasil(null);
    setLayar("main");
  };

  const kembaliKeMenu = (): void => {
    setHasil(null);
    setLayar("menu");
  };

  return (
    <div className="space-y-4">
      {layar === "menu" && (
        <>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70"
          >
            <ChevronLeft className="h-4 w-4" />
            Halaman utama
          </Link>
          <GameMenu onMula={mulaPermainan} />
        </>
      )}

      {layar === "main" && <GamePlay tahap={tahap} onSelesai={tamatkan} />}

      {layar === "tamat" && hasil && (
        <GameOver hasil={hasil} onMainSemula={mainSemula} onKembali={kembaliKeMenu} />
      )}
    </div>
  );
}
