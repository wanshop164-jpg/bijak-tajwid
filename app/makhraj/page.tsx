import type { Metadata } from "next";
import { MakhrajPageClient } from "@/components/MakhrajPageClient";

export const metadata: Metadata = {
  title: "Makhraj Huruf · Bijak Tajwid",
  description: "5 tempat keluar huruf hijaiyyah — Al-Halq, Al-Lisan, As-Syafatain, Al-Jauf, Al-Khaisyum.",
};

export default function Page() {
  return <MakhrajPageClient />;
}
