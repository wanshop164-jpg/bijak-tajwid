import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { MIM_SAKINAH } from "@/lib/data/mim-sakinah";

export const metadata: Metadata = {
  title: "Hukum Mim Sakinah · Bijak Tajwid",
  description: "Belajar 3 hukum Mim mati: Ikhfa' Syafawi, Idgham Mimi, Izhar Syafawi.",
};

export default function MimSakinahPage() {
  return (
    <LearningSection
      tajuk="Hukum Mim Sakinah"
      sari="Tiga hukum bagi Mim mati (مْ) — semuanya keluar dari dua bibir"
      data={MIM_SAKINAH}
      moduleId="mim"
    />
  );
}
