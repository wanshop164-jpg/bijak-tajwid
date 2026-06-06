import type { HukumTajwid } from "../types";

export const LAM_JALALAH: ReadonlyArray<HukumTajwid> = [
  {
    id: "lam-taghliz",
    nama: "Taghliz (Tebal)",
    huruf: "Lam dalam lafaz اللّٰه (Allah) — selepas baris atas (fathah) atau depan (dhammah)",
    warna: "violet",
    maksud:
      "Wajib dibaca tebal (taghliz) apabila huruf sebelum lafaz Al-Jalalah (هللا) berbaris atas atau depan. Lidah diangkat penuh ke lelangit atas.",
    contoh: [
      { arab: "مِنَ اللّٰهِ", rumi: "minaLLAAhi (tebal)", titik: "Sebelum: fathah" },
      { arab: "مَا شَآءَ اللّٰهُ", rumi: "maa shaa-aLLAAhu", titik: "Sebelum: fathah" },
      { arab: "فَضْلُ اللّٰهِ", rumi: "faDluLLAAhi", titik: "Sebelum: dhammah" },
      { arab: "قَالُوا اللَّهُمَّ", rumi: "qaaluLLAAhumma", titik: "Sebelum: dhammah" },
    ],
    nota:
      "Lafaz 'Allah' yang ditebalkan menonjolkan kemuliaan asma' Allah. Lidah perlu diangkat penuh dan bunyi Lam diberatkan.",
  },
  {
    id: "lam-tarqiq",
    nama: "Tarqiq (Nipis)",
    huruf: "Lam dalam lafaz اللّٰه (Allah) — selepas baris bawah (kasrah)",
    warna: "sky",
    maksud:
      "Wajib dibaca nipis (tarqiq) apabila huruf sebelum lafaz Al-Jalalah berbaris bawah. Lidah tidak diangkat — sebutan ringan.",
    contoh: [
      { arab: "قُلِ اللّٰهُ", rumi: "quli-llaahu (nipis)", titik: "Sebelum: kasrah" },
      { arab: "إِلَّا بِاللّٰهِ", rumi: "illaa bi-llaahi", titik: "Sebelum: kasrah" },
      { arab: "أَمْرِ اللّٰهِ", rumi: "amri-llaahi", titik: "Sebelum: kasrah" },
      { arab: "قُلِ اللَّهُمَّ", rumi: "quli-llaahumma", titik: "Sebelum: kasrah" },
    ],
    nota:
      "Hukum hanya berlaku pada lafaz 'Allah' (هللا) dan 'Allahumma' (اللهم). Bukan pada perkataan lain yang ada Lam.",
  },
];
