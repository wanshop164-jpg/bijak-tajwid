import type { TandaWaqaf } from "../types";

export const WAQAF: ReadonlyArray<TandaWaqaf> = [
  {
    tanda: "مـ",
    namaArab: "وَقْف لَازِم",
    nama: "Waqaf Lazim",
    maksud: "Mesti berhenti. Sambungan boleh mengubah makna ayat.",
    warna: "rose",
  },
  {
    tanda: "قلى",
    namaArab: "ٱلْوَقْفُ أَوْلَىٰ",
    nama: "Al-Waqfu Aula",
    maksud: "Berhenti lebih utama (lebih elok berhenti).",
    warna: "amber",
  },
  {
    tanda: "ۛ ... ۛ",
    namaArab: "وَقْف الْمُعَانَقَة",
    nama: "Waqaf Mu'anaqah",
    maksud: "Boleh berhenti di salah satu tanda, namun tidak boleh berhenti di kedua-duanya.",
    warna: "violet",
  },
  {
    tanda: "ج",
    namaArab: "وَقْف جَائِز",
    nama: "Waqaf Ja'iz",
    maksud: "Harus berhenti, harus pula disambung — kedua-duanya sama elok.",
    warna: "teal",
  },
  {
    tanda: "صلى",
    namaArab: "ٱلْوَصْلُ أَوْلَىٰ",
    nama: "Al-Waslu Aula",
    maksud: "Disambung lebih utama (lebih elok terus baca).",
    warna: "sky",
  },
  {
    tanda: "لا",
    namaArab: "عَدَمُ الْوَقْف",
    nama: "'Adamul Waqf",
    maksud: "Dilarang berhenti. Sambungkan bacaan ke perkataan berikutnya.",
    warna: "emerald",
  },
];
