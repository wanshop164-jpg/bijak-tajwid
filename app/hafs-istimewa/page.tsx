import type { Metadata } from "next";
import { HafsSection } from "@/components/HafsSection";

export const metadata: Metadata = {
  title: "Keistimewaan Hafs 'an 'Asim · Bijak Tajwid",
  description:
    "Empat tempat unik dalam al-Quran mengikut Riwayat Hafs: Imalah (Hud:41), Isymam (Yusuf:11), Tashil (Fussilat:44), dan Naql (Al-Hujurat:11).",
};

export default function HafsIstimewaPage() {
  return <HafsSection />;
}
