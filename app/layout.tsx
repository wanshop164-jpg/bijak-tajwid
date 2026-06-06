import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { SetupProfileModal } from "@/components/SetupProfileModal";
import { PWAInstaller } from "@/components/PWAInstaller";
import { AchievementToast } from "@/components/AchievementToast";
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

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Bijak Tajwid SAS · Sekolah Sultan Alam Shah",
  description:
    "Aplikasi pembelajaran tajwid interaktif untuk pelajar dan cikgu Sekolah Sultan Alam Shah — Riwayat Hafs 'an 'Asim, Tariq Shatibiyyah.",
  keywords: ["tajwid", "hafs", "asim", "al-quran", "SAS", "sultan alam shah", "PWA"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Bijak Tajwid SAS",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms" className={`${jakarta.variable} ${amiri.variable}`}>
      <body className="min-h-screen font-sans antialiased dark:bg-stone-900">
        <Providers>
          <SetupProfileModal />
          <AchievementToast />
          <PWAInstaller />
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
