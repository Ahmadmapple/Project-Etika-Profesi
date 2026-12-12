// Data proyek akhir MaxSkills.
// File ini terpisah dari roadmapData.js dan lessonData.js.
// Kunci objek menggunakan skillId: excel, canva, dan capcut.

export const PROJECT_DATA = {
  excel: {
    id: "ex-09",
    skillId: "excel",
    skillName: "Mahir Microsoft Excel",
    stageLabel: "PROJECT AKHIR",
    title: "Laporan Operasional & Penjualan PT Nusantara Ritel Jaya",
    briefTitle: "Brief studi kasus",
    brief:
      "Manajer Operasional PT Nusantara Ritel Jaya menerima tiga file transaksi terpisah dari cabang Jakarta, Bandung, dan Surabaya. Secara keseluruhan terdapat 350 baris transaksi. Data belum siap dianalisis karena masih mengandung spasi berlebih, beberapa transaksi duplikat, format tanggal yang tidak konsisten, serta kode SKU yang perlu dicocokkan dengan tabel master. Manajer membutuhkan laporan yang dapat menunjukkan omzet, laba kotor, pencapaian target, kondisi stok, dan performa setiap cabang.",
    materialsTitle: "Bahan yang perlu disiapkan",
    materials: [
      "File transaksi_jakarta.csv, transaksi_bandung.csv, dan transaksi_surabaya.csv (total 350 baris transaksi, termasuk beberapa data yang perlu dibersihkan).",
      "File master_produk.csv berisi SKU, nama barang, kategori, harga modal, harga jual, dan batas stok aman.",
      "File target_cabang.csv berisi target omzet masing-masing cabang.",
      "Microsoft Excel desktop atau Excel untuk web. Beberapa fitur analisis mungkin berbeda menurut versi Excel yang digunakan.",
    ],
    download: {
      eyebrow: "FILE BAHAN",
      title: "Paket latihan PT Nusantara Ritel Jaya",
      description:
        "Unduh seluruh data transaksi, master produk, target cabang, dan petunjuk pengerjaan dalam satu file ZIP.",
      buttonLabel: "Unduh bahan proyek Excel (ZIP)",
      fileName: "project-excel.zip",
      downloadUrl: `${import.meta.env.BASE_URL}downloads/project-excel.zip`,
    },
    outputTitle: "Output Project",
    output:
      "Satu file Excel bernama Laporan_Operasional_PT_Nusantara_Ritel.xlsx yang berisi sheet Transaksi_Mentah, Master_Produk, Target_Cabang, Transaksi_Bersih, Rekap_Cabang, dan Dashboard_Manajemen.",
    rubricTitle: "Rubrik penilaian mandiri",
    rubric: [
      {
        id: "excel-r1",
        title: "Pembersihan dan konsistensi data",
        description:
          "Duplikat ditangani, spasi dibersihkan, tanggal dan format angka diseragamkan, serta data sumber tetap dapat ditelusuri.",
        weight: 20,
      },
      {
        id: "excel-r2",
        title: "Ketepatan lookup dan penanganan kesalahan",
        description:
          "Nama barang, kategori, harga modal, dan harga jual diambil dari master menggunakan VLOOKUP/XLOOKUP serta IFERROR.",
        weight: 20,
      },
      {
        id: "excel-r3",
        title: "Ketepatan rumus dan rekap bersyarat",
        description:
          "Perhitungan omzet, laba kotor, agregasi, serta status pencapaian target menggunakan rumus yang tepat.",
        weight: 25,
      },
      {
        id: "excel-r4",
        title: "Validasi dan penandaan data",
        description:
          "Conditional Formatting menyoroti stok di bawah batas aman dan Data Validation digunakan bila diperlukan.",
        weight: 10,
      },
      {
        id: "excel-r5",
        title: "Dashboard dan visualisasi",
        description:
          "PivotTable, PivotChart, dan Slicer menyajikan performa cabang secara jelas, konsisten, dan mudah dibaca.",
        weight: 25,
      },
    ],
    checklistTitle: "Checklist pengerjaan",
    checklist: [
      {
        id: "excel-c1",
        text: "Gabungkan tiga file transaksi ke sheet Transaksi_Mentah dan pertahankan kolom sumber cabang.",
      },
      {
        id: "excel-c2",
        text: "Bersihkan duplikat dan spasi berlebih (misalnya dengan TRIM), gunakan Sort/Filter, seragamkan format teks/tanggal/angka, dan terapkan format Rupiah serta referensi sel absolut pada perhitungan yang membutuhkan nilai tetap.",
      },
      {
        id: "excel-c3",
        text: "Tarik Nama Barang, Kategori, Harga Modal, dan Harga Jual dari Master_Produk menggunakan VLOOKUP/XLOOKUP dan IFERROR.",
      },
      {
        id: "excel-c4",
        text: "Hitung nilai transaksi, omzet, laba kotor, serta rekap menggunakan SUM, AVERAGE, COUNT/COUNTA, MIN/MAX, SUMIF, dan COUNTIF. Gunakan IF dengan AND/OR untuk status bersyarat bila diperlukan.",
      },
      {
        id: "excel-c5",
        text: "Gunakan IF untuk menentukan status pencapaian target setiap cabang berdasarkan Target_Cabang.",
      },
      {
        id: "excel-c6",
        text: "Hitung stok tersisa berdasarkan Stok_Awal dikurangi jumlah terjual per SKU, tandai stok di bawah batas aman dengan Conditional Formatting, dan tambahkan Data Validation untuk kolom status bila diperlukan.",
      },
      {
        id: "excel-c7",
        text: "Buat Dashboard_Manajemen menggunakan PivotTable, PivotChart, dan Slicer Cabang.",
      },
      {
        id: "excel-c8",
        text: "Periksa kembali rumus, sumber data, format mata uang, dan simpan file dengan nama yang ditentukan.",
      },
    ],
  },

  canva: {
    id: "cn-09",
    skillId: "canva",
    skillName: "Pandai Desain Canva",
    stageLabel: "PROJECT AKHIR",
    title: "Kampanye Peluncuran Menu Kopi Senja Nusantara",
    briefTitle: "Brief studi kasus",
    brief:
      "Kopi Senja Nusantara adalah kedai kopi fiktif yang akan meluncurkan menu minuman baru bertema kopi lokal. Tim pemasaran membutuhkan satu paket visual peluncuran yang konsisten untuk memperkenalkan menu, menyampaikan keunggulan produk, dan mengarahkan calon pelanggan untuk berkunjung. Kamu bertugas membuat identitas visual sederhana dan materi promosi yang siap dipublikasikan di media sosial.",
    materialsTitle: "Bahan yang perlu disiapkan",
    materials: [
      "Brief kampanye dan profil singkat brand Kopi Senja Nusantara.",
      "Panduan brand berisi palet warna, kode HEX, arahan tipografi, dan gaya visual.",
      "Copywriting untuk carousel dan Instagram Story yang dapat disunting sesuai konsep desain.",
      "Aset SVG orisinal berupa logo dan ilustrasi pendukung. Foto produk dapat diganti dengan foto buatan sendiri atau foto yang memiliki izin penggunaan.",
      "Canva melalui browser atau aplikasi desktop.",
    ],
    download: {
      eyebrow: "FILE BAHAN",
      title: "Paket aset kampanye Kopi Senja Nusantara",
      description:
        "Unduh brief, panduan brand, naskah konten, logo, dan ilustrasi pendukung dalam satu file ZIP.",
      buttonLabel: "Unduh bahan proyek Canva (ZIP)",
      fileName: "project-canva.zip",
      downloadUrl: `${import.meta.env.BASE_URL}downloads/project-canva.zip`,
    },
    outputTitle: "Output Project",
    output:
      "Satu paket kampanye yang berisi 1 desain utama/poster peluncuran, 1 carousel Instagram minimal 5 halaman, dan 1 Instagram Story. Sertakan tautan desain Canva yang dapat ditinjau serta ekspor PNG/JPG dan PDF sesuai kebutuhan.",
    rubricTitle: "Rubrik penilaian mandiri",
    rubric: [
      {
        id: "canva-r1",
        title: "Konsistensi identitas brand",
        description:
          "Palet warna, kode HEX, logo, dan gaya visual diterapkan secara konsisten pada seluruh materi.",
        weight: 20,
      },
      {
        id: "canva-r2",
        title: "Tipografi dan hierarki informasi",
        description:
          "Judul, subjudul, isi, dan CTA memiliki hierarki yang jelas serta mudah dibaca.",
        weight: 20,
      },
      {
        id: "canva-r3",
        title: "Layout, grid, dan komposisi",
        description:
          "Alignment, jarak, whitespace, dan penempatan elemen membuat desain seimbang dan teratur.",
        weight: 20,
      },
      {
        id: "canva-r4",
        title: "Pengolahan visual dan relevansi konten",
        description:
          "Foto, ilustrasi, elemen grafis, serta pesan promosi mendukung tujuan kampanye dan tidak mengganggu keterbacaan.",
        weight: 20,
      },
      {
        id: "canva-r5",
        title: "Review dan kualitas ekspor",
        description:
          "Desain telah direvisi, tidak memiliki kesalahan ejaan, dan diekspor dalam format serta ukuran yang sesuai.",
        weight: 20,
      },
    ],
    checklistTitle: "Checklist pengerjaan",
    checklist: [
      {
        id: "canva-c1",
        text: "Tentukan konsep kampanye, audiens, pesan utama, dan CTA peluncuran menu.",
      },
      {
        id: "canva-c2",
        text: "Terapkan identitas brand menggunakan logo, palet warna, dan kode HEX dari panduan brand; atur urutan layer aset agar komposisinya tepat.",
      },
      {
        id: "canva-c3",
        text: "Atur hierarki tipografi untuk judul, subjudul, informasi produk, dan CTA dengan maksimal dua keluarga font utama.",
      },
      {
        id: "canva-c4",
        text: "Buat desain utama/poster dengan layout, grid, alignment, dan whitespace yang teratur.",
      },
      {
        id: "canva-c5",
        text: "Olah foto atau ilustrasi produk, atur crop dan komposisi, lalu buat carousel minimal lima halaman.",
      },
      {
        id: "canva-c6",
        text: "Buat satu Instagram Story dengan pesan dan identitas visual yang konsisten.",
      },
      {
        id: "canva-c7",
        text: "Tinjau desain, minta atau lakukan evaluasi, lalu revisi minimal tiga hal yang perlu diperbaiki.",
      },
      {
        id: "canva-c8",
        text: "Ekspor materi ke PNG/JPG dan PDF sesuai kebutuhan, lalu siapkan tautan desain Canva untuk ditinjau.",
      },
    ],
  },

  capcut: {
    id: "cc-09",
    skillId: "capcut",
    skillName: "Kuasai CapCut",
    stageLabel: "PROJECT AKHIR",
    title: "Video Iklan Pendek GlowUp Lokal Skincare",
    briefTitle: "Brief studi kasus",
    brief:
      "GlowUp Lokal Skincare adalah brand perawatan kulit fiktif yang ingin memperkenalkan satu produk unggulan melalui video iklan vertikal berdurasi singkat. Tim pemasaran membutuhkan video yang menarik perhatian sejak detik pertama, memperlihatkan produk dengan jelas, menjelaskan manfaat berdasarkan informasi produk yang disediakan, dan diakhiri ajakan bertindak. Kamu bertugas menyunting footage menjadi iklan pendek yang siap dipublikasikan di Reels, Shorts, atau TikTok.",
    materialsTitle: "Bahan yang perlu disiapkan",
    materials: [
      "Brief proyek, storyboard, daftar shot, dan naskah voice-over.",
      "File subtitle awal (.srt) yang dapat disesuaikan dengan hasil editing.",
      "Logo SVG dan elemen grafis pendukung untuk judul atau penutup video.",
      "Tiga klip MP4 motion graphic original dan still image produk yang sudah disertakan dalam ZIP.",
      "Musik latar original dan efek suara (SFX) yang sudah disertakan dalam ZIP.",
      "Footage live-action tambahan dapat direkam sendiri atau diunduh dari tautan sumber video yang disertakan dalam ZIP.",
      "Rekaman voice-over sendiri agar narasi sesuai dengan konsep video.",
      "CapCut desktop atau aplikasi seluler.",
    ],
    download: {
      eyebrow: "FILE BAHAN",
      title: "Paket produksi video GlowUp Lokal Skincare",
      description:
        "Unduh brief, storyboard, daftar shot, naskah voice-over, subtitle, logo, klip MP4, musik, dan efek suara dalam satu file ZIP. Kamu juga dapat menambahkan footage live-action sendiri.",
      buttonLabel: "Unduh bahan proyek CapCut (ZIP)",
      fileName: "project-capcut.zip",
      downloadUrl: `${import.meta.env.BASE_URL}downloads/project-capcut.zip`,
    },
    outputTitle: "Output Project",
    output:
      "Satu video iklan vertikal berformat MP4, rasio 9:16, berdurasi sekitar 20-30 detik, dengan alur hook-isi-penutup, visual yang telah dikoreksi, teks atau caption, audio seimbang, dan CTA. Sertakan file proyek CapCut bila memungkinkan.",
    rubricTitle: "Rubrik penilaian mandiri",
    rubric: [
      {
        id: "capcut-r1",
        title: "Storytelling dan pacing",
        description:
          "Video memiliki hook yang jelas, alur isi yang runtut, penutup/CTA, serta ritme potongan yang sesuai.",
        weight: 25,
      },
      {
        id: "capcut-r2",
        title: "Teknik editing dan kontinuitas",
        description:
          "Split, Trim, susunan timeline, transisi, dan penggunaan B-roll mendukung cerita tanpa potongan yang mengganggu.",
        weight: 20,
      },
      {
        id: "capcut-r3",
        title: "Kualitas visual dan motion",
        description:
          "Color correction konsisten, teks mudah dibaca, dan animasi/keyframe digunakan secara tepat.",
        weight: 20,
      },
      {
        id: "capcut-r4",
        title: "Audio dan caption",
        description:
          "Voice-over, musik, dan efek suara seimbang; sinkronisasi tepat; caption akurat dan mudah dibaca.",
        weight: 20,
      },
      {
        id: "capcut-r5",
        title: "Kesesuaian platform dan ekspor",
        description:
          "Video memakai rasio 9:16, memperhatikan safe area, dan diekspor dengan kualitas serta format yang sesuai.",
        weight: 15,
      },
    ],
    checklistTitle: "Checklist pengerjaan",
    checklist: [
      {
        id: "capcut-c1",
        text: "Baca brief dan storyboard, lalu rekam seluruh footage sesuai daftar shot.",
      },
      {
        id: "capcut-c2",
        text: "Impor dan kelompokkan footage, voice-over, musik, serta aset grafis di timeline.",
      },
      {
        id: "capcut-c3",
        text: "Susun alur hook, isi, dan penutup; gunakan Split, Trim, J-cut/L-cut bila sesuai, serta pacing yang tepat untuk durasi 20–30 detik.",
      },
      {
        id: "capcut-c4",
        text: "Lakukan color correction dan samakan tampilan warna antar-footage.",
      },
      {
        id: "capcut-c5",
        text: "Tambahkan judul, overlay, B-roll, serta animasi teks atau gerakan keyframe seperlunya.",
      },
      {
        id: "capcut-c6",
        text: "Sinkronkan voice-over, musik, dan efek suara; atur volume agar pesan utama tetap jelas.",
      },
      {
        id: "capcut-c7",
        text: "Buat atau impor caption, koreksi teks dan timing, lalu periksa safe area untuk format vertikal 9:16.",
      },
      {
        id: "capcut-c8",
        text: "Tonton ulang seluruh video, perbaiki kesalahan, dan ekspor hasil akhir ke MP4.",
      },
    ],
  },
};

// Helper opsional untuk mengambil data proyek dari skillId.
export const getProjectBySkill = (skillId) => PROJECT_DATA[skillId] ?? null;
