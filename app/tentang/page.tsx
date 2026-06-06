import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, BookOpen, Heart, Github, Trophy, GraduationCap, Mail } from "lucide-react";
import { Arabic } from "@/components/Arabic";

export const metadata: Metadata = {
  title: "Tentang · Bijak Tajwid SAS",
  description: "Maklumat tentang aplikasi Bijak Tajwid SAS dan Sekolah Sultan Alam Shah.",
};

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-emerald-700/70 hover:text-emerald-800 dark:text-emerald-300/70">
        <ChevronLeft className="h-4 w-4" />
        Halaman utama
      </Link>

      <div className="overflow-hidden rounded-3xl shadow-xl">
        <div className="relative h-48 sm:h-64">
          <Image
            src="/sas-school.jpg"
            alt="Sekolah Sultan Alam Shah"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="text-xs uppercase tracking-widest opacity-90">Since 1963</div>
            <h1 className="text-3xl font-bold tracking-tight">Sekolah Sultan Alam Shah</h1>
            <div className="mt-1 text-sm italic opacity-90">Cita · Usaha · Jaya</div>
          </div>
        </div>
      </div>

      <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">Tentang Bijak Tajwid</h2>
        </div>
        <p className="leading-relaxed text-stone-700 dark:text-stone-200">
          <strong>Bijak Tajwid SAS</strong> ialah aplikasi pembelajaran tajwid al-Quran interaktif
          yang direka khas untuk pelajar dan cikgu Sekolah Sultan Alam Shah. Ia merangkumi 13 modul
          tajwid lengkap mengikut <strong>Riwayat Hafs &apos;an &apos;Asim</strong> menerusi Tariq Shatibiyyah.
        </p>
        <p className="mt-3 leading-relaxed text-stone-700 dark:text-stone-200">
          Aplikasi ini disediakan sebagai bantuan pembelajaran sahaja. Untuk menguasai bacaan
          al-Quran yang sahih, talaqqi dan musyafahah dengan guru bertauliah adalah <strong>wajib</strong>.
        </p>
      </article>

      <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="mb-3 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">Ciri-ciri Utama</h2>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            "13 modul tajwid lengkap",
            "Bacaan al-Quran Rasm Uthmani",
            "Audio Sheikh Husary setiap ayat",
            "Game Tajwid Rush interaktif",
            "Kuiz 25 soalan berkategori",
            "Sistem lencana pencapaian",
            "Mod gelap untuk waktu malam",
            "Penjejakan streak harian",
            "Tanda ayat kegemaran",
            "PWA — boleh dipasang seperti app",
          ].map((c, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-200">
              <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              {c}
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="mb-3 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-violet-700 dark:text-violet-300" />
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">Rujukan Utama</h2>
        </div>
        <div className="space-y-3 text-sm text-stone-700 dark:text-stone-200">
          <p className="leading-relaxed">
            Kandungan modul disusun berasaskan{" "}
            <em>&quot;Nota Ringkasan Asas Tajwid Al-Quran Rasm &apos;Uthmani Riwayat Hafs Imam &apos;Asim&quot;</em>
          </p>
          <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/30">
            <div className="font-bold text-emerald-900 dark:text-emerald-100">Fatehah Learning Centre</div>
            <div className="text-xs text-emerald-700 dark:text-emerald-300">27-2, Jalan Wangsa Delima 2A, Syeksen 5 Wangsa Maju, 53300 Kuala Lumpur</div>
            <div className="mt-2 text-xs">
              <div><strong>Disusun oleh:</strong> Ahmad Fitri Bin Mat Rusop</div>
              <div><strong>Disemak oleh:</strong> Mohd Izwan Bin Ahmad</div>
            </div>
          </div>
          <p className="text-xs italic text-stone-500 dark:text-stone-400">
            Sumber audio: everyayah.com (Sheikh Mahmoud Khalil Al-Husary, 128kbps).<br />
            Sumber teks Uthmani: api.alquran.cloud (Mushaf Madinah).
          </p>
        </div>
      </article>

      <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700">
        <div className="mb-3 flex items-center gap-2">
          <Heart className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">Doa</h2>
        </div>
        <div className="rounded-xl bg-emerald-50 p-5 text-center dark:bg-emerald-950/30">
          <Arabic size="xl">رَبِّ زِدْنِي عِلْمًا</Arabic>
          <div className="mt-2 text-sm italic text-stone-600 dark:text-stone-300">
            &quot;Wahai Tuhanku, tambahkanlah ilmuku.&quot;
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">Surah Taha: 114</div>
        </div>
      </article>

      <div className="text-center text-xs text-stone-500 dark:text-stone-400">
        Versi 1.0 · Dibina dengan ❤️ untuk SAS
      </div>
    </div>
  );
}
