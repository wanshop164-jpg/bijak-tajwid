import type { Metadata } from "next";
import { GameContainer } from "@/components/game/GameContainer";

export const metadata: Metadata = {
  title: "Tajwid Rush · Bijak Tajwid SAS",
  description: "Game tajwid pantas — uji kefahaman anda dengan masa pantas, sistem nyawa, dan kombo.",
};

export default function GamePage() {
  return <GameContainer />;
}
