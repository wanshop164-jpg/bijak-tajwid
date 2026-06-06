import type { Metadata } from "next";
import { IltiqaPageClient } from "@/components/IltiqaPageClient";
export const metadata: Metadata = { title: "Iltiqa Sakinain · Bijak Tajwid", description: "Nun Al-Wiqayah — pertemuan dua sukun." };
export default function Page() { return <IltiqaPageClient />; }
