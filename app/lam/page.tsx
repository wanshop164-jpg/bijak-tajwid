import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { LAM } from "@/lib/data/lam";

export const metadata: Metadata = {
  title: "Lam Syamsiah & Qamariah · Bijak Tajwid",
  description: "Bila Lam dalam 'الـ' dibaca jelas vs disenyapkan & digandakan.",
};

export default function LamPage() {
  return (
    <LearningSection
      tajuk="Lam Syamsiah & Qamariah"
      sari="Lam pada 'الـ' — dibaca jelas (qamariah) atau disenyapkan & digandakan (syamsiah)"
      data={LAM}
      moduleId="alif-lam"
    />
  );
}
