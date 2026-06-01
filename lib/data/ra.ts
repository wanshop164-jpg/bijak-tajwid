import type { HukumTajwid } from "../types";

export const RA: ReadonlyArray<HukumTajwid> = [
  {
    id: "ra-tafkhim",
    nama: "Ra Tafkhim (Tebal)",
    huruf: "ر berbaris atas / depan, atau bersukun selepas baris atas/depan",
    warna: "sky",
    maksud:
      "Membaca huruf Ra dengan tebal — lidah diangkat ke lelangit atas. Berlaku dalam beberapa keadaan tertentu.",
    contoh: [
      { arab: "رَبَّنَا", rumi: "Rabbanaa", titik: "ر + fathah" },
      { arab: "رُسُلَ", rumi: "Rusula", titik: "ر + dhammah" },
      { arab: "ٱرْجِعِىٓ", rumi: "iR-ji'ee", titik: "رْ selepas baris atas" },
      { arab: "قُرْءَانٍ", rumi: "quR-aanin", titik: "رْ selepas dhammah" },
    ],
    nota:
      "Wajib tafkhim apabila: (1) Ra berbaris atas/depan, (2) Ra sukun didahului baris atas/depan, (3) Ra sukun didahului hamzah wasal, (4) Ra sukun didahului baris bawah & diikuti huruf isti'la (ص ض ط ظ ق غ خ) yang tidak berbaris bawah.",
  },
  {
    id: "ra-tarqiq",
    nama: "Ra Tarqiq (Nipis)",
    huruf: "ر berbaris bawah, atau bersukun selepas baris bawah",
    warna: "sky",
    maksud:
      "Membaca huruf Ra dengan nipis — lidah tidak diangkat tinggi. Berlaku dalam keadaan tertentu.",
    contoh: [
      { arab: "رِجَالٌ", rumi: "Rijaalun", titik: "ر + kasrah" },
      { arab: "فِرْعَوْنَ", rumi: "fiR-'auna", titik: "رْ selepas kasrah asli" },
      { arab: "ٱلشِّعْرِ", rumi: "ash-shi'Ri (waqf)", titik: "ر waqf selepas kasrah" },
    ],
    nota:
      "Wajib tarqiq apabila: (1) Ra berbaris bawah, (2) Ra sukun didahului baris bawah asli (bukan baris bawah sementara), (3) Ra di hujung kalimah diwaqafkan dengan keadaan yang didahului ya' sukun atau kasrah.",
  },
  {
    id: "ra-jawazul-wajhayn",
    nama: "Ra Jawazul Wajhayn (Dua Wajah)",
    huruf: "ر dalam keadaan khas — boleh tafkhim atau tarqiq",
    warna: "sky",
    maksud:
      "Harus dibaca dua cara — tafkhim atau tarqiq, mengikut riwayat. Berlaku dalam tempat-tempat tertentu sahaja.",
    contoh: [
      { arab: "فِرْقٍ", rumi: "fir-qin (kedua-duanya harus)", titik: "Surah As-Syu'ara':63" },
      { arab: "ٱلْقِطْرِ", rumi: "al-qiTri (waqf)", titik: "Surah Saba':12" },
      { arab: "مِصْرَ", rumi: "miSr (waqf)", titik: "Surah Yusuf:21" },
    ],
    nota:
      "Berlaku apabila Ra sukun didahului baris bawah dan diikuti huruf isti'la yang berbaris bawah, atau dalam waqaf tertentu. Tafkhim lebih masyhur dalam Hafs.",
  },
];
