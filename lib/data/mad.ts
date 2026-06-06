import type { HukumTajwid } from "../types";

export const MAD: ReadonlyArray<HukumTajwid> = [
  // ─── MAD ASLI ────────────────────────────────────────────────
  {
    id: "mad-asli",
    nama: "1. Mad Asli (Thabi'i)",
    huruf: "ا (selepas fathah), و (selepas dhammah), ي (selepas kasrah)",
    warna: "rose",
    maksud: "Bacaan panjang asas. Wajib dipanjangkan 2 harakat sahaja. Asas bagi semua mad lain.",
    contoh: [
      { arab: "قَالَ", rumi: "qaala", titik: "ا selepas fathah" },
      { arab: "يَقُولُ", rumi: "yaqoolu", titik: "و selepas dhammah" },
      { arab: "قِيلَ", rumi: "qeela", titik: "ي selepas kasrah" },
    ],
    nota: "Disebut juga 'Mad Thabi'i'. Tiada hamzah atau sukun selepasnya. Kadar tetap 2 harakat.",
  },

  // ─── MAD FAR'I (HAMZAH) ──────────────────────────────────────
  {
    id: "mad-wajib-muttasil",
    nama: "2. Mad Wajib Muttasil",
    huruf: "Huruf mad + hamzah ء dalam SATU perkataan",
    warna: "rose",
    maksud: "Wajib dipanjangkan 4, 5, atau 6 harakat. Tariq Shatibiyyah masyhur 4 harakat.",
    contoh: [
      { arab: "جَآءَ", rumi: "jaa~a", titik: "ا + ء" },
      { arab: "سَوَآءٌ", rumi: "sawaa~un", titik: "ا + ء" },
      { arab: "يَشَآءُ", rumi: "yashaa~u", titik: "ا + ء" },
    ],
    nota: "Muttasil = bersambung (mad & hamzah satu perkataan). Disebut 'wajib' kerana wajib lebih dari 2 harakat.",
  },
  {
    id: "mad-jaiz-munfasil",
    nama: "3. Mad Jaiz Munfasil",
    huruf: "Huruf mad di hujung kalimah + hamzah ء di kalimah seterusnya",
    warna: "rose",
    maksud: "Dipanjangkan 4 atau 5 harakat (mengikut kadar Mad Wajib anda).",
    contoh: [
      { arab: "بِمَآ أُنزِلَ", rumi: "bimaa~ unzila", titik: "ا + ء (2 kalimah)" },
      { arab: "إِنَّآ أَنزَلْنَاهُ", rumi: "innaa~ anzalnaahu", titik: "ا + ء" },
      { arab: "وَإِذَآ أَرَادَ", rumi: "wa-idhaa~ araada", titik: "ا + ء" },
    ],
    nota: "Munfasil = terpisah. Disebut 'jaiz' (harus) kerana ulama berbeza pendapat tentang panjangnya.",
  },
  {
    id: "mad-silah-thowilah",
    nama: "4. Mad Silah Thowilah",
    huruf: "Ha Dhamir (ـهۥ / ـهِۦ) + hamzah ء",
    warna: "rose",
    maksud: "Dipanjangkan 4 atau 5 harakat ketika sambung bacaan. Hanya jika Ha Dhamir diikuti hamzah.",
    contoh: [
      { arab: "عَذَابَهُۥٓ أَحَدٌ", rumi: "'adhaabahuu~ ahad", titik: "ـهۥ + ء" },
      { arab: "ثَاقَهُۥٓ أَحَدٌ", rumi: "thaaqahuu~ ahad", titik: "ـهۥ + ء" },
    ],
    nota: "Thowilah = panjang. Wajib disambung bacaan untuk berlaku — jika waqaf, tiada mad.",
  },
  {
    id: "mad-badal",
    nama: "5. Mad Badal",
    huruf: "Hamzah + huruf mad (selepas hamzah)",
    warna: "amber",
    maksud: "Bacaan panjang 2 harakat sahaja. Asalnya 2 hamzah berturutan — hamzah kedua diganti huruf mad.",
    contoh: [
      { arab: "ءَامَنَ", rumi: "aamana", titik: "Asal: أَأْمَنَ" },
      { arab: "أُوتُوا۟", rumi: "ootoo", titik: "Asal: أُؤْتُوا" },
      { arab: "إِيمَانًا", rumi: "eemaanan", titik: "Asal: إِئْمَانًا" },
    ],
    nota: "Badal = ganti. Riwayat Hafs (Shatibiyyah) hanya panjangkan 2 harakat — bukan 4 atau 6.",
  },

  // ─── MAD FAR'I (SUKUN) ───────────────────────────────────────
  {
    id: "mad-aridh",
    nama: "6. Mad 'Aridh Lissukun",
    huruf: "Mad asli + huruf akhir disukunkan kerana waqaf",
    warna: "rose",
    maksud: "Dipanjangkan 2, 4, atau 6 harakat KETIKA WAQAF sahaja. Sambung bacaan = kembali Mad Asli (2 harakat).",
    contoh: [
      { arab: "ٱلْعَالَمِينَ", rumi: "al-'aalameen (waqf)", titik: "ـِين → ـِينْ" },
      { arab: "ٱلرَّحِيمِ", rumi: "ar-raheem (waqf)", titik: "ـِيم → ـِيمْ" },
      { arab: "نَسْتَعِينُ", rumi: "nasta'een (waqf)", titik: "ـِينُ → ـِينْ" },
    ],
    nota: "'Aridh = mendatang. Sukun pada huruf akhir hanya kerana berhenti — bukan sukun asli.",
  },
  {
    id: "mad-lin",
    nama: "7. Mad Lin",
    huruf: "وْ atau يْ (sukun) didahului fathah + huruf akhir disukunkan kerana waqaf",
    warna: "rose",
    maksud: "Dipanjangkan 2, 4, atau 6 harakat KETIKA WAQAF. Sambung bacaan = tiada mad.",
    contoh: [
      { arab: "خَوْفٍ", rumi: "khauf (waqf)", titik: "وْ selepas fathah" },
      { arab: "ٱلْبَيْتِ", rumi: "al-bait (waqf)", titik: "يْ selepas fathah" },
      { arab: "قُرَيْشٍ", rumi: "quraish (waqf)", titik: "يْ selepas fathah" },
      { arab: "نَوْمٌ", rumi: "naum (waqf)", titik: "وْ selepas fathah" },
    ],
    nota: "Lin = lembut. Hanya berlaku pada و dan ي sukun yang didahului baris atas.",
  },
  {
    id: "mad-iwadh",
    nama: "8. Mad 'Iwadh",
    huruf: "Fathatain (ـً) di hujung kalimah, diwaqafkan",
    warna: "amber",
    maksud: "Dipanjangkan 2 harakat KETIKA WAQAF sahaja. Tanwin digugurkan, diganti dengan baris fathah biasa + mad.",
    contoh: [
      { arab: "حَكِيمًا", rumi: "hakeema (waqf)", titik: "ـًا → ـَا" },
      { arab: "سَمِيعًا", rumi: "samee'aa (waqf)", titik: "ـًا → ـَا" },
      { arab: "مَآءً", rumi: "maa~aa (waqf)", titik: "ـًا → ـَا" },
    ],
    nota: "'Iwadh = ganti. Pengecualian: huruf Ta Marbutah (ة) — tetap dibaca dengan Ha (هـ) ketika waqaf.",
  },
  {
    id: "mad-tamkin",
    nama: "9. Mad Tamkin",
    huruf: "Dua huruf ي bertemu — pertama bersabdu+kasrah, kedua sukun (mad)",
    warna: "amber",
    maksud: "Dipanjangkan 2 harakat sahaja. Ya pertama ditegaskan dengan sabdu, Ya kedua menjadi mad.",
    contoh: [
      { arab: "ٱلنَّبِيِّــنَ", rumi: "an-nabiyyeena", titik: "يِّـ + يْ" },
      { arab: "أُمِّيِّــنَ", rumi: "ummiyyeena", titik: "يِّـ + يْ" },
      { arab: "حُيِّـيتُمْ", rumi: "huyyeetum", titik: "يِّـ + يْ" },
    ],
    nota: "Tamkin = tetap. Tujuan: menetapkan/menekankan huruf Ya supaya tidak hilang dalam bacaan.",
  },
  {
    id: "mad-silah-qasirah",
    nama: "10. Mad Silah Qasirah",
    huruf: "Ha Dhamir (ـهُۥ / ـهِۦ) selepasnya BUKAN hamzah",
    warna: "amber",
    maksud: "Dipanjangkan 2 harakat ketika sambung bacaan. Ha Dhamir = kata ganti nama 'nya' (lelaki).",
    contoh: [
      { arab: "رَبُّهُۥ", rumi: "rabbuhuu", titik: "ـهُۥ (sambung)" },
      { arab: "فَأَكْرَمَهُۥ", rumi: "fa-akramahuu", titik: "ـهُۥ (sambung)" },
      { arab: "إِلَىٰ رَبِّهِۦ", rumi: "ilaa rabbihii", titik: "ـهِۦ (sambung)" },
    ],
    nota: "Qasirah = pendek. Syarat: huruf sebelum & selepas Ha Dhamir mestilah berbaris (bukan sukun). Pengecualian: Surah Az-Zumar:7, Al-Furqan:69.",
  },
  {
    id: "mad-faraq",
    nama: "11. Mad Faraq",
    huruf: "Hamzah istifham + alif lam (2 hamzah berturutan)",
    warna: "amber",
    maksud: "Dipanjangkan 6 harakat (atau dibaca dengan tashil). Hanya 3 tempat dalam al-Quran.",
    contoh: [
      { arab: "ءَآللَّهُ", rumi: "aa~allaahu", titik: "ء + ٱللّٰه" },
      { arab: "ءَآلذَّكَرَيْنِ", rumi: "aa~adhdhakarayni", titik: "ء + الذكرين" },
      { arab: "ءَآلْـَٰٔنَ", rumi: "aa~al-aana", titik: "ء + الآن" },
    ],
    nota: "Faraq = pembeza. Tujuan: membezakan antara ayat soalan (istifham) dengan ayat kenyataan.",
  },

  // ─── MAD LAZIM (6 harakat wajib) ─────────────────────────────
  {
    id: "mad-lazim-kalimi-muthaqqal",
    nama: "12. Mad Lazim Kalimi Muthaqqal",
    huruf: "Huruf mad + huruf bersabdu dalam KALIMAH",
    warna: "rose",
    maksud: "WAJIB dipanjangkan 6 harakat. Muthaqqal = berat (diidghamkan).",
    contoh: [
      { arab: "ٱلضَّآلِّينَ", rumi: "aD-Daalleen", titik: "ا + لّ (bersabdu)" },
      { arab: "ٱلْحَآقَّةُ", rumi: "al-Haaqqah", titik: "ا + قّ" },
      { arab: "خَآصَّةُ", rumi: "khaaSSah", titik: "ا + صّ" },
    ],
    nota: "Lazim = pasti (mesti 6 harakat). Kalimi = dalam perkataan biasa. Muthaqqal = berat kerana idgham.",
  },
  {
    id: "mad-lazim-kalimi-mukhaffaf",
    nama: "13. Mad Lazim Kalimi Mukhaffaf",
    huruf: "Huruf mad + huruf bersukun (bukan sabdu) dalam KALIMAH",
    warna: "rose",
    maksud: "WAJIB dipanjangkan 6 harakat. Mukhaffaf = ringan (tidak diidghamkan).",
    contoh: [
      { arab: "ءَآلْـَٰٔنَ", rumi: "aa~al-aana", titik: "ا + لْ (sukun, bukan sabdu)" },
    ],
    nota: "Sangat jarang — hanya beberapa tempat dalam al-Quran (Surah Yunus ayat 51 & 91).",
  },
  {
    id: "mad-lazim-harfi-muthaqqal",
    nama: "14. Mad Lazim Harfi Muthaqqal",
    huruf: "Huruf mad pada huruf potongan awal surah, diidghamkan ke huruf seterusnya",
    warna: "rose",
    maksud: "WAJIB 6 harakat. Berlaku pada huruf مقطّعات di awal surah (Fawatihu As-Suwar) — diidghamkan.",
    contoh: [
      { arab: "الٓمٓ", rumi: "alif-laaam-meem", titik: "Lam mad + Mim (idgham)" },
      { arab: "طسٓمٓ", rumi: "Taa-seeem-meem", titik: "Seen mad + Mim" },
      { arab: "الٓمٓر", rumi: "alif-laaam-meem-raa", titik: "Lam mad + Mim" },
    ],
    nota: "Huruf yang dibaca 6 harakat: ن ق ص ع س ل ك م. Cara cam: ada م selepas ل atau س.",
  },
  {
    id: "mad-lazim-harfi-mukhaffaf",
    nama: "15. Mad Lazim Harfi Mukhaffaf",
    huruf: "Huruf mad pada huruf potongan awal surah, TIDAK diidghamkan",
    warna: "rose",
    maksud: "WAJIB 6 harakat. Huruf مقطّعات yang dibaca jelas tanpa idgham.",
    contoh: [
      { arab: "عٓسٓقٓ", rumi: "'aaain-seeen-qaaaf", titik: "Tiga huruf, tiap satu 6 harakat" },
      { arab: "قٓ", rumi: "qaaaf", titik: "Qaf mad 6 harakat" },
      { arab: "نٓ", rumi: "nooon", titik: "Nun mad 6 harakat" },
    ],
    nota: "Huruf dibaca 2 harakat: ح ي ط ه ر (kifayah hiya tahir). Huruf alif tidak dipanjangkan.",
  },
];
