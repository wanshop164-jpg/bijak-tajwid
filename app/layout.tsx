import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bijak Tajwid · Hafs 'an 'Asim",
  description:
    "Aplikasi pembelajaran tajwid interaktif untuk pelajar baharu — Riwayat Hafs 'an 'Asim, Tariq Shatibiyyah. 7 modul, audio sebenar, kuiz dengan kategori.",
  keywords: ["tajwid", "hafs", "asim", "shatibiyyah", "al-quran", "belajar", "malay", "qalqalah", "ra", "lam"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms" className={`${jakarta.variable} ${amiri.variable}`}>
      <body className="min-h-screen font-sans antialiased dark:bg-stone-900">
        <Providers>
          <Header />
          <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
