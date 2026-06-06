import type { Metadata } from "next";
import { LearningSection } from "@/components/LearningSection";
import { JENIS_IDGHAM } from "@/lib/data/jenis-idgham";
export const metadata: Metadata = { title: "Jenis-jenis Idgham · Bijak Tajwid", description: "Mutamasilain, Mutajanisain, Mutaqoribain." };
export default function Page() {
  return <LearningSection tajuk="Jenis-jenis Idgham" sari="3 jenis idgham antara huruf yang sama atau hampir sama makhraj" data={JENIS_IDGHAM} moduleId="jenis-idgham" />;
}
