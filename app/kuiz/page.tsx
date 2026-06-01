import type { Metadata } from "next";
import { QuizSection } from "@/components/QuizSection";

export const metadata: Metadata = {
  title: "Kuiz Tajwid · Bijak Tajwid",
  description:
    "Uji kefahaman anda dengan 8 soalan interaktif berkenaan hukum tajwid Hafs 'an 'Asim.",
};

export default function KuizPage() {
  return <QuizSection />;
}
