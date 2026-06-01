# 🕌 Bijak Tajwid — Edisi Lengkap

Aplikasi web interaktif untuk pelajar baharu belajar **Tajwid al-Quran** mengikut Riwayat **Hafs 'an 'Asim** (Tariq Shatibiyyah). Versi penuh dengan audio sebenar, mod gelap, dan penjejakan kemajuan.

> Dibina dengan **Next.js 14 (App Router)**, **TypeScript** strict, dan **Tailwind CSS**.

---

## ✨ Ciri-ciri Lengkap

### 📚 Tujuh Modul Pembelajaran
- **Nun Sakinah & Tanwin** — 4 hukum (Izhar, Idgham, Iqlab, Ikhfa')
- **Mim Sakinah** — 3 hukum (Ikhfa' Syafawi, Idgham Mimi, Izhar Syafawi)
- **Hukum Mad** — 5 jenis (Asli, Wajib, Jaiz, 'Aridh, Lazim)
- **Qalqalah** — 3 tahap (Sughra, Kubra, Akbar) 🆕
- **Hukum Ra** — Tafkhim, Tarqiq, Jawazul Wajhayn 🆕
- **Lam Syamsiah & Qamariah** 🆕
- **Keistimewaan Hafs** — Imalah, Isymam, Tashil, Naql

### 🎯 Kuiz Interaktif Diperluas
- **25 soalan** merangkumi semua topik
- **8 kategori** boleh ditapis
- **Rawak setiap pusingan** — pengalaman segar setiap kali
- Maklum balas pendidikan serta-merta untuk setiap jawapan
- **Markah disimpan** dalam pelayar (10 sesi terakhir)

### 🔊 Audio Sebenar
- Bacaan **Sheikh Mahmoud Khalil Al-Husary** (sumber: everyayah.com)
- Tersedia untuk setiap ayat dalam modul Hafs Istimewa
- Butang main/jeda mudah dengan penunjuk status

### 🌙 Mod Gelap
- Togol di *header* — beralih dengan satu klik
- Pilihan disimpan dalam pelayar
- Reka bentuk dioptimumkan untuk kedua-dua mod

### 📊 Penjejakan Kemajuan
- Masukkan **nama anda** — disapa dengan sapaan mengikut waktu
- **Tanda modul siap** — lihat kemajuan di kad dashboard
- **Sejarah markah kuiz** — markah tertinggi dipaparkan
- Semua data disimpan secara peribadi dalam pelayar anda (localStorage)

### 🎨 Reka Bentuk Polished
- Palet hijau mint dengan aksen 6 warna untuk *coding* hukum
- Motif geometri Islamik
- Teks Arab guna *font* **Amiri** dengan sokongan harakat Uthmani
- Sepenuhnya responsif — telefon, tablet, desktop

---

## 🚀 Cara Mula

Pastikan **Node.js 18.17+** sudah dipasang.

```bash
npm install
npm run dev
# Buka http://localhost:3000
```

### Skrip lain

```bash
npm run build      # Bina untuk pengeluaran
npm run start      # Jalankan versi pengeluaran
npm run lint       # Periksa kod dengan ESLint
npm run typecheck  # Periksa jenis TypeScript
```

---

## 📁 Struktur Projek

```
bijak-tajwid/
├── app/                              # Next.js App Router (10 routes)
│   ├── layout.tsx                    # Root layout + Providers
│   ├── page.tsx                      # Dashboard
│   ├── globals.css                   # Tailwind + dark mode
│   ├── nun-sakinah/page.tsx
│   ├── mim-sakinah/page.tsx
│   ├── mad/page.tsx
│   ├── qalqalah/page.tsx             # 🆕
│   ├── ra/page.tsx                   # 🆕
│   ├── lam/page.tsx                  # 🆕
│   ├── hafs-istimewa/page.tsx
│   └── kuiz/page.tsx
│
├── components/                       # 13 komponen modular
│   ├── Arabic.tsx                    # Teks Arab dgn font khas
│   ├── AudioPlayer.tsx               # 🆕 Audio player
│   ├── CornerMotif.tsx               # Hiasan geometri (SVG)
│   ├── Footer.tsx
│   ├── HafsSection.tsx               # + audio integration
│   ├── Header.tsx                    # + ThemeToggle
│   ├── Hero.tsx
│   ├── LearningSection.tsx           # + mark-complete
│   ├── ModuleCard.tsx                # + progress badge
│   ├── Providers.tsx                 # 🆕 Theme + progress context
│   ├── QuizCTA.tsx
│   ├── QuizSection.tsx               # + categories + shuffle
│   ├── ThemeToggle.tsx               # 🆕 Light/dark toggle
│   └── WelcomeBanner.tsx             # 🆕 Welcome + name input
│
├── lib/
│   ├── types.ts                      # TypeScript types
│   ├── colors.ts                     # Tema warna (light + dark)
│   ├── storage.ts                    # 🆕 localStorage helpers
│   └── data/
│       ├── nun-sakinah.ts
│       ├── mim-sakinah.ts
│       ├── mad.ts
│       ├── qalqalah.ts               # 🆕
│       ├── ra.ts                     # 🆕
│       ├── lam.ts                    # 🆕
│       ├── hafs-specific.ts          # + audio URL helper
│       ├── modules.ts                # 7 modules
│       └── quiz.ts                   # 25 soalan + categories
│
├── package.json
├── tsconfig.json                     # strict + noUncheckedIndexedAccess
├── tailwind.config.ts                # darkMode: class
└── README.md
```

---

## 🎨 Sistem Warna (6 tema)

| Warna   | Penggunaan                                       |
|---------|--------------------------------------------------|
| Emerald | Idgham, Ikhfa' Syafawi, Imalah                   |
| Amber   | Izhar Halqi, Idgham Mimi, Isymam, Lam            |
| Rose    | Iqlab, semua hukum Mad, Naql                     |
| Teal    | Ikhfa' Haqiqi, Izhar Syafawi, Tashil, Mim module |
| Violet  | Qalqalah (semua)                                 |
| Sky     | Hukum Ra (semua)                                 |

---

## 📊 Statistik Bina

```
✓ 10 routes — semua di-prerender statik
✓ Saiz Bundle: ~98 kB First Load JS
✓ TypeScript strict + noUncheckedIndexedAccess: PASS
✓ ESLint (next/core-web-vitals): PASS
✓ 25 soalan kuiz · 7 modul pembelajaran · 4 audio ayat
```

---

## 🌐 Deploy ke Vercel (Cara Cepat)

1. Daftar **vercel.com** dengan akaun GitHub
2. *Push* projek ni ke *repository* GitHub
3. Klik **"Add New Project"** di Vercel → Import *repo*
4. Klik **"Deploy"** — selesai dalam 2 minit

---

## 📝 Nota Penting

- ⚠️ Aplikasi ini **bantuan pembelajaran sahaja**. Untuk penguasaan bacaan al-Quran yang sahih, *talaqqi* dan *musyafahah* dengan guru bertauliah adalah **wajib**.
- 🔊 Sumber audio: [EveryAyah.com](https://everyayah.com) (percuma untuk kegunaan pendidikan)
- 🕮 Kadar harakat Mad Wajib/Jaiz mengikut **Tariq Shatibiyyah** (4 harakat tawassut)
- 💾 Data anda (nama, kemajuan, markah) disimpan secara peribadi di pelayar — tiada pelayan, tiada *tracking*

---

## 🚧 Untuk Versi Akan Datang

- 🌍 Sokongan bilingual (BM/EN) penuh
- 🔍 Pencarian merentas hukum
- 🏆 Sistem lencana (badges) untuk pencapaian
- 📱 PWA — boleh dipasang sebagai *app* telefon
- 👥 Mod kelas — guru boleh pantau pelajar

## 📜 Lesen

MIT — bebas digunakan dan diubah suai untuk tujuan pendidikan.
