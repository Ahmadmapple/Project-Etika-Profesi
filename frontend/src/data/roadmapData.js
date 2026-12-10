const step = (id, label, type, title, description, actionLabel = "Buka materi") => ({
  id,
  label,
  type,
  title,
  description,
  actionLabel,
  isQuiz: label === "?",
  isFinal: label === "★",
});

export const ROADMAP_BY_SKILL = {
  excel: {
    badge: "ADMINISTRASI & DATA",
    title: "Mahir Microsoft Excel",
    subtitle:
      "Jalur belajar terstruktur dari persiapan file, rumus inti, pengolahan data, hingga laporan siap kerja (10 tahapan).",
    steps: [
      step("ex-00", "00", "TAHAP 00 • PERSIAPAN", "Persiapan & Kebutuhan Kerja", "Kenali antarmuka Excel, kebutuhan posisi admin/data entry, serta struktur folder dan file latihan."),
      step("ex-01", "01", "TAHAP 01 • DASAR", "Formatting & Referensi Sel", "Atur format angka (Rupiah, tanggal, persentase), tabel rapi, dan penguncian sel absolut ($A$1)."),
      step("ex-02", "02", "TAHAP 02 • DASAR", "Rumus Agregasi Dasar", "Hitung rekap data cepat memakai SUM, AVERAGE, COUNT, COUNTA, MIN, dan MAX."),
      step("ex-03", "?", "KUIS EVALUASI 1", "Kuis Evaluasi 1: Dasar & Agregasi", "Uji pemahaman persiapan, formatting, referensi sel, dan rumus agregasi dasar (minimal lulus 80%).", "Mulai kuis"),
      step("ex-04", "04", "TAHAP 04 • MENENGAH", "Logika & Rekap Bersyarat", "Terapkan syarat otomatis menggunakan IF, AND, OR, SUMIF, dan COUNTIF."),
      step("ex-05", "05", "TAHAP 05 • MENENGAH", "Pencarian Data Antar Tabel (Lookup)", "Tarik data otomatis dari tabel master dengan VLOOKUP, XLOOKUP, dan IFERROR."),
      step("ex-06", "06", "TAHAP 06 • MENENGAH", "Pembersihan & Validasi Data", "Rapikan data mentah (TRIM, hapus duplikat, sort/filter) serta buat drop-down Data Validation."),
      step("ex-07", "?", "KUIS EVALUASI 2", "Kuis Evaluasi 2: Logika, Lookup & Cleaning", "Uji pemahaman logika bersyarat, lookup antar tabel, dan pembersihan data (minimal lulus 80%).", "Mulai kuis"),
      step("ex-08", "08", "TAHAP 08 • MAHIR", "Analisis Pivot Table & Visualisasi", "Ringkas ribuan baris dengan Pivot Table, grafik bisnis, dan Conditional Formatting."),
      step("ex-09", "★", "PROJECT AKHIR • FAKE CASE", "Laporan Operasional PT Nusantara Ritel Jaya", "Susun dashboard laporan operasional & penjualan dari data cabang siap untuk portofolio.", "Mulai proyek"),
    ],
  },

  canva: {
    badge: "DESAIN & SOSMED",
    title: "Pandai Desain Canva",
    subtitle:
      "Jalur belajar desain grafis praktis dari dasar kanvas, tipografi, warna, layout, hingga paket kampanye brand (10 tahapan).",
    steps: [
      step("cn-00", "00", "TAHAP 00 • PERSIAPAN", "Persiapan & Ruang Kerja Canva", "Siapkan akun Canva, folder aset kerja, serta pahami ukuran kanvas standar dan manajemen layer."),
      step("cn-01", "01", "TAHAP 01 • DASAR", "Tipografi & Hierarki Teks", "Pilih pasangan font yang serasi, atur spacing, dan bangun alur baca judul, isi, serta CTA."),
      step("cn-02", "02", "TAHAP 02 • DASAR", "Warna & Identitas Brand", "Susun palet warna 60-30-10 yang selaras, jaga kontras keterbacaan, dan simpan kode HEX brand."),
      step("cn-03", "?", "KUIS EVALUASI 1", "Kuis Evaluasi 1: Dasar Kanvas, Tipografi & Warna", "Uji pemahaman ukuran kanvas, layer, pasangan font, dan komposisi warna (minimal lulus 80%).", "Mulai kuis"),
      step("cn-04", "04", "TAHAP 04 • MENENGAH", "Layout, Grid & Whitespace", "Tata elemen agar sejajar (alignment), rapi, dan punya ruang kosong yang lega."),
      step("cn-05", "05", "TAHAP 05 • MENENGAH", "Olah Foto & Elemen Grafis", "Atur pencahayaan foto produk, gunakan frame/bayangan, dan jaga kualitas visual."),
      step("cn-06", "06", "TAHAP 06 • MENENGAH", "Konten Media Sosial & Promosi", "Rancang IG Feed, Carousel, Story, serta poster/brosur promosi yang konsisten."),
      step("cn-07", "?", "KUIS EVALUASI 2", "Kuis Evaluasi 2: Layout, Olah Foto & Konten", "Uji pemahaman tata letak, olah foto produk, dan format konten sosmed/promosi (minimal lulus 80%).", "Mulai kuis"),
      step("cn-08", "08", "TAHAP 08 • MAHIR", "Iterasi Desain & Standar Ekspor", "Review ulang desain berdasarkan feedback, rapikan file, dan ekspor format tepat (PNG, JPG, PDF)."),
      step("cn-09", "★", "PROJECT AKHIR • FAKE CASE", "Kampanye Peluncuran Menu 'Kopi Senja Nusantara'", "Bangun paket visual seragam untuk media sosial dan meja kasir siap masuk portofolio.", "Mulai proyek"),
    ],
  },

  capcut: {
    badge: "VIDEO PENDEK & KONTEN",
    title: "Kuasai CapCut",
    subtitle:
      "Jalur belajar video editing dari fundamental timeline, pacing, visual effects, audio, hingga konten siap unggah (10 tahapan).",
    steps: [
      step("cc-00", "00", "TAHAP 00 • PERSIAPAN", "Persiapan & Timeline Dasar", "Siapkan proyek dan folder footage, kenali timeline, serta latihan cutting (Split/Trim, J-cut, L-cut)."),
      step("cc-01", "01", "TAHAP 01 • DASAR", "Audio Levels, Sync & Export", "Atur keseimbangan volume vokal vs musik, sinkronisasi audio, dan pengaturan export dasar."),
      step("cc-02", "02", "TAHAP 02 • DASAR", "Storytelling & Pacing", "Susun alur hook–isi–penutup, atur ritme potongan (pacing) untuk retensi, dan pilih musik yang pas."),
      step("cc-03", "?", "KUIS EVALUASI 1", "Kuis Evaluasi 1: Fundamental & Pacing", "Uji pemahaman timeline, jenis cut, audio sync, dan ritme storytelling (minimal lulus 80%).", "Mulai kuis"),
      step("cc-04", "04", "TAHAP 04 • MENENGAH", "Color Correction & Grading", "Perbaiki pencahayaan klip yang redup dan samakan tone warna antar footage agar natural."),
      step("cc-05", "05", "TAHAP 05 • MENENGAH", "Text Animations & Motion Graphics", "Buat animasi teks, overlay, B-Roll, serta gerakan keyframe zoom dan panning sederhana."),
      step("cc-06", "06", "TAHAP 06 • MENENGAH", "Sound Design", "Perkuat suasana video dengan sound effects (SFX), transisi suara, dan dinamika audio."),
      step("cc-07", "?", "KUIS EVALUASI 2", "Kuis Evaluasi 2: Color, Motion & Sound Design", "Uji pemahaman koreksi warna, animasi teks/keyframe, dan tata suara (minimal lulus 80%).", "Mulai kuis"),
      step("cc-08", "08", "TAHAP 08 • MAHIR", "Platform-Specific Editing & Captions", "Sesuaikan rasio 9:16 (Reels/Shorts/TikTok) atau 16:9, safe area, dan Auto Captions yang akurat."),
      step("cc-09", "★", "PROJECT AKHIR • FAKE CASE", "Video Iklan Pendek 'GlowUp Lokal Skincare'", "Edit video promosi produk vertikal siap unggah dengan hook kuat, caption rapi, dan audio jernih.", "Mulai proyek"),
    ],
  },
};