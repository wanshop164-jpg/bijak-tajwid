import type { HukumTajwid } from "../types";

export const MIM_SAKINAH: ReadonlyArray<HukumTajwid> = [
  {
    id: "ikhfa-syafawi",
    nama: "Ikhfa' Syafawi",
    huruf: "ب",
    warna: "emerald",
    maksud:
      "Menyembunyikan bunyi Mim mati dengan dengung selama 2 harakat apabila bertemu huruf Ba.",
    contoh: [
      {
        arab: "تَرْمِيهِم بِحِجَارَةٍ",
        rumi: "tarmeehim~bihijaarah",
        titik: "مْ + ب",
      },
    ],
    nota:
      "Dipanggil 'syafawi' (bibir) kerana kedua-dua huruf (Mim dan Ba) keluar dari dua bibir.",
  },
  {
    id: "idgham-mimi",
    nama: "Idgham Mimi / Mutamathilain",
    huruf: "م",
    warna: "amber",
    maksud:
      "Memasukkan Mim mati ke dalam Mim berbaris selepasnya dengan dengung penuh 2 harakat.",
    contoh: [{ arab: "لَهُم مَّا", rumi: "lahum~maa", titik: "مْ + م" }],
    nota: "Disebut juga 'Idgham Mithlain Soghir' kerana dua huruf yang serupa bertemu.",
  },
  {
    id: "izhar-syafawi",
    nama: "Izhar Syafawi",
    huruf: "26 huruf (semua kecuali ب dan م)",
    warna: "teal",
    maksud:
      "Membaca Mim mati dengan jelas tanpa dengung apabila bertemu mana-mana huruf selain Ba dan Mim.",
    contoh: [
      { arab: "لَهُمْ فِيهَا", rumi: "lahum feehaa", titik: "مْ + ف" },
      { arab: "أَمْ لَمْ", rumi: "am lam", titik: "مْ + ل" },
    ],
    nota:
      "Berhati-hati pada Mim sebelum Waw (و) dan Fa (ف) — wajib dijelaskan, jangan diserapkan kerana makhrajnya berdekatan.",
  },
];
