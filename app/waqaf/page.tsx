import type { Metadata } from "next";
import { WaqafPageClient } from "@/components/WaqafPageClient";
export const metadata: Metadata = { title: "Tanda Waqaf · Bijak Tajwid", description: "6 tanda waqaf dalam mushaf al-Quran." };
export default function Page() { return <WaqafPageClient />; }
