const makeStep = (
  id,
  label,
  type,
  title,
  description,
  actionLabel,
  extra = {}
) => ({
  id,
  label,
  type,
  title,
  description,
  actionLabel,
  isQuiz: extra.kind === "quiz",
  isFinal: extra.kind === "final",
  output: extra.output || "",
  reference: extra.reference || "",
  caseStudy: extra.caseStudy || null,
});

export const ROADMAP_BY_SKILL = {
  excel: {
    badge: "ADMINISTRASI & DATA",
    title: "Mahir Microsoft Excel",
    subtitle:
      "Jalur pembelajaran terstruktur dari persiapan file dan antarmuka hingga laporan operasional & dashboard siap kerja (15 tahapan).",
    steps: [
      makeStep(
        "ex-00",
        "00",
        "TAHAP 00 • PERSIAPAN",
        "Persiapan Software, File Latihan & Antarmuka Kerja",
        "Instalasi Excel (atau akses gratis Excel Web / WPS / Google Sheets), bikin folder Latihan_Excel_Kerja, dan kenali Workbook, Worksheet, sel, range, serta navigasi cepat.",
        "Buka materi",
        {
          output: "Folder kerja Latihan_Excel_Kerja berisi file .xlsx dengan 3 sheet terstruktur.",
          reference: "YouTube — Ignasius Ryan: Belajar Excel dari Nol Episode 1",
        }
      ),
      makeStep(
        "ex-01",
        "01",
        "TAHAP 01 • DASAR",
        "Struktur Tabel Profesional, Formatting Angka & Shortcut Dasar",
        "Atur Format Cells (Rupiah/Accounting, tanggal DD/MM/YYYY, persentase), Merge & Center, Wrap Text, Freeze Panes, dan shortcut kerja.",
        "Buka materi",
        {
          output: "Tabel daftar harga barang & gaji karyawan dengan format mata uang dan tanggal rapi.",
          reference: "YouTube — Zona Office: Cara Membuat Tabel di Excel dengan Mudah",
        }
      ),
      makeStep(
        "ex-02",
        "02",
        "TAHAP 02 • DASAR",
        "Operasi Aritmetika & Fungsi Agregasi Dasar",
        "Tulis rumus aritmetika, pahami sel absolut ($A$1) vs relatif, dan pakai SUM, AVERAGE, COUNT, COUNTA, MIN, serta MAX.",
        "Buka materi",
        {
          output: "Laporan rekap penjualan harian otomatis menghitung total omzet, rata-rata, dan transaksi tertinggi.",
          reference: "YouTube — Kifrad Tutorial: Belajar Dasar hingga Siap Kerja menggunakan Microsoft Excel",
        }
      ),
      makeStep(
        "ex-03",
        "?",
        "KUIS EVALUASI 1",
        "Kuis Evaluasi 1: Dasar Excel & Agregasi",
        "Evaluasi materi Tahap 0–2 (navigasi sel, sel absolut $, format angka, dan fungsi agregasi). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% (8 dari 10 soal benar) untuk membuka modul menengah.",
          reference: "Evaluasi Mandiri Platform — Kuis 1",
        }
      ),
      makeStep(
        "ex-04",
        "04",
        "TAHAP 04 • MENENGAH",
        "Logika Pengambilan Keputusan (IF, AND, OR & IF Bertingkat)",
        "Susun aturan logika otomatis memakai IF tunggal, Nested IF untuk grade/bonus, serta kombinasi IF dengan AND dan OR.",
        "Buka materi",
        {
          output: "Tabel evaluasi target sales & status kelulusan/bonus karyawan secara otomatis.",
          reference: "Dokumentasi Resmi Microsoft (ID): Panduan Fungsi IF, AND, dan OR",
        }
      ),
      makeStep(
        "ex-05",
        "05",
        "TAHAP 05 • MENENGAH",
        "Rekapitulasi Data Bersyarat (SUMIF, SUMIFS, COUNTIF, COUNTIFS)",
        "Hitung total nominal dan jumlah transaksi berdasarkan satu atau banyak kriteria cabang, bulan, atau kategori produk.",
        "Buka materi",
        {
          output: "Tabel ringkasan omzet dan jumlah transaksi per cabang dan per kategori produk.",
          reference: "YouTube — Ignasius Ryan: Menjumlahkan Data dengan Rumus SUM, SUMIF, dan SUMIFS",
        }
      ),
      makeStep(
        "ex-06",
        "06",
        "TAHAP 06 • MENENGAH",
        "Pembersihan Data Mentah (Data Cleaning & Manipulasi Teks)",
        "Rapikan data mentah dengan TRIM, PROPER, UPPER, LOWER, LEFT, MID, RIGHT, penggabungan teks, Remove Duplicates, dan Text to Columns.",
        "Buka materi",
        {
          output: "Dataset 200 baris data pelanggan kotor yang sudah dibersihkan dari spasi ganda dan duplikat.",
          reference: "YouTube — Ignasius Ryan: 9 Rumus untuk Membersihkan Data di Excel",
        }
      ),
      makeStep(
        "ex-07",
        "?",
        "KUIS EVALUASI 2",
        "Kuis Evaluasi 2: Logika, Kriteria & Data Cleaning",
        "Evaluasi materi Tahap 4–6 (IF/AND/OR, SUMIFS/COUNTIFS, serta pembersihan teks & duplikat). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk lanjut ke modul otomatisasi pencarian data.",
          reference: "Evaluasi Mandiri Platform — Kuis 2",
        }
      ),
      makeStep(
        "ex-08",
        "08",
        "TAHAP 08 • MENENGAH",
        "Validasi Input & Penandaan Visual (Data Validation & Conditional Formatting)",
        "Buat drop-down list agar input tidak salah ketik, batasi tanggal/angka, dan beri warna otomatis untuk stok menipis atau jatuh tempo.",
        "Buka materi",
        {
          output: "Form input kartu stok gudang dengan dropdown kategori dan peringatan warna merah otomatis.",
          reference: "YouTube — Ignasius Ryan: Membuat Drop Down List dengan Data Validation",
        }
      ),
      makeStep(
        "ex-09",
        "09",
        "TAHAP 09 • MAHIR",
        "Pencarian & Penggabungan Data Antar Tabel (VLOOKUP, XLOOKUP & IFERROR)",
        "Tarik nama barang, harga satuan, dan departemen dari tabel master dengan VLOOKUP/XLOOKUP, lalu bungkus error #N/A dengan IFERROR.",
        "Buka materi",
        {
          output: "Template invoice/faktur otomatis yang mengisi nama & harga produk saat kode SKU diketik.",
          reference: "YouTube — Ignasius Ryan: Cara Menggunakan Rumus VLOOKUP dan HLOOKUP",
        }
      ),
      makeStep(
        "ex-10",
        "10",
        "TAHAP 10 • MAHIR",
        "Analisis & Ringkasan Ribuan Baris Data dengan Pivot Table",
        "Ringkas ribuan baris transaksi menjadi laporan cepat memakai Pivot Table (Rows, Columns, Values, Filters, % of Grand Total).",
        "Buka materi",
        {
          output: "Laporan performa penjualan bulanan per sales dan per wilayah berbasis Pivot Table.",
          reference: "YouTube — Mas Tek ID: VLOOKUP, HLOOKUP dan PIVOT TABLE untuk Pemula",
        }
      ),
      makeStep(
        "ex-11",
        "?",
        "KUIS EVALUASI 3",
        "Kuis Evaluasi 3: Validasi, Lookup & Pivot Table",
        "Evaluasi materi Tahap 8–10 (Data Validation, Conditional Formatting, VLOOKUP/XLOOKUP, IFERROR, dan Pivot Table). Minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk masuk ke tahap visualisasi & project akhir.",
          reference: "Evaluasi Mandiri Platform — Kuis 3",
        }
      ),
      makeStep(
        "ex-12",
        "12",
        "TAHAP 12 • MAHIR",
        "Visualisasi Grafik Bisnis & Pivot Chart",
        "Pilih jenis grafik yang tepat (Column/Bar, Line, Pie/Donut) dan hubungkan dengan Pivot Chart yang bersih serta mudah dibaca.",
        "Buka materi",
        {
          output: "3 grafik bisnis bersih tanpa elemen berlebihan lengkap dengan label data.",
          reference: "YouTube — Yuliana Epianingsih: PIVOT CHART Visualisasi Dashboard Excel",
        }
      ),
      makeStep(
        "ex-13",
        "13",
        "TAHAP 13 • MAHIR",
        "Dashboard Laporan Interaktif (Slicer) & Persiapan Cetak/PDF",
        "Hubungkan Slicer dan Timeline ke Pivot Table untuk dashboard satu layar, serta atur Page Setup sebelum ekspor PDF.",
        "Buka materi",
        {
          output: "1 halaman dashboard laporan manajemen interaktif siap dipresentasikan dan diekspor ke PDF.",
          reference: "YouTube — eBagus Learning: Cara Membuat Dashboard Excel Interaktif dari Nol",
        }
      ),
      makeStep(
        "ex-14",
        "★",
        "PROJECT AKHIR • FAKE CASE",
        "Laporan Operasional & Penjualan PT Nusantara Ritel Jaya",
        "Gabungkan data cleaning, VLOOKUP/XLOOKUP, SUMIFS, Conditional Formatting, Pivot Table, dan Dashboard dari 350 baris data cabang.",
        "Mulai proyek",
        {
          kind: "final",
          output: "File portofolio Laporan_Operasional_PT_Nusantara_Ritel.xlsx + ringkasan PDF 1 halaman.",
          caseStudy: {
            role: "Staf Admin Operasional & Penjualan — PT Nusantara Ritel Jaya",
            deliverables: [
              "Sheet Transaksi_Bersih bebas duplikat & spasi berantakan",
              "Lookup SKU otomatis (VLOOKUP/XLOOKUP + IFERROR) & rekap omzet/laba (SUMIFS/IF)",
              "Conditional Formatting stok kritis & Dashboard_Manajemen + PDF siap cetak",
            ],
          },
        }
      ),
    ],
  },

  canva: {
    badge: "DESAIN & SOSMED",
    title: "Pandai Desain Canva",
    subtitle:
      "Jalur pembelajaran desain praktis & admin media sosial dari persiapan akun hingga paket kampanye brand siap portofolio (14 tahapan).",
    steps: [
      makeStep(
        "cn-00",
        "00",
        "TAHAP 00 • PERSIAPAN",
        "Persiapan Akun Gratis, Aplikasi & Folder Aset Kerja",
        "Siapkan akun Canva gratis di laptop/HP, pahami perbedaan aset gratis vs Pro agar bebas watermark, dan buat folder aset kerja.",
        "Buka materi",
        {
          output: "Akun Canva aktif dengan folder terorganisir: Logo_Brand, Foto_Produk, dan Hasil_Desain.",
          reference: "YouTube — Schoolpedia: BELAJAR CANVA UNTUK PEMULA DARI NOL - PART 1",
        }
      ),
      makeStep(
        "cn-01",
        "01",
        "TAHAP 01 • DASAR",
        "Pengenalan Ruang Kerja, Ukuran Kanvas Standar & Manajemen Layer",
        "Pilih ukuran kanvas (IG Feed 1080x1350 px, Story/Reels 1080x1920 px, Poster A4, Presentasi 16:9), atur margin/ruler, Position, dan Group.",
        "Buka materi",
        {
          output: "3 kanvas kerja kosong dengan garis bantu margin aman dan struktur layer tertata.",
          reference: "Pusat Belajar Canva Resmi (ID): Panduan Memulai Desain di Canva untuk Pemula",
        }
      ),
      makeStep(
        "cn-02",
        "02",
        "TAHAP 02 • DASAR",
        "Dasar Tipografi: Pasangan Font, Ukuran & Hierarki Teks",
        "Kenali Serif, Sans-Serif, dan Display, batasi maksimal 2 jenis font per desain, atur spacing, dan bangun hierarki judul-isi-CTA.",
        "Buka materi",
        {
          output: "1 poster pengumuman acara kantor dengan 3 tingkat hierarki teks yang jelas.",
          reference: "YouTube — Keke Genio: BELAJAR DESAIN GRAFIS DARI NOL",
        }
      ),
      makeStep(
        "cn-03",
        "?",
        "KUIS EVALUASI 1",
        "Kuis Evaluasi 1: Dasar Canva & Tipografi",
        "Evaluasi materi Tahap 0–2 (ukuran kanvas, manajemen layer, aset watermark, dan aturan tipografi). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% (8 dari 10 soal benar) untuk membuka modul estetika visual.",
          reference: "Evaluasi Mandiri Platform — Kuis 1",
        }
      ),
      makeStep(
        "cn-04",
        "04",
        "TAHAP 04 • MENENGAH",
        "Teori Warna Praktis & Konsistensi Identitas Brand",
        "Terapkan proporsi warna 60-30-10, jaga kontras keterbacaan teks terhadap latar, dan simpan kode HEX identitas brand.",
        "Buka materi",
        {
          output: "1 lembar Brand Style Guide mini berisi 3 kode warna HEX, 2 jenis font, dan contoh penerapan.",
          reference: "YouTube — BackBencher Studio: 5 Prinsip Desain Grafis (Episode 01)",
        }
      ),
      makeStep(
        "cn-05",
        "05",
        "TAHAP 05 • MENENGAH",
        "Tata Letak (Layout), Alignment & Ruang Kosong (Whitespace)",
        "Rapikan perataan (alignment), kedekatan elemen (proximity), keseimbangan visual, dan ruang kosong agar desain tidak sesak.",
        "Buka materi",
        {
          output: "Redesign 1 selebaran promosi lama yang penuh teks menjadi layout modern dan lega.",
          reference: "YouTube — Schoolpedia: CARA MENGGUNAKAN CANVA DI HP & LAPTOP",
        }
      ),
      makeStep(
        "cn-06",
        "06",
        "TAHAP 06 • MENENGAH",
        "Manipulasi Foto Produk, Framing & Efek Bayangan Realistis",
        "Atur brightness/contrast/saturation, masukkan foto ke Frame/Grid, olah latar belakang, dan tambahkan drop shadow realistis.",
        "Buka materi",
        {
          output: "3 visual foto produk minuman/makanan UMKM dengan latar studio dan bayangan realistis.",
          reference: "YouTube — Syammas Pinasthika: Tutorial Desain Es Teh Indonesia dengan Canva",
        }
      ),
      makeStep(
        "cn-07",
        "?",
        "KUIS EVALUASI 2",
        "Kuis Evaluasi 2: Warna, Layout & Olah Foto Produk",
        "Evaluasi materi Tahap 4–6 (proporsi warna 60-30-10, kontras, layout, whitespace, dan foto produk). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk masuk ke tahap produksi konten siap kerja.",
          reference: "Evaluasi Mandiri Platform — Kuis 2",
        }
      ),
      makeStep(
        "cn-08",
        "08",
        "TAHAP 08 • MAHIR",
        "Desain Konten Media Sosial (Feed IG 4:5, Story & Carousel Menyambung)",
        "Rancang konten IG Feed 4:5, Story, dan Carousel 5 slide dengan alur Hook -> Masalah -> Solusi -> Bukti -> CTA.",
        "Buka materi",
        {
          output: "1 set konten Instagram berisi Carousel edukasi (5 slide) dan 1 Instagram Story promo.",
          reference: "YouTube — Desainer Pemula: Cara Bikin Feed IG di Canva untuk Pemula",
        }
      ),
      makeStep(
        "cn-09",
        "09",
        "TAHAP 09 • MAHIR",
        "Desain Materi Promosi Cetak & Digital (Poster, Flyer & Brosur)",
        "Buat poster/flyer/brosur promo dengan penawaran utama yang menonjol, kontak WhatsApp, lokasi, dan QR Code.",
        "Buka materi",
        {
          output: "1 Poster Promo Grand Opening lengkap dengan QR Code menuju kontak pemesanan.",
          reference: "YouTube — Sobat OPS: Cara Membuat Poster di Canva Menggunakan Laptop atau HP",
        }
      ),
      makeStep(
        "cn-10",
        "10",
        "TAHAP 10 • MAHIR",
        "Desain Katalog Produk, Daftar Harga (Price List) & Infografis",
        "Susun katalog produk multi-halaman dan price list dengan grid rapi serta ringkas data menjadi infografis mudah pindai.",
        "Buka materi",
        {
          output: "1 dokumen Katalog Produk & Price List 3 halaman untuk tim penjualan/admin CS.",
          reference: "YouTube — Salma Maulani: Langkah Mudah Bikin Poster Infografis Canva",
        }
      ),
      makeStep(
        "cn-11",
        "?",
        "KUIS EVALUASI 3",
        "Kuis Evaluasi 3: Produksi Konten Sosmed, Cetak & Katalog",
        "Evaluasi materi Tahap 8–10 (Carousel, poster promosi, QR Code, dan katalog/infografis). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk menuju tahap animasi, ekspor, dan project akhir.",
          reference: "Evaluasi Mandiri Platform — Kuis 3",
        }
      ),
      makeStep(
        "cn-12",
        "12",
        "TAHAP 12 • MAHIR",
        "Animasi Iklan Singkat, Template Reusable & Standar Ekspor File",
        "Tambahkan animasi masuk/keluar untuk video iklan singkat (MP4), bagikan link template tim, dan pilih ekspor PNG atau PDF Print.",
        "Buka materi",
        {
          output: "1 video animasi promo produk 10 detik (MP4) + 1 paket file siap cetak (PDF Print).",
          reference: "YouTube — Agnez Glowry: Tutorial Video Animasi Iklan Produk dengan Canva",
        }
      ),
      makeStep(
        "cn-13",
        "★",
        "PROJECT AKHIR • FAKE CASE",
        "Kampanye Peluncuran Menu 'Kopi Senja Nusantara'",
        "Bangun paket visual seragam untuk peluncuran 3 varian minuman dan promo Beli 2 Gratis 1 di media sosial serta meja kasir.",
        "Mulai proyek",
        {
          kind: "final",
          output: "Paket Portofolio Desain Brand_Kit_&_Kampanye_Kopi_Senja (5 aset visual siap pakai).",
          caseStudy: {
            role: "Admin Media Sosial & Desainer Promosi — Kedai Kopi Senja Nusantara",
            deliverables: [
              "Feed IG Potret (1080x1350 px) promo Beli 2 Gratis 1 & Carousel 3 slide varian minuman",
              "Instagram Story (1080x1920 px) dengan ruang stiker polling/tautan",
              "Poster Meja Kasir A4 (PDF Print) berisi daftar harga & QR Code WhatsApp",
            ],
          },
        }
      ),
    ],
  },

  capcut: {
    badge: "VIDEO PENDEK & KONTEN",
    title: "Kuasai CapCut",
    subtitle:
      "Jalur video editor & content creator junior dari setup proyek, cutting, keyframe, audio, hingga iklan pendek siap unggah (14 tahapan).",
    steps: [
      makeStep(
        "cc-00",
        "00",
        "TAHAP 00 • PERSIAPAN",
        "Persiapan Aplikasi (Desktop/HP), Folder Footage & Rasio Proyek",
        "Siapkan CapCut Desktop/Mobile gratis, buat folder proyek terstruktur, dan atur rasio aspek (9:16 untuk TikTok/Reels/Shorts, 16:9 YouTube).",
        "Buka materi",
        {
          output: "1 folder proyek terstruktur dan 1 proyek kosong CapCut siap edit dengan rasio 9:16.",
          reference: "YouTube — Bang Tutorial: Cara Edit Video di CapCut untuk Pemula #1",
        }
      ),
      makeStep(
        "cc-01",
        "01",
        "TAHAP 01 • DASAR",
        "Pengenalan Timeline Multi-Track & Teknik Dasar Cutting",
        "Kenali track video utama, overlay, dan audio; potong jeda napas/salah bicara dengan Split, Trim, Delete, serta atur Speed.",
        "Buka materi",
        {
          output: "Video mentah 2 menit dipangkas bersih menjadi potongan rapi berdurasi 45 detik.",
          reference: "YouTube — Rahim Tabet: TUTORIAL DASAR CAPCUT MENAMBAHKAN VIDEO, FOTO DAN AUDIO",
        }
      ),
      makeStep(
        "cc-02",
        "02",
        "TAHAP 02 • DASAR",
        "Pengaturan Ritme Video (Pacing) & Transisi Halus",
        "Jaga retensi penonton dengan pergantian visual berkala dan transisi bersih (Dissolve, Wipe halus, Zoom) yang tidak berlebihan.",
        "Buka materi",
        {
          output: "Video kompilasi aktivitas/produk 30 detik dengan ritme potongan dinamis dan transisi konsisten.",
          reference: "YouTube — Erika Anugr: Tutorial Edit Video di CapCut Untuk Pemula",
        }
      ),
      makeStep(
        "cc-03",
        "?",
        "KUIS EVALUASI 1",
        "Kuis Evaluasi 1: Dasar CapCut, Cutting & Pacing",
        "Evaluasi materi Tahap 0–2 (folder aset, rasio 9:16 vs 16:9, Split/Trim, dan ritme potongan). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% (8 dari 10 soal benar) untuk membuka modul efek visual & lapisan.",
          reference: "Evaluasi Mandiri Platform — Kuis 1",
        }
      ),
      makeStep(
        "cc-04",
        "04",
        "TAHAP 04 • MENENGAH",
        "Penggunaan Overlay, B-Roll & Picture-in-Picture (PiP)",
        "Tambahkan B-Roll di atas klip utama lewat Overlay, sisipkan logo/watermark sudut layar, dan tampilkan visual pendukung dalam PiP.",
        "Buka materi",
        {
          output: "Video penjelasan produk 30 detik yang memadukan pembicara utama dengan 4 klip B-Roll.",
          reference: "YouTube — Johansa: CARA MENGEDIT VIDEO CLIPPER DI CAPCUT PC",
        }
      ),
      makeStep(
        "cc-05",
        "05",
        "TAHAP 05 • MENENGAH",
        "Teknik Keyframe Dasar (Smooth Zoom, Panning & Gerak Objek)",
        "Pasang titik Keyframe untuk membuat efek Smooth Zoom In/Out, menggeser objek melintasi layar, atau menganimasikan grafis.",
        "Buka materi",
        {
          output: "1 klip presentasi produk dengan gerakan Smooth Zoom terarah pada keunggulan fitur.",
          reference: "YouTube — Aziz Pict: 21 TRIK RAHASIA Editing Di CapCut (Smooth Zoom & Keyframe)",
        }
      ),
      makeStep(
        "cc-06",
        "06",
        "TAHAP 06 • MENENGAH",
        "Pembersihan Latar Belakang (Auto Cutout & Chroma Key / Green Screen)",
        "Hapus latar belakang pembicara tanpa green screen memakai Auto Cutout atau bersihkan latar hijau/biru memakai Chroma Key.",
        "Buka materi",
        {
          output: "Video presenter tanpa latar belakang asli ditempatkan rapi di atas latar desain brand.",
          reference: "Pusat Panduan CapCut Resmi (ID): Panduan Fitur Editing & Penghapus Latar Belakang",
        }
      ),
      makeStep(
        "cc-07",
        "?",
        "KUIS EVALUASI 2",
        "Kuis Evaluasi 2: Overlay, Keyframe & Cutout",
        "Evaluasi materi Tahap 4–6 (Overlay/B-Roll, Keyframe posisi/skala, dan Auto Cutout vs Chroma Key). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk melangkah ke modul audio, subtitle, dan pewarnaan.",
          reference: "Evaluasi Mandiri Platform — Kuis 2",
        }
      ),
      makeStep(
        "cc-08",
        "08",
        "TAHAP 08 • MAHIR",
        "Tata Suara (Audio Mixing): Voiceover, BGM & Sound Effects",
        "Bersihkan suara narasi (Noise Reduction & loudness), sinkronkan audio, turunkan volume BGM (-20 dB s.d. -25 dB), dan beri SFX halus.",
        "Buka materi",
        {
          output: "Video narasi dengan vokal jernih, musik latar proporsional, dan 3 efek suara aksen.",
          reference: "YouTube — Aziz Pict: Sinkronisasi Audio dan Video Otomatis Di CapCut PC",
        }
      ),
      makeStep(
        "cc-09",
        "09",
        "TAHAP 09 • MAHIR",
        "Tipografi Video & Subtitle Otomatis (Auto Captions Bahasa Indonesia)",
        "Generate Auto Captions bahasa Indonesia, perbaiki salah eja hasil transkripsi, atur gaya teks agar mudah dibaca, dan buat judul pembuka.",
        "Buka materi",
        {
          output: "Video edukasi 30 detik lengkap dengan subtitle bahasa Indonesia yang akurat dan jelas.",
          reference: "YouTube — Aziz Pict: Cara Bikin SUBTITLE PERKATA Di CapCut PC",
        }
      ),
      makeStep(
        "cc-10",
        "10",
        "TAHAP 10 • MAHIR",
        "Koreksi Warna (Color Correction) & Color Grading Dasar",
        "Perbaiki pencahayaan klip yang redup/kekuningan lewat Adjust (brightness, contrast, saturation, temperature, sharpen) agar seragam.",
        "Buka materi",
        {
          output: "Perbandingan Before-After koreksi warna pada 3 klip video produk agar cerah dan natural.",
          reference: "YouTube — Tekmaster ID: DASAR COLOR GRADING DI CAPCUT",
        }
      ),
      makeStep(
        "cc-11",
        "?",
        "KUIS EVALUASI 3",
        "Kuis Evaluasi 3: Audio Mixing, Auto Captions & Color Grading",
        "Evaluasi materi Tahap 8–10 (keseimbangan vokal vs BGM, Auto Captions, dan Color Correction). Syarat lulus minimal 80%.",
        "Mulai kuis",
        {
          kind: "quiz",
          output: "Skor minimal 80% untuk menuju tahap optimasi distribusi & project akhir.",
          reference: "Evaluasi Mandiri Platform — Kuis 3",
        }
      ),
      makeStep(
        "cc-12",
        "12",
        "TAHAP 12 • MAHIR",
        "Struktur Konten Promosi (Hook-Body-CTA), Safe Area & Export Optimal",
        "Susun alur Hook 3 detik pertama, isi manfaat, dan CTA, pastikan teks aman dari Safe Area ikon aplikasi, lalu ekspor 1080p 60fps.",
        "Buka materi",
        {
          output: "1 video siap unggah resolusi 1080p 60fps dengan penempatan teks aman dari Safe Area.",
          reference: "YouTube — Bayu Permana: Tutorial Color Grading & Finishing Video di CapCut",
        }
      ),
      makeStep(
        "cc-13",
        "★",
        "PROJECT AKHIR • FAKE CASE",
        "Video Iklan Pendek 'GlowUp Lokal Skincare'",
        "Edit video promosi Sunscreen Gel SPF 50 berdurasi 25–30 detik untuk TikTok & Reels dari klip mentah, voiceover, dan aset logo.",
        "Mulai proyek",
        {
          kind: "final",
          output: "File portofolio Iklan_Reels_GlowUp_Lokal_1080p.mp4 siap dilampirkan di portofolio.",
          caseStudy: {
            role: "Junior Video Editor & Content Creator — GlowUp Lokal Skincare",
            deliverables: [
              "Alur Hook (3 detik) -> Masalah -> Solusi -> CTA dengan pemotongan rapi",
              "Minimal 2 Keyframe Smooth Zoom, 3 klip B-Roll Overlay, dan Auto Captions aman di Safe Area",
              "Audio mixing vokal vs BGM seimbang, Color Correction natural, dan ekspor MP4 1080p 60fps",
            ],
          },
        }
      ),
    ],
  },
};