import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { RA } from "@/lib/data/ra";

export const metadata: Metadata = {
  title: "Hukum Ra · Bijak Tajwid",
  description: "Bila Ra dibaca tebal (tafkhim) dan bila dibaca nipis (tarqiq).",
};

export default function RaPage() {
  return (
    <LearningSection
      tajuk="Hukum Ra"
      sari="Tebal (tafkhim), nipis (tarqiq), atau dua wajah (jawazul wajhayn)"
      data={RA}
      moduleId="ra"
    />
  );
}
