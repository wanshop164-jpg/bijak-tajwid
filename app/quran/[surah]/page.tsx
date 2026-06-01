import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SurahViewer } from "@/components/SurahViewer";
import { SURAH_LIST } from "@/lib/quran-api";

interface PageProps {
  params: { surah: string };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const nombor = Number(params.surah);
  const meta = SURAH_LIST.find((s) => s.nombor === nombor);
  const namaLatin = meta?.namaLatin ?? `Surah ${nombor}`;
  return {
    title: `${namaLatin} · Bijak Tajwid`,
    description: `Baca Surah ${namaLatin} dengan teks Uthmani, warna tajwid, dan audio bacaan.`,
  };
}

// Generate static params untuk surah dalam senarai (untuk static export)
export function generateStaticParams() {
  return SURAH_LIST.map((s) => ({ surah: String(s.nombor) }));
}

export default function SurahPage({ params }: PageProps) {
  const nombor = Number(params.surah);
  if (!Number.isInteger(nombor) || nombor < 1 || nombor > 114) {
    notFound();
  }
  return <SurahViewer surahNombor={nombor} />;
}
