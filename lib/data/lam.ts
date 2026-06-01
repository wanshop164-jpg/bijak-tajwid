import type { HukumTajwid } from "../types";

export const LAM: ReadonlyArray<HukumTajwid> = [
  {
    id: "lam-qamariah",
    nama: "Lam Qamariah (Lam Jelas)",
    huruf: "14 huruf: ا ب ج ح خ ع غ ف ق ك م و ه ي  (ابغ حجك وخف عقيمه)",
    warna: "amber",
    maksud:
      "Membaca huruf Lam pada 'الـ' dengan jelas (terang) apabila diikuti oleh 14 huruf qamariah. Tanda: ada sukun di atas Lam (لْ).",
    contoh: [
      { arab: "ٱلْقَمَرُ", rumi: "al-Qamaru", titik: "ال + ق (huruf qamariah)" },
      { arab: "ٱلْحَمْدُ", rumi: "al-Hamdu", titik: "ال + ح" },
      { arab: "ٱلْكِتَابُ", rumi: "al-Kitaabu", titik: "ال + ك" },
    ],
    nota:
      "Dipanggil 'qamariah' (bulan) kerana ia mengikut perkataan 'qamar' (bulan) — Lam dibaca jelas seperti dalam 'al-Qamar'. Mnemonik: ابغ حجك وخف عقيمه",
  },
  {
    id: "lam-syamsiah",
    nama: "Lam Syamsiah (Lam Senyap)",
    huruf: "14 huruf: ت ث د ذ ر ز س ش ص ض ط ظ ل ن",
    warna: "amber",
    maksud:
      "Lam pada 'الـ' tidak dibaca — sebaliknya huruf selepasnya disabdukan (digandakan). Tanda: huruf selepas Lam bersabdu, dan Lam tiada sukun.",
    contoh: [
      { arab: "ٱلشَّمْسُ", rumi: "ash-Shamsu", titik: "ال + ش bersabdu" },
      { arab: "ٱلرَّحْمَٰنُ", rumi: "ar-Rahmaan", titik: "ال + ر bersabdu" },
      { arab: "ٱلتَّوَّابُ", rumi: "at-Tawwaab", titik: "ال + ت bersabdu" },
    ],
    nota:
      "Dipanggil 'syamsiah' (matahari) kerana ia mengikut perkataan 'syams' (matahari) — Lam tidak dibaca, terus ke huruf selepasnya. Cara mudah ingat: huruf syamsiah ialah huruf selain qamariah.",
  },
];
