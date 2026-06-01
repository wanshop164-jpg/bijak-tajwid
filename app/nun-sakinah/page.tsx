import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { NUN_SAKINAH } from "@/lib/data/nun-sakinah";

export const metadata: Metadata = {
  title: "Hukum Nun Sakinah & Tanwin · Bijak Tajwid",
  description: "Belajar 4 hukum: Izhar, Idgham, Iqlab, Ikhfa' Haqiqi.",
};

export default function NunSakinahPage() {
  return (
    <LearningSection
      tajuk="Hukum Nun Sakinah & Tanwin"
      sari="Empat hukum asas bagi Nun mati (نْ) dan Tanwin (ـً ـٍ ـٌ)"
      data={NUN_SAKINAH}
      moduleId="nun"
    />
  );
}
