const video = (title, source, url) => ({
  title,
  source,
  kind: "Video",
  url,
});

const article = (title, source, url) => ({
  title,
  source,
  kind: "Artikel",
  url,
});

const appResource = (title, source, url, kind = "Akses aplikasi") => ({
  title,
  source,
  kind,
  url,
});

// Isi materi untuk setiap tahap belajar biasa.
// Kuis dan project akhir tidak disimpan di sini.
export const LESSON_DATA = {
  // ==========================================
  // MICROSOFT EXCEL
  // ==========================================

  "ex-00": {
    introduction:
      "Sebelum mengolah data, kamu perlu menyiapkan Microsoft Excel sebagai perangkat utama untuk mengelola informasi. Excel dapat digunakan melalui browser menggunakan versi Excel untuk web maupun melalui aplikasi desktop. Pada tahap ini, kamu akan mengenal cara mengakses Excel, menyiapkan workbook, dan memahami area kerja dasarnya.",

    paragraphs: [
      "Jika belum memiliki aplikasi Excel desktop, kamu dapat memulai menggunakan Excel untuk web melalui akun Microsoft. Jika memiliki lisensi Microsoft 365 atau Office yang sesuai, kamu juga dapat mengunduh dan memasang aplikasi desktop agar dapat bekerja langsung dari komputer.",
      "Setelah membuka Excel, kenali workbook, worksheet, baris, kolom, dan sel sebagai tempat menyimpan serta mengelola data. Biasakan memisahkan data mentah, hasil pengolahan, dan ringkasan ke lembar kerja berbeda agar pekerjaan lebih teratur.",
    ],

    targetPractice:
      "Buka Excel melalui browser atau aplikasi desktop. Buat satu workbook latihan dengan lembar Data Barang, Data Transaksi, dan Ringkasan. Isi beberapa baris data contoh, beri nama setiap sheet, lalu simpan file dengan nama Latihan Administrasi Excel.xlsx.",

    resources: [
      appResource(
        "Akses Microsoft Excel untuk web",
        "Microsoft Excel",
        "https://www.microsoft.com/id-id/microsoft-365/excel",
      ),

      article(
        "Panduan mengunduh dan menginstal Microsoft Excel",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/office/lifecycle/officeinstall/download-install-or-reinstall-microsoft-365-or-office-2024-on-a-pc-or-mac",
      ),
    ],
  },

  "ex-01": {
    introduction:
      "Data yang benar belum tentu mudah dibaca. Pada tahap ini, kamu akan mempelajari cara menampilkan angka, tanggal, dan persentase secara konsisten sekaligus memahami bagaimana referensi sel bekerja saat rumus disalin.",
    paragraphs: [
      "Gunakan Format Cells untuk mengatur mata uang, tanggal, persentase, jumlah desimal, serta batas dan perataan sel agar tabel terlihat profesional.",
      "Kamu juga akan membedakan referensi relatif seperti A1, absolut seperti $A$1, dan campuran seperti A$1 atau $A1. Referensi absolut berguna ketika rumus harus selalu mengacu pada satu sel tertentu saat disalin.",
    ],
    targetPractice:
      "Buat tabel daftar harga barang dan gaji karyawan. Terapkan format Rupiah, tanggal, dan persentase yang konsisten, rapikan judul kolom, lalu gunakan referensi absolut untuk mengambil nilai pajak atau tarif tetap dari satu sel.",
    resources: [
      article(
        "Pintasan keyboard di Excel",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/accessibility/excel/keyboard-shortcuts-in-excel",
      ),
      article(
        "Format angka yang tersedia di Excel",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/get-started/available-number-formats-in-excel",
      ),
      video(
        "Cara Mengatur Format Rupiah di Excel",
        "Kanata Winata",
        "https://www.youtube.com/watch?v=sN3gGLgrJtg",
      ),
      video(
        "Memahami Referensi Absolut dan Tombol F4 di Excel",
        "Bengkel Excel",
        "https://www.youtube.com/watch?v=qS7MZBye2XM",
      ),
    ],
  },

  "ex-02": {
    introduction:
      "Dalam pekerjaan administrasi, kamu sering perlu menjumlahkan transaksi, mencari nilai rata-rata, atau mengetahui nilai tertinggi dan terendah. Excel menyediakan fungsi agregasi untuk melakukan perhitungan tersebut secara cepat dan konsisten.",
    paragraphs: [
      "Pelajari perbedaan SUM untuk penjumlahan, AVERAGE untuk rata-rata, COUNT untuk menghitung sel berisi angka, COUNTA untuk menghitung sel yang tidak kosong, serta MIN dan MAX untuk menemukan nilai terkecil dan terbesar.",
      "Pastikan rentang sel yang digunakan sudah tepat. Kesalahan memilih rentang dapat membuat hasil rekap berbeda dari data sumber.",
    ],
    targetPractice:
      "Gunakan tabel transaksi sederhana untuk menghitung total penjualan, rata-rata transaksi, jumlah data angka, jumlah sel terisi, serta nilai transaksi terbesar dan terkecil.",
    resources: [
      article(
        "Fungsi Excel menurut kategori",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/excel-functions-by-category",
      ),
      video(
        "15 Rumus Excel untuk Tes Admin dan Seleksi Kerja",
        "Ignasius Ryan",
        "https://www.youtube.com/watch?v=ZF9BndGYndY",
      ),
    ],
  },

  "ex-04": {
    introduction:
      "Tidak semua data perlu dihitung dengan cara yang sama. Pada tahap ini, kamu akan menggunakan kondisi untuk menentukan hasil secara otomatis dan membuat rekap berdasarkan kriteria tertentu.",
    paragraphs: [
      "Fungsi IF mengembalikan hasil berbeda berdasarkan kondisi benar atau salah. AND dan OR membantu menguji lebih dari satu kondisi, sedangkan SUMIF dan COUNTIF digunakan untuk menjumlahkan atau menghitung data yang memenuhi kriteria.",
      "Pilih kriteria dengan jelas, misalnya status transaksi, nama bagian, kategori produk, atau batas nilai. Dengan begitu, hasil rekap dapat diperbarui ketika data sumber berubah.",
    ],
    targetPractice:
      "Buat rekap transaksi yang menampilkan status Lunas atau Belum Lunas menggunakan IF. Setelah itu, hitung jumlah transaksi dan total penjualan untuk satu kategori produk menggunakan COUNTIF dan SUMIF.",
    resources: [
      article(
        "Menggunakan fungsi IF dengan AND, OR, dan NOT di Excel",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/using-if-with-and-or-and-not-functions-in-excel",
      ),
      video(
        "Menggunakan IF, AND, dan OR di Excel",
        "Glints Indonesia",
        "https://www.youtube.com/watch?v=VPXdZUkhREQ&t=1641s",
      ),
      video(
        "Menggunakan SUMIFS dan COUNTIFS di Excel",
        "Ana Aulia",
        "https://www.youtube.com/watch?v=yoRp0J0omTc",
      ),
      article(
        "Fungsi Excel menurut abjad",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/excel-functions-alphabetical",
      ),
    ],
  },

  "ex-05": {
    introduction:
      "Dalam file kerja, informasi sering tersebar di beberapa tabel. Fungsi lookup membantu mengambil informasi dari tabel referensi berdasarkan kode atau nilai kunci sehingga kamu tidak perlu menyalin data satu per satu.",
    paragraphs: [
      "VLOOKUP mencari nilai pada kolom pertama suatu tabel dan mengembalikan informasi dari kolom lain. XLOOKUP menawarkan pencarian yang lebih fleksibel, termasuk ketika kolom hasil berada di sebelah kiri kolom pencarian.",
      "IFERROR dapat digunakan untuk menampilkan pesan pengganti ketika rumus menghasilkan kesalahan, misalnya saat kode yang dicari tidak ditemukan. Periksa juga apakah format dan penulisan kode pada kedua tabel sudah konsisten.",
    ],
    targetPractice:
      "Siapkan tabel transaksi yang hanya berisi Kode Barang. Gunakan VLOOKUP atau XLOOKUP untuk mengisi Nama Barang dan Harga dari tabel master, lalu gunakan IFERROR untuk menangani kode yang tidak ditemukan.",
    resources: [
      article(
        "Fungsi VLOOKUP",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/functions/vlookup-function",
      ),
      article(
        "Fungsi XLOOKUP",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/functions/xlookup-function",
      ),
      video(
        "Cara Menggunakan Rumus VLOOKUP dan HLOOKUP di Excel",
        "Asep Assafah",
        "https://www.youtube.com/watch?v=Y8YbjDHrzHc",
      ),
      video(
        "Tutorial XLOOKUP di Excel",
        "Glints Indonesia",
        "https://www.youtube.com/watch?v=VPXdZUkhREQ&t=1496s",
      ),
    ],
  },

  "ex-06": {
    introduction:
      "Data mentah sering mengandung spasi berlebih, entri ganda, penulisan yang tidak konsisten, atau nilai yang tidak sesuai. Sebelum dianalisis, data perlu dibersihkan dan dibatasi agar hasil pengolahan lebih dapat dipercaya.",
    paragraphs: [
      "Gunakan TRIM untuk membantu menghapus spasi yang tidak diperlukan, Remove Duplicates untuk menangani baris ganda, serta Sort dan Filter untuk mengatur dan menampilkan data sesuai kebutuhan.",
      "Data Validation dapat membatasi input pengguna, misalnya dengan menyediakan daftar pilihan untuk kolom Status atau Kategori. Selalu periksa salinan data sebelum menghapus duplikat agar data asli tetap aman.",
    ],
    targetPractice:
      "Bersihkan tabel pelanggan atau transaksi dengan merapikan spasi, memeriksa duplikat, dan mengurutkan data. Tambahkan dropdown untuk kolom Status dengan pilihan Diproses, Selesai, dan Dibatalkan.",
    resources: [
      article(
        "Sepuluh cara teratas untuk membersihkan data Anda",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/top-ten-ways-to-clean-your-data",
      ),
      article(
        "Membuat daftar menurun",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/get-started/create-a-drop-down-list",
      ),
      video(
        "Belajar Rumus TRIM untuk Merapikan Tulisan di Excel",
        "Tugas Kantor Tutorial",
        "https://www.youtube.com/watch?v=0k6k-dCajzg",
      ),
      video(
        "Cara Menghapus Baris Duplikat di Excel",
        "Asep Assafah",
        "https://www.youtube.com/watch?v=7bpYvg2koU4",
      ),
      video(
        "Cara Membuat Drop Down List di Excel",
        "KAMPUS OFFICE",
        "https://www.youtube.com/watch?v=aFEdCCPk_7A",
      ),
    ],
  },

  "ex-08": {
    introduction:
      "Ketika jumlah data semakin besar, membaca baris demi baris menjadi tidak efisien. PivotTable membantu merangkum data berdasarkan kategori sehingga pola dan perbandingan lebih mudah dipahami.",
    paragraphs: [
      "Susun sumber data dengan header yang jelas, lalu kelompokkan informasi berdasarkan dimensi seperti bulan, cabang, kategori, atau status. Hasil ringkasan dapat disajikan dalam PivotChart agar lebih mudah dibaca.",
      "Gunakan Conditional Formatting untuk menyoroti nilai penting, misalnya penjualan tertinggi, stok rendah, atau transaksi yang melewati batas tertentu.",
    ],
    targetPractice:
      "Buat PivotTable untuk merangkum total penjualan berdasarkan kategori dan bulan. Tambahkan grafik yang sesuai, lalu gunakan Conditional Formatting untuk menandai nilai penjualan tertinggi dan terendah.",
    resources: [
      article(
        "Membuat PivotTable untuk menganalisis data lembar kerja",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/get-started/create-a-pivottable-to-analyze-worksheet-data",
      ),
      article(
        "Menggunakan pemformatan bersyarat untuk menyorot informasi di Excel",
        "Microsoft Support",
        "https://support.microsoft.com/id-id/excel/use-conditional-formatting-to-highlight-information-in-excel",
      ),
      video(
        "30 Menit Jago Pivot Table",
        "Ignasius Ryan",
        "https://www.youtube.com/watch?v=BQi_nQeZBlY",
      ),
    ],
  },

  // ==========================================
  // CANVA
  // ==========================================

  "cn-00": {
    introduction:
      "Sebelum mulai mendesain, kamu perlu menyiapkan Canva sebagai ruang kerja desain grafis. Canva dapat digunakan langsung melalui browser maupun aplikasi desktop. Pada tahap ini, kamu akan mempelajari cara mengakses Canva, menyiapkan akun, dan mengenali lingkungan kerja sebelum membuat desain pertama.",

    paragraphs: [
      "Kamu dapat menggunakan Canva melalui website tanpa harus memasang aplikasi tambahan. Jika lebih nyaman bekerja menggunakan aplikasi komputer, Canva juga menyediakan aplikasi desktop untuk Windows dan macOS.",
      "Setelah masuk ke Canva, kenali halaman utama, pilihan template, editor desain, dan panel elemen. Siapkan juga folder khusus untuk menyimpan logo, foto, ilustrasi, serta aset lain yang akan digunakan dalam proyek.",
    ],

    targetPractice:
      "Buka Canva melalui browser atau aplikasi desktop. Masuk atau buat akun, kemudian buat satu desain kosong dengan ukuran sesuai kebutuhan, misalnya presentasi 16:9 atau unggahan persegi. Masukkan judul, satu foto, dan satu elemen grafis, lalu simpan desain tersebut.",

    resources: [
      appResource(
        "Akses Canva melalui browser",
        "Canva",
        "https://www.canva.com/",
      ),

      article(
        "Panduan mengunduh dan menggunakan Aplikasi Desktop Canva",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/canva-desktop-app/",
      ),
    ],
  },

  "cn-01": {
    introduction:
      "Tipografi membantu menyampaikan informasi dengan jelas sekaligus membentuk karakter visual desain. Pada tahap ini, kamu akan mengatur perbedaan antara judul, subjudul, dan teks isi agar pembaca mengetahui informasi yang harus diperhatikan lebih dahulu.",
    paragraphs: [
      "Gunakan ukuran, ketebalan, dan gaya font untuk membangun hierarki. Batasi jumlah jenis huruf agar desain tetap konsisten dan mudah dibaca.",
      "Perhatikan jarak antarhuruf, jarak antarbaris, perataan teks, serta kontras warna. CTA atau ajakan bertindak sebaiknya terlihat jelas tanpa mengalahkan informasi utama.",
    ],
    targetPractice:
      "Buat poster promosi sederhana yang memiliki judul utama, subjudul, informasi pendukung, dan CTA. Gunakan maksimal dua keluarga font dan pastikan urutan baca terlihat jelas.",
    resources: [
      article(
        "Kenapa setiap desain membutuhkan tiga level hierarki tipografi",
        "Canva",
        "https://www.canva.com/id_id/belajar/level-hierarki-tipografi/",
      ),
      article(
        "Memformat teks",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/format-text/",
      ),
      video(
        "Begini Caranya Memilih Font untuk Desainmu",
        "Canva Tutorial by Ina Afifah",
        "https://www.youtube.com/watch?v=HQthkRdi4g4",
      ),
    ],
  },

  "cn-02": {
    introduction:
      "Warna memberi kesan dan membantu audiens mengenali identitas sebuah brand. Pada tahap ini, kamu akan menyusun palet yang saling mendukung dan menerapkannya secara konsisten pada elemen desain.",
    paragraphs: [
      "Pilih warna utama, warna pendukung, dan warna aksen berdasarkan karakter brand. Perhatikan kontras antara teks dan latar belakang agar informasi tetap terbaca.",
      "Gunakan kode HEX untuk menjaga warna tetap konsisten pada berbagai desain. Simpan warna yang dipilih dalam palet atau Kit Merek bila fitur tersebut tersedia pada akunmu.",
    ],
    targetPractice:
      "Buat palet warna untuk sebuah brand fiktif yang terdiri dari warna utama, pendukung, dan aksen. Catat kode HEX setiap warna lalu terapkan palet tersebut pada satu desain promosi.",
    resources: [
      article(
        "20 palet warna unik dan kode warna HEX yang siap dipakai",
        "Canva",
        "https://www.canva.com/id_id/belajar/warna-unik-inspirasi/",
      ),
      article(
        "Menyiapkan dan menggunakan palet warna Kit Merek",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/color-palettes/",
      ),
      video(
        "Cara Menambah Palet Warna di Canva",
        "3 Dara Channel",
        "https://www.youtube.com/watch?v=NhV4pPcw7u0",
      ),
    ],
  },

  "cn-04": {
    introduction:
      "Layout mengatur bagaimana teks, gambar, dan elemen lain ditempatkan di dalam kanvas. Susunan yang baik membuat informasi lebih mudah dipahami dan membantu desain terlihat seimbang.",
    paragraphs: [
      "Gunakan alignment untuk menjaga elemen tetap sejajar dan proximity untuk mengelompokkan informasi yang saling berkaitan. Grid dapat membantu menjaga jarak dan konsistensi antarbagian.",
      "Whitespace bukan ruang yang terbuang. Ruang kosong memberi jeda visual agar desain tidak terasa penuh dan informasi utama lebih menonjol.",
    ],
    targetPractice:
      "Buat satu desain pengumuman yang memuat judul, ilustrasi, detail acara, dan CTA. Susun elemen dengan alignment konsisten, jarak yang seragam, dan ruang kosong yang cukup.",
    resources: [
      article(
        "Belajar desain grafis: 25 tips untuk pemula",
        "Canva",
        "https://www.canva.com/id_id/belajar/25-tips-desain-grafis-yang-epik-untuk-non-desainer/",
      ),
      video(
        "Dasar-Dasar Membuat Desain Grafis Menggunakan Canva",
        "Rutsri Pian",
        "https://www.youtube.com/watch?v=ML-ZEhghD2s",
      ),
    ],
  },

  "cn-05": {
    introduction:
      "Foto dan elemen grafis dapat memperkuat pesan desain apabila dipilih dan diolah dengan tepat. Pada tahap ini, kamu akan mempelajari cara menyesuaikan gambar agar menyatu dengan komposisi desain.",
    paragraphs: [
      "Gunakan crop untuk menentukan fokus gambar, sesuaikan pencahayaan dan warna agar foto terlihat konsisten, serta manfaatkan frame untuk menempatkan foto dalam bentuk tertentu.",
      "Atur ukuran dan posisi elemen grafis secara proporsional. Efek seperti bayangan sebaiknya digunakan secukupnya agar objek tetap terlihat jelas dan tidak mengganggu informasi utama.",
    ],
    targetPractice:
      "Buat satu desain promosi produk dengan foto utama, frame, dan sedikitnya dua elemen grafis. Sesuaikan crop serta pencahayaan foto, kemudian pastikan teks tetap menjadi bagian yang mudah dibaca.",
    resources: [
      article(
        "Edit foto dengan editor foto Canva",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/image-editor/",
      ),
      article(
        "Menggunakan bingkai dan memotong gambar menjadi bentuk",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/using-frames/",
      ),
      video(
        "Cara Memotong atau Crop Gambar dan Foto di Canva",
        "Kang Unix",
        "https://www.youtube.com/watch?v=Db3RlkHAT1Q",
      ),
    ],
  },

  "cn-06": {
    introduction:
      "Setiap format media sosial memiliki kebutuhan tampilan dan cara penyampaian informasi yang berbeda. Pada tahap ini, kamu akan merancang konten yang sesuai dengan karakter platform dan tetap konsisten dengan identitas brand.",
    paragraphs: [
      "Untuk carousel, susun informasi menjadi beberapa halaman dengan alur yang saling terhubung. Untuk Instagram Story, prioritaskan pesan yang ringkas dan visual yang nyaman dilihat melalui layar ponsel.",
      "Gunakan warna, font, dan gaya gambar yang konsisten. Sesuaikan ukuran kanvas dengan format unggahan sebelum mulai menyusun konten.",
    ],
    targetPractice:
      "Buat satu paket promosi untuk produk fiktif yang terdiri dari tiga halaman carousel dan satu Instagram Story. Pastikan seluruh desain menggunakan palet warna dan tipografi yang sama.",
    resources: [
      article(
        "Membuat karusel yang keren",
        "Canva Design School",
        "https://www.canva.com/id_id/design-school/resources/craft-click-worthy-carousels/",
      ),
      article(
        "Membuat cerita Instagram yang keren",
        "Canva Design School",
        "https://www.canva.com/id_id/design-school/lessons/create-standout-instagram-stories/",
      ),
      video(
        "Cara Bikin Carousel Instagram Nyambung dan Aesthetic di Canva",
        "Bikin Template",
        "https://www.youtube.com/watch?v=xuPXNAIOb38",
      ),
    ],
  },

  "cn-08": {
    introduction:
      "Desain yang selesai dibuat tetap perlu diperiksa sebelum digunakan. Pada tahap ini, kamu akan meninjau kembali keterbacaan, konsistensi, dan kesesuaian desain dengan kebutuhan pengguna atau brand.",
    paragraphs: [
      "Periksa ejaan, alignment, jarak, kontras, kualitas gambar, dan konsistensi antarhalaman. Catat masukan yang relevan, lakukan revisi, lalu bandingkan hasil sebelum dan sesudah perbaikan.",
      "Pilih format ekspor sesuai tujuan. PNG cocok untuk gambar dengan detail tajam atau transparansi, JPG untuk gambar yang lebih ringan, sedangkan PDF umum digunakan untuk dokumen dan kebutuhan cetak.",
    ],
    targetPractice:
      "Lakukan review pada paket desain yang sudah dibuat. Perbaiki minimal tiga temuan, rapikan nama file, lalu ekspor satu hasil ke PNG dan satu dokumen ke PDF sesuai kebutuhan penggunaannya.",
    resources: [
      article(
        "Mengunduh desain",
        "Pusat Bantuan Canva",
        "https://www.canva.com/id_id/help/downloading/",
      ),
    ],
  },

  // ==========================================
  // CAPCUT
  // ==========================================

  "cc-00": {
    introduction:
      "Sebelum melakukan penyuntingan video, kamu perlu menyiapkan CapCut sebagai aplikasi editing utama. CapCut tersedia untuk komputer maupun perangkat seluler. Pada tahap ini, kamu akan mempelajari cara mengunduh aplikasi, menyiapkan proyek, dan mengenali area kerja dasar sebelum mulai mengedit video.",

    paragraphs: [
      "Pilih versi CapCut sesuai perangkat yang digunakan. Kamu dapat memasangnya melalui situs resmi untuk komputer atau melalui toko aplikasi resmi pada perangkat seluler. Pastikan perangkat memenuhi persyaratan aplikasi sebelum melakukan instalasi.",
      "Setelah membuka CapCut, kenali area media, preview, timeline, serta panel pengaturan. Kelompokkan footage, audio, gambar, dan aset pendukung dalam folder yang mudah dikenali agar proses penyuntingan lebih teratur.",
    ],

    targetPractice:
      "Unduh dan pasang CapCut pada perangkat yang digunakan. Buka aplikasi, buat proyek video baru, lalu impor beberapa footage. Susun klip di timeline dan coba gunakan Split serta Trim untuk membuang bagian video yang tidak diperlukan.",

    resources: [
      appResource(
        "Panduan unduh dan instal CapCut",
        "Pusat Bantuan CapCut",
        "https://www.capcut.com/id-id/help/download-and-install",
        "Unduh & instal",
      ),

      article(
        "Tutorial CapCut untuk pemula (PC dan ponsel)",
        "CapCut",
        "https://www.capcut.com/id-id/resource/capcut-tutorial-for-beginners",
      ),
      video(
        "Tutorial CapCut untuk Pemula: Panduan Lengkap Editing Video",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU",
      ),
    ],
  },

  "cc-01": {
    introduction:
      "Audio yang tidak sinkron atau terlalu keras dapat mengganggu pengalaman menonton. Pada tahap ini, kamu akan mempelajari cara menyelaraskan trek audio dengan video, menyeimbangkan volume, dan menyiapkan hasil ekspor.",
    paragraphs: [
      "Tempatkan audio dan video pada timeline, lalu gunakan fitur sinkronisasi bila tersedia. Setelah itu, periksa kembali bagian awal, tengah, dan akhir klip untuk memastikan suara sesuai dengan gerakan atau adegan.",
      "Atur level suara vokal agar tetap terdengar jelas dibanding musik latar. Sebelum ekspor, periksa resolusi, frame rate, format file, dan durasi video sesuai kebutuhan platform.",
    ],
    targetPractice:
      "Gabungkan satu klip video dengan rekaman suara atau musik. Sinkronkan audio, atur volume agar suara utama tetap jelas, tambahkan fade-in atau fade-out bila diperlukan, lalu ekspor video percobaan.",
    resources: [
      article(
        "Cara menyinkronkan audio dan video",
        "CapCut",
        "https://www.capcut.com/id-id/resource/how-to-sync-audio-and-video",
      ),
      article(
        "Panduan CapCut: Ekstrak audio dari video di Web, PC, dan aplikasi",
        "CapCut",
        "https://www.capcut.com/id-id/resource/extract-audio-from-video-online",
      ),
      video(
        "Mengatur Waveform dan Audio di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=1975s",
      ),
    ],
  },

  "cc-02": {
    introduction:
      "Video pendek perlu menyampaikan pesan secara terarah dalam waktu yang terbatas. Pada tahap ini, kamu akan menyusun urutan cerita agar penonton memahami pesan sejak awal hingga penutup.",
    paragraphs: [
      "Mulai dengan hook yang menarik perhatian, lanjutkan dengan isi yang menjawab kebutuhan penonton, lalu tutup dengan kesimpulan atau ajakan bertindak. Setiap klip harus mendukung alur tersebut.",
      "Pacing berkaitan dengan durasi dan ritme pergantian klip. Potongan yang terlalu lambat dapat membuat video terasa monoton, sedangkan potongan terlalu cepat dapat membuat informasi sulit diikuti. Sesuaikan ritme dengan pesan dan musik.",
    ],
    targetPractice:
      "Buat kerangka video promosi berdurasi 20–30 detik dengan struktur hook, isi, dan penutup. Susun urutan footage, tentukan bagian yang perlu dipotong, dan pilih musik yang mendukung suasana video.",
    resources: [
      article(
        "5 video storytelling yang harus ditonton untuk mendapatkan inspirasi",
        "CapCut",
        "https://www.capcut.com/id-id/resource/storytelling-videos",
      ),
    ],
  },

  "cc-04": {
    introduction:
      "Footage yang direkam pada kondisi berbeda dapat memiliki tingkat kecerahan dan warna yang tidak sama. Color correction membantu memperbaiki ketidakseimbangan tersebut sebelum kamu membangun tampilan warna yang lebih artistik.",
    paragraphs: [
      "Mulailah dengan menyesuaikan exposure, brightness, contrast, white balance, dan saturation agar gambar terlihat wajar. Bandingkan klip yang berurutan supaya perubahan warna tidak terasa mendadak.",
      "Setelah koreksi dasar, gunakan color grading untuk membangun suasana visual tertentu. Terapkan penyesuaian secara konsisten dan hindari saturasi atau kontras berlebihan.",
    ],
    targetPractice:
      "Pilih dua footage dengan pencahayaan berbeda. Koreksi keduanya agar tampak seimbang, lalu terapkan penyesuaian warna ringan sehingga kedua klip terlihat berasal dari satu video yang sama.",
    resources: [
      article(
        "Master color grading dalam CapCut: mencapai kualitas sinematik dengan mudah",
        "CapCut",
        "https://www.capcut.com/id-id/resource/capcut-color-grading",
      ),
      video(
        "Koreksi Warna dan Filter di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=3282s",
      ),
    ],
  },

  "cc-05": {
    introduction:
      "Teks dan gerakan grafis dapat membantu menekankan informasi penting dalam video. Pada tahap ini, kamu akan menambahkan teks animasi, overlay, B-roll, serta gerakan sederhana menggunakan keyframe.",
    paragraphs: [
      "Gunakan animasi masuk, keluar, atau berulang sesuai fungsi teks. Pastikan durasi kemunculan teks cukup untuk dibaca dan tidak menutupi objek utama.",
      "Keyframe digunakan untuk menentukan perubahan properti pada titik waktu tertentu, misalnya posisi, skala, rotasi, atau opasitas. Dengan dua atau lebih keyframe, kamu dapat membuat gerakan zoom dan panning yang terkontrol.",
    ],
    targetPractice:
      "Buat video singkat yang memiliki judul animasi, satu overlay atau B-roll, serta gerakan zoom menggunakan keyframe. Pastikan gerakan tidak terlalu cepat dan teks tetap mudah dibaca.",
    resources: [
      article(
        "Cara menambahkan keyframe di CapCut PC",
        "CapCut",
        "https://www.capcut.com/id-id/resource/how-to-add-keyframes-in-capcut",
      ),
      article(
        "Cara menggunakan animasi teks online untuk membuat pesan Anda lebih menonjol",
        "CapCut",
        "https://www.capcut.com/id-id/resource/text-animation-online",
      ),
      video(
        "Membuat Gerakan dengan Keyframe di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=2897s",
      ),
      video(
        "Menambahkan Teks dan Animasi di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=3185s",
      ),
    ],
  },

  "cc-06": {
    introduction:
      "Sound design membantu membangun suasana dan memperjelas aksi yang terlihat di layar. Pada tahap ini, kamu akan memadukan suara utama, musik latar, narasi, dan efek suara agar mendukung cerita tanpa saling mengganggu.",
    paragraphs: [
      "Pilih efek suara sesuai konteks adegan, lalu tempatkan pada momen yang tepat di timeline. Atur volume, fade-in, dan fade-out agar perpindahan suara terasa alami.",
      "Musik latar sebaiknya mendukung suasana, bukan menutupi dialog atau narasi. Dengarkan hasil akhir menggunakan speaker atau headphone untuk memeriksa keseimbangan audio.",
    ],
    targetPractice:
      "Tambahkan musik latar dan sedikitnya tiga efek suara pada video pendek. Atur volume masing-masing agar narasi atau suara utama tetap jelas dan efek suara muncul tepat pada aksinya.",
    resources: [
      article(
        "Cara menambahkan atau mengganti narasi, musik, dan efek suara di CapCut",
        "CapCut",
        "https://www.capcut.com/id-id/resource/how-to-add-or-replace-voiceovers-music-and-sound-effects-in-capcut",
      ),
      video(
        "Menambahkan Musik dan Efek Suara di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=2471s",
      ),
    ],
  },

  "cc-08": {
    introduction:
      "Video yang akan diunggah ke platform berbeda perlu disesuaikan dengan bentuk layar dan kebiasaan penontonnya. Pada tahap ini, kamu akan menyiapkan rasio video, menjaga objek penting tetap terlihat, dan menambahkan caption.",
    paragraphs: [
      "Gunakan rasio 9:16 untuk konten vertikal seperti Reels, Shorts, dan TikTok, atau 16:9 untuk format layar lebar. Periksa safe area agar teks dan objek penting tidak tertutup elemen antarmuka platform.",
      "Auto Captions dapat membantu membuat subtitle dari audio, tetapi hasilnya tetap perlu diperiksa. Koreksi ejaan, tanda baca, pemenggalan kalimat, dan waktu tampil sebelum video diekspor.",
    ],
    targetPractice:
      "Edit satu video menjadi format vertikal 9:16. Pastikan subjek dan teks berada dalam area aman, buat Auto Captions, koreksi hasil transkripsi, lalu ekspor video untuk ditinjau.",
    resources: [
      article(
        "Cara termudah untuk mengubah rasio aspek video untuk platform sosial",
        "CapCut",
        "https://www.capcut.com/id-id/resource/change-video-aspect-ratio",
      ),
      article(
        "Bagaimana cara mengenali subtitle di CapCut?",
        "Pusat Bantuan CapCut",
        "https://www.capcut.com/id-id/help/how-to-recognise-subtitles",
      ),
      video(
        "Membuat Auto Captions di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=3015s",
      ),
      video(
        "Mengubah Video Horizontal Menjadi Vertikal",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=3895s",
      ),
      video(
        "Mengatur Ekspor Video di CapCut",
        "Metics Media",
        "https://www.youtube.com/watch?v=_MUtG5YcEKU&t=3986s",
      ),
    ],
  },
};
