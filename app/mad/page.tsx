import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { MAD } from "@/lib/data/mad";

export const metadata: Metadata = {
  title: "Hukum Mad · Bijak Tajwid",
  description: "Belajar Mad Asli & 4 hukum Mad Far'i utama.",
};

export default function MadPage() {
  return (
    <LearningSection
      tajuk="Hukum Mad (Panjang)"
      sari="Mad Asli dan empat hukum Mad Far'i yang paling kerap ditemui"
      data={MAD}
      moduleId="mad"
    />
  );
}
