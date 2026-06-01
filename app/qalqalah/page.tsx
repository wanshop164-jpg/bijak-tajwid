import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { QALQALAH } from "@/lib/data/qalqalah";

export const metadata: Metadata = {
  title: "Hukum Qalqalah · Bijak Tajwid",
  description: "Belajar Qalqalah Sughra, Kubra, dan Akbar — pantulan 5 huruf قطب جد.",
};

export default function QalqalahPage() {
  return (
    <LearningSection
      tajuk="Hukum Qalqalah (Pantulan)"
      sari="Pantulan ringan, sederhana, dan kuat bagi huruf ق ط ب ج د"
      data={QALQALAH}
      moduleId="qalqalah"
    />
  );
}
