import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { LAM_JALALAH } from "@/lib/data/lam-jalalah";
export const metadata: Metadata = { title: "Lam Jalalah · Bijak Tajwid", description: "Hukum Lam pada lafaz Allah - Taghliz dan Tarqiq." };
export default function Page() {
  return <LearningSection tajuk="Hukum Lam Jalalah" sari="Lam pada lafaz Al-Jalalah (Allah) — bila tebal, bila nipis" data={LAM_JALALAH} moduleId="lam-jalalah" />;
}
