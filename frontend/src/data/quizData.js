import { LESSON_DATA } from "./lessonData";

const q = (id, topicId, question, options, answerIndex, explanation) => ({
  id,
  topicId,
  question,
  options,
  answerIndex,
  explanation,
});

export const QUIZ_META = {
  "ex-03": {
    id: "ex-03",
    skillId: "excel",
    skillLabel: "Microsoft Excel",
    stageLabel: "TAHAP 03 • KUIS EVALUASI 1",
    title: "Kuis Evaluasi 1: Dasar Excel & Agregasi",
    subtitle:
      "Menguji pemahaman persiapan file, format sel, referensi sel, dan fungsi agregasi dasar.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["ex-00", "ex-01", "ex-02"],
  },
  "ex-07": {
    id: "ex-07",
    skillId: "excel",
    skillLabel: "Microsoft Excel",
    stageLabel: "TAHAP 07 • KUIS EVALUASI 2",
    title: "Kuis Evaluasi 2: Logika, Lookup, Data Cleaning & Analisis",
    subtitle:
      "Menguji pemahaman IF/AND/OR, SUMIF/COUNTIF, VLOOKUP/XLOOKUP/IFERROR, pembersihan data, serta PivotTable.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["ex-04", "ex-05", "ex-06", "ex-08"],
  },
  "cn-03": {
    id: "cn-03",
    skillId: "canva",
    skillLabel: "Canva",
    stageLabel: "TAHAP 03 • KUIS EVALUASI 1",
    title: "Kuis Evaluasi 1: Dasar Ruang Kerja, Tipografi & Warna",
    subtitle:
      "Menguji pemahaman persiapan akun/folder, ukuran kanvas, hierarki tipografi, dan palet warna brand.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["cn-00", "cn-01", "cn-02"],
  },
  "cn-07": {
    id: "cn-07",
    skillId: "canva",
    skillLabel: "Canva",
    stageLabel: "TAHAP 07 • KUIS EVALUASI 2",
    title: "Kuis Evaluasi 2: Layout, Olah Foto, Sosmed & Ekspor",
    subtitle:
      "Menguji pemahaman alignment, proximity, whitespace, olah foto/frame, carousel/story, dan format ekspor.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["cn-04", "cn-05", "cn-06", "cn-08"],
  },
  "cc-03": {
    id: "cc-03",
    skillId: "capcut",
    skillLabel: "CapCut",
    stageLabel: "TAHAP 03 • KUIS EVALUASI 1",
    title: "Kuis Evaluasi 1: Persiapan, Audio/Export & Storytelling",
    subtitle:
      "Menguji pemahaman setup proyek/footage, split/trim, sinkronisasi & level audio, ekspor, serta hook–isi–penutup dan pacing.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["cc-00", "cc-01", "cc-02"],
  },
  "cc-07": {
    id: "cc-07",
    skillId: "capcut",
    skillLabel: "CapCut",
    stageLabel: "TAHAP 07 • KUIS EVALUASI 2",
    title: "Kuis Evaluasi 2: Color, Keyframe, Audio, Rasio & Captions",
    subtitle:
      "Menguji pemahaman color correction/grading, animasi teks & keyframe, sound design, rasio 9:16/16:9, safe area, dan Auto Captions.",
    passScore: 80,
    questionCount: 10,
    sourceLessonIds: ["cc-04", "cc-05", "cc-06", "cc-08"],
  },
};

export const QUIZ_BANKS = {
  "ex-03": [
    q("ex03-01", "ex-00", "Apa perbedaan utama antara workbook dan worksheet di Microsoft Excel?", ["Workbook adalah satu file Excel, sedangkan worksheet adalah lembar kerja di dalamnya", "Worksheet adalah file .xlsx, sedangkan workbook hanya satu kolom", "Workbook hanya berisi grafik, sedangkan worksheet berisi rumus", "Tidak ada perbedaan karena keduanya berarti satu sel tunggal"], 0, "Satu file Excel disebut workbook yang dapat memuat banyak worksheet (lembar kerja)."),
    q("ex03-02", "ex-00", "Mengapa disarankan memisahkan data mentah, hasil pengolahan, dan ringkasan ke sheet berbeda?", ["Agar file lebih teratur, mudah dilacak, dan mengurangi risiko data asli tertimpa", "Karena Excel membatasi maksimal 10 baris data dalam satu sheet", "Agar rumus SUM tidak bisa membaca sel di sheet lain", "Supaya ukuran file otomatis mengecil hingga 0 KB"], 0, "Memisahkan sheet data mentah, proses, dan ringkasan menjaga struktur kerja tetap rapi dan aman."),
    q("ex03-03", "ex-00", "Bagaimana cara mulai memakai Excel jika belum menginstal aplikasi desktop di komputer?", ["Mengakses Excel untuk web melalui browser dengan akun Microsoft", "Mengubah ekstensi file gambar menjadi .xlsx", "Menghapus folder System32 lalu membuka browser", "Hanya bisa lewat aplikasi pihak ketiga tanpa akun"], 0, "Excel dapat digunakan lewat browser menggunakan Excel untuk web maupun aplikasi desktop."),
    q("ex03-04", "ex-00", "Contoh pembagian nama sheet yang tepat pada latihan awal administrasi Excel adalah...", ["Data Barang, Data Transaksi, dan Ringkasan", "Sheet1 saja untuk semua catatan tanpa judul", "Hanya satu kolom panjang di bagian bawah", "Menyimpan seluruh data ke file teks biasa"], 0, "Penamaan sheet yang jelas seperti Data Barang, Data Transaksi, dan Ringkasan mempermudah navigasi."),
    q("ex03-05", "ex-00", "Apa yang dimaksud dengan sel di dalam lembar kerja Excel?", ["Pertemuan antara satu kolom dan satu baris tempat data atau rumus disimpan", "Nama keseluruhan file Excel yang tersimpan di folder", "Tombol untuk menutup jendela aplikasi Excel", "Daftar seluruh font yang tersedia di komputer"], 0, "Sel adalah pertemuan baris, kolom, dan sel sebagai tempat menyimpan serta mengelola data."),
    q("ex03-06", "ex-01", "Fitur apa yang digunakan untuk mengatur format mata uang, tanggal, persentase, dan batas/perataan sel?", ["Format Cells", "Page Break Preview", "Freeze Panes saja", "Data Validation"], 0, "Format Cells mengatur mata uang, tanggal, persentase, jumlah desimal, serta batas dan perataan sel."),
    q("ex03-07", "ex-01", "Apa fungsi tanda dolar ($) pada referensi sel seperti $A$1?", ["Mengunci referensi sel agar tetap mengacu ke sel yang sama saat rumus disalin", "Mengubah nilai angka menjadi mata uang dolar AS secara otomatis", "Menghapus tanda minus pada angka negatif", "Mengunci lembar kerja agar tidak bisa dibuka orang lain"], 0, "Referensi absolut berguna ketika rumus harus selalu mengacu pada satu sel tertentu saat disalin."),
    q("ex03-08", "ex-01", "Apa perbedaan referensi sel relatif (A1) dan referensi absolut ($A$1) saat rumus disalin?", ["A1 menyesuaikan posisi saat disalin, sedangkan $A$1 tetap mengacu ke sel terkunci", "$A$1 selalu bergeser ke kanan, sedangkan A1 selalu diam di tempat", "A1 hanya bisa dipakai untuk teks, sedangkan $A$1 untuk angka", "Keduanya memiliki perilaku yang sama persis"], 0, "Referensi relatif seperti A1 menyesuaikan arah salinan, sedangkan absolut seperti $A$1 tetap terkunci."),
    q("ex03-09", "ex-01", "Mana contoh referensi sel campuran yang mengunci baris 1 sementara kolomnya tetap fleksibel?", ["A$1", "$A$1", "A1", "SUM(A1)"], 0, "Pada A$1, tanda $ mengunci baris 1 sehingga rumus tetap mengacu ke baris tersebut saat disalin."),
    q("ex03-10", "ex-01", "Mana contoh referensi sel campuran yang mengunci kolom A sementara barisnya tetap fleksibel?", ["$A1", "A$1", "$A$1", "AVERAGE(A1:A5)"], 0, "Pada $A1, tanda $ mengunci kolom A sehingga acuan kolom tidak berubah saat disalin."),
    q("ex03-11", "ex-02", "Fungsi Excel manakah yang digunakan untuk menjumlahkan nilai dalam suatu rentang sel?", ["SUM", "MIN", "COUNTA", "AVERAGE"], 0, "SUM digunakan untuk menjumlahkan nilai pada rentang sel."),
    q("ex03-12", "ex-02", "Fungsi apa yang tepat untuk menghitung nilai rata-rata dari sekumpulan angka?", ["AVERAGE", "MAX", "COUNT", "SUM"], 0, "AVERAGE menghitung rata-rata dari nilai-nilai pada rentang yang dipilih."),
    q("ex03-13", "ex-02", "Apa perbedaan utama antara COUNT dan COUNTA?", ["COUNT menghitung sel berisi angka, sedangkan COUNTA menghitung sel yang tidak kosong", "COUNTA hanya menghitung angka negatif, sedangkan COUNT menghitung teks", "COUNT menghitung jumlah worksheet, sedangkan COUNTA menghitung jumlah kolom", "Tidak ada perbedaan antara COUNT dan COUNTA"], 0, "COUNT menghitung sel berisi angka, sedangkan COUNTA menghitung sel yang tidak kosong."),
    q("ex03-14", "ex-02", "Fungsi manakah yang digunakan untuk mencari nilai terkecil dan nilai terbesar dalam rentang data?", ["MIN dan MAX", "SUM dan AVERAGE", "COUNT dan COUNTA", "MIN dan COUNT"], 0, "MIN dan MAX digunakan untuk menemukan nilai terkecil dan terbesar."),
    q("ex03-15", "ex-02", "Apa risiko jika rentang sel yang digunakan dalam rumus agregasi tidak tepat?", ["Hasil rekap dapat berbeda dari data sumber", "Excel akan langsung menutup file tanpa menyimpan", "Huruf kolom akan berubah menjadi angka romawi", "Semua sel di sheet akan terhapus"], 0, "Kesalahan memilih rentang dapat membuat hasil rekap berbeda dari data sumber."),
  ],

  "ex-07": [
    q("ex07-01", "ex-04", "Apa fungsi utama rumus IF di Microsoft Excel?", ["Mengembalikan hasil berbeda berdasarkan pengujian kondisi benar atau salah", "Menghapus baris yang mengandung teks huruf besar", "Mengurutkan data dari abjad Z ke A secara otomatis", "Menampilkan grafik batang dari dua kolom"], 0, "Fungsi IF mengembalikan hasil berbeda berdasarkan kondisi benar atau salah."),
    q("ex07-02", "ex-04", "Bagaimana fungsi AND dan OR membantu saat menguji kondisi?", ["AND menguji beberapa kondisi sekaligus (semua terpenuhi), sedangkan OR memenuhi minimal salah satu kondisi", "AND menghapus spasi, sedangkan OR mengurutkan tanggal", "Keduanya hanya menghitung sel kosong", "OR membalikkan hasil penjumlahan menjadi negatif"], 0, "AND dan OR membantu menguji lebih dari satu kondisi dalam pengambilan keputusan."),
    q("ex07-03", "ex-04", "Fungsi mana yang digunakan untuk menjumlahkan atau menghitung data yang memenuhi kriteria tertentu?", ["SUMIF dan COUNTIF", "MAX dan MIN", "TRIM dan COUNT", "SUM dan AVERAGE"], 0, "SUMIF dan COUNTIF digunakan untuk menjumlahkan atau menghitung data yang memenuhi kriteria."),
    q("ex07-04", "ex-04", "Mengapa kriteria pada rekap bersyarat perlu dipilih dengan jelas?", ["Agar hasil rekap dapat diperbarui ketika data sumber berubah", "Supaya rumus tidak perlu menggunakan tanda sama dengan (=)", "Agar data mentah otomatis terkunci dari pengeditan", "Supaya kolom angka berubah menjadi format tanggal"], 0, "Kriteria yang jelas membuat hasil rekap tetap akurat dan terbarui saat data sumber berubah."),
    q("ex07-05", "ex-05", "Apa fungsi utama VLOOKUP dalam mengelola data antar tabel?", ["Mencari nilai pada kolom pertama suatu tabel dan mengembalikan informasi dari kolom lain", "Menghitung rata-rata nilai dari seluruh sheet", "Menghapus spasi berlebih pada awal dan akhir teks", "Membuat grafik lingkaran otomatis"], 0, "VLOOKUP mencari nilai pada kolom pertama suatu tabel dan mengembalikan informasi dari kolom lain."),
    q("ex07-06", "ex-05", "Keunggulan apa yang dimiliki XLOOKUP dibanding VLOOKUP?", ["Lebih fleksibel, termasuk ketika kolom hasil berada di sebelah kiri kolom pencarian", "Hanya bisa mencari data yang diurutkan secara menurun", "Tidak memerlukan nilai kunci atau referensi sama sekali", "Hanya berfungsi jika tabel berada di lembar kerja yang sama"], 0, "XLOOKUP menawarkan pencarian yang lebih fleksibel, termasuk saat kolom hasil berada di sebelah kiri."),
    q("ex07-07", "ex-05", "Apa fungsi IFERROR saat digunakan bersama rumus pencarian data?", ["Menampilkan pesan pengganti ketika rumus menghasilkan kesalahan, misalnya saat kode tidak ditemukan", "Menggandakan seluruh baris data pada tabel master", "Mengubah format tanggal menjadi huruf kapital", "Menghitung total keseluruhan kolom secara otomatis"], 0, "IFERROR menampilkan pesan pengganti ketika rumus menghasilkan kesalahan."),
    q("ex07-08", "ex-05", "Apa yang perlu diperiksa agar rumus lookup berjalan akurat saat mencocokkan kode antar tabel?", ["Apakah format dan penulisan kode pada kedua tabel sudah konsisten", "Warna latar belakang pada tombol toolbar Excel", "Jumlah lembar kerja yang tidak terpakai", "Ukuran margin kertas saat mencetak"], 0, "Periksa apakah format dan penulisan kode pada kedua tabel sudah konsisten."),
    q("ex07-09", "ex-06", "Apa fungsi TRIM pada pembersihan data teks?", ["Membantu menghapus spasi yang tidak diperlukan", "Menghitung jumlah total baris yang mengandung angka", "Membuat daftar pilihan drop-down di dalam sel", "Menyaring data berdasarkan rentang tanggal"], 0, "TRIM digunakan untuk membantu menghapus spasi yang tidak diperlukan."),
    q("ex07-10", "ex-06", "Fitur apa yang digunakan untuk menangani baris ganda serta mengatur dan menampilkan data sesuai kebutuhan?", ["Remove Duplicates serta Sort dan Filter", "Format Painter dan Freeze Panes", "Word Wrap dan Merge Cells", "Print Area dan Gridlines"], 0, "Remove Duplicates menangani baris ganda, sedangkan Sort dan Filter mengatur dan menampilkan data."),
    q("ex07-11", "ex-06", "Apa fungsi Data Validation seperti daftar pilihan drop-down pada kolom Status atau Kategori?", ["Membatasi input pengguna dengan menyediakan daftar pilihan agar hasil lebih dapat dipercaya", "Menambahkan efek bayangan pada teks di dalam sel", "Menghitung jumlah karakter maksimal setiap sheet", "Menghubungkan file Excel ke basis data eksternal secara otomatis"], 0, "Data Validation dapat membatasi input pengguna, misalnya menyediakan daftar pilihan untuk Status atau Kategori."),
    q("ex07-12", "ex-06", "Mengapa disarankan memeriksa salinan data sebelum menghapus duplikat?", ["Agar data asli tetap aman", "Karena Remove Duplicates hanya bisa dijalankan pada file yang dikunci", "Supaya formula di dalam sel berubah menjadi gambar", "Agar header kolom ikut terhapus otomatis"], 0, "Selalu periksa salinan data sebelum menghapus duplikat agar data asli tetap aman."),
    q("ex07-13", "ex-08", "Apa kegunaan utama PivotTable saat jumlah data semakin besar?", ["Merangkum data berdasarkan kategori sehingga pola dan perbandingan lebih mudah dipahami", "Mengedit foto produk di dalam lembar kerja", "Mengganti nama file di folder komputer", "Menghapus seluruh baris kosong secara acak"], 0, "PivotTable membantu merangkum data berdasarkan kategori sehingga pola dan perbandingan mudah dipahami."),
    q("ex07-14", "ex-08", "Bagaimana ringkasan PivotTable dapat disajikan agar lebih mudah dibaca?", ["Melalui PivotChart berdasarkan dimensi seperti bulan, cabang, kategori, atau status", "Dengan mengubah angka menjadi teks acak", "Dengan menghapus header kolom sumber", "Dengan menyembunyikan seluruh nilai ringkasan"], 0, "Hasil ringkasan dari dimensi seperti bulan, cabang, kategori, atau status dapat disajikan dalam PivotChart."),
    q("ex07-15", "ex-08", "Apa fungsi Conditional Formatting dalam analisis data?", ["Menyoroti nilai penting seperti penjualan tertinggi, stok rendah, atau transaksi melewati batas", "Menghitung rata-rata seluruh kolom di sheet lain", "Mengubah orientasi halaman menjadi landscape", "Menggabungkan dua file Excel menjadi satu"], 0, "Conditional Formatting menyoroti nilai penting seperti penjualan tertinggi, stok rendah, atau batas tertentu."),
  ],

  "cn-03": [
    q("cn03-01", "cn-00", "Bagaimana cara mulai mengakses Canva tanpa memasang aplikasi tambahan di komputer?", ["Menggunakan Canva melalui website/browser tanpa harus memasang aplikasi tambahan", "Menginstal sistem operasi baru terlebih dahulu", "Mengubah file gambar menjadi kode HTML", "Menghubungkan kabel printer ke monitor"], 0, "Canva dapat digunakan langsung melalui browser maupun aplikasi desktop untuk Windows dan macOS."),
    q("cn03-02", "cn-00", "Apa manfaat menyiapkan folder khusus untuk logo, foto, ilustrasi, dan aset lain di Canva?", ["Agar aset yang akan digunakan dalam proyek tersimpan rapi dan mudah diakses", "Menghilangkan kebutuhan mengatur ukuran kanvas", "Mengubah semua gambar menjadi vektor secara otomatis", "Menonaktifkan fitur undo pada editor"], 0, "Menyiapkan folder khusus untuk logo, foto, ilustrasi, dan aset lain membantu kerapian proyek."),
    q("cn03-03", "cn-00", "Bagian apa saja yang perlu dikenali setelah masuk ke Canva sebelum membuat desain pertama?", ["Halaman utama, pilihan template, editor desain, dan panel elemen", "Pengaturan registry sistem operasi", "Panel pengaturan jaringan Wi-Fi", "Menu kompilasi kode sumber"], 0, "Setelah masuk ke Canva, kenali halaman utama, pilihan template, editor desain, dan panel elemen."),
    q("cn03-04", "cn-00", "Contoh ukuran kanvas yang disebutkan pada latihan awal tahap persiapan Canva adalah...", ["Presentasi 16:9 atau unggahan persegi", "Kertas struk kasir 58mm saja", "Kanvas tak terbatas tanpa batas tepi", "Ukuran khusus layar jam tangan saja"], 0, "Latihan awal dapat dimulai dengan membuat desain kosong seperti presentasi 16:9 atau unggahan persegi."),
    q("cn03-05", "cn-00", "Untuk sistem operasi apa aplikasi desktop Canva tersedia sesuai materi cn-00?", ["Windows dan macOS", "Hanya Linux server tanpa antarmuka", "Hanya perangkat kasir POS", "Hanya kalkulator grafik"], 0, "Canva menyediakan aplikasi desktop untuk Windows dan macOS selain akses melalui website."),
    q("cn03-06", "cn-01", "Apa fungsi utama membangun hierarki tipografi dalam sebuah desain?", ["Mengatur perbedaan judul, subjudul, dan teks isi agar pembaca tahu informasi mana yang diperhatikan lebih dulu", "Membuat semua teks memiliki ukuran dan gaya yang sama persis", "Menyembunyikan teks utama agar tidak terbaca", "Menambah jumlah jenis font sebanyak mungkin"], 0, "Hierarki tipografi mengatur perbedaan judul, subjudul, dan teks isi agar urutan baca jelas."),
    q("cn03-07", "cn-01", "Mengapa jumlah jenis huruf disarankan dibatasi dalam sebuah desain?", ["Agar desain tetap konsisten dan mudah dibaca", "Karena Canva hanya menyediakan dua font di seluruh sistem", "Supaya warna teks berubah secara acak", "Agar ukuran file selalu lebih besar"], 0, "Membatasi jumlah jenis huruf menjaga desain tetap konsisten dan mudah dibaca."),
    q("cn03-08", "cn-01", "Aspek apa saja yang perlu diperhatikan agar tipografi nyaman dibaca?", ["Jarak antarhuruf, jarak antarbaris, perataan teks, serta kontras warna", "Hanya jumlah tanda seru di akhir kalimat", "Kecepatan animasi pada seluruh tombol", "Jumlah halaman dalam satu file"], 0, "Jarak antarhuruf, jarak antarbaris, perataan teks, dan kontras warna memengaruhi keterbacaan."),
    q("cn03-09", "cn-01", "Bagaimana seharusnya CTA atau ajakan bertindak tampil pada poster promosi?", ["Terlihat jelas tanpa mengalahkan informasi utama", "Sangat kecil hingga nyaris tidak terlihat", "Menutupi seluruh judul utama desain", "Memakai warna yang sama persis dengan latar belakang"], 0, "CTA sebaiknya terlihat jelas tanpa mengalahkan informasi utama."),
    q("cn03-10", "cn-01", "Komponen apa saja yang perlu ada pada latihan poster promosi di tahap tipografi?", ["Judul utama, subjudul, informasi pendukung, dan CTA (maksimal dua keluarga font)", "Hanya satu kata tanpa keterangan", "Daftar kode warna HEX saja", "Kosong tanpa teks"], 0, "Poster promosi sederhana memuat judul utama, subjudul, informasi pendukung, dan CTA."),
    q("cn03-11", "cn-02", "Apa peran warna dalam identitas sebuah brand?", ["Memberi kesan dan membantu audiens mengenali identitas brand", "Menggantikan seluruh isi teks pada desain", "Menentukan jumlah kata dalam paragraf", "Menghapus kebutuhan tata letak"], 0, "Warna memberi kesan dan membantu audiens mengenali identitas sebuah brand."),
    q("cn03-12", "cn-02", "Tiga jenis warna apa yang disusun dalam palet brand pada tahap cn-02?", ["Warna utama, warna pendukung, dan warna aksen", "Warna panas, warna dingin, dan warna transparan saja", "Hitam, putih, dan abu-abu saja", "Merah, kuning, dan biru primer wajib"], 0, "Palet disusun dari warna utama, warna pendukung, dan warna aksen sesuai karakter brand."),
    q("cn03-13", "cn-02", "Mengapa kode HEX digunakan saat menerapkan palet warna pada berbagai desain?", ["Untuk menjaga warna tetap konsisten pada berbagai desain", "Karena warna tidak bisa dipilih secara visual", "Untuk mengompres ukuran gambar menjadi ZIP", "Agar font otomatis menjadi miring"], 0, "Kode HEX membantu menjaga warna tetap konsisten pada berbagai desain."),
    q("cn03-14", "cn-02", "Apa yang perlu diperhatikan antara teks dan latar belakang saat memilih warna?", ["Kontras agar informasi tetap terbaca", "Memilih warna yang hampir sama agar menyatu total", "Menggunakan warna paling terang untuk semua elemen", "Menghindari penggunaan warna pendukung"], 0, "Perhatikan kontras antara teks dan latar belakang agar informasi tetap terbaca."),
    q("cn03-15", "cn-02", "Di mana warna yang dipilih dapat disimpan agar mudah dipakai kembali bila fitur tersedia di akun?", ["Dalam palet atau Kit Merek", "Di folder sistem operasi", "Di pengaturan resolusi layar", "Di riwayat unduhan browser"], 0, "Warna yang dipilih dapat disimpan dalam palet atau Kit Merek bila fitur tersebut tersedia."),
  ],

  "cn-07": [
    q("cn07-01", "cn-04", "Apa fungsi alignment dan proximity dalam penyusunan layout?", ["Alignment menjaga elemen tetap sejajar dan proximity mengelompokkan informasi yang saling berkaitan", "Alignment menambah efek suara dan proximity mengubah warna teks", "Keduanya menghapus ruang kosong di kanvas", "Alignment menggandakan jumlah halaman secara otomatis"], 0, "Alignment menjaga elemen sejajar dan proximity mengelompokkan informasi yang saling berkaitan."),
    q("cn07-02", "cn-04", "Bagaimana grid membantu proses menata elemen di dalam layout?", ["Membantu menjaga jarak dan konsistensi antarbagian", "Menghapus seluruh gambar pada kanvas", "Mengunci warna agar tidak bisa diganti", "Menambah jumlah halaman secara otomatis"], 0, "Grid membantu menjaga jarak dan konsistensi antarbagian."),
    q("cn07-03", "cn-04", "Apa peran whitespace (ruang kosong) dalam desain?", ["Memberi jeda visual agar desain tidak terasa penuh dan informasi utama lebih menonjol", "Menandakan desain belum selesai dikerjakan", "Menyembunyikan kesalahan ejaan", "Membuat ukuran file menjadi sangat kecil"], 0, "Whitespace memberi jeda visual agar desain tidak terasa penuh dan informasi utama lebih menonjol."),
    q("cn07-04", "cn-05", "Apa fungsi crop dan frame saat mengolah foto di Canva?", ["Crop menentukan fokus gambar dan frame menempatkan foto dalam bentuk tertentu", "Crop mengubah foto menjadi tabel dan frame menghapus warna", "Keduanya menambah jumlah kata pada teks", "Crop mengunci ukuran kanvas selamanya"], 0, "Crop menentukan fokus gambar dan frame menempatkan foto dalam bentuk tertentu."),
    q("cn07-05", "cn-05", "Mengapa pencahayaan dan warna foto perlu disesuaikan?", ["Agar foto terlihat konsisten dan menyatu dengan komposisi desain", "Supaya foto menjadi buram sepenuhnya", "Agar teks di atas foto menghilang", "Supaya ukuran kanvas mengecil otomatis"], 0, "Penyesuaian pencahayaan dan warna membuat foto menyatu dengan komposisi desain."),
    q("cn07-06", "cn-05", "Bagaimana sebaiknya penggunaan efek seperti bayangan pada elemen desain?", ["Digunakan secukupnya agar objek tetap jelas dan tidak mengganggu informasi utama", "Dipakai di setiap elemen dengan ketebalan maksimal", "Digunakan untuk menutupi seluruh teks", "Dipakai tanpa memperhatikan keterbacaan"], 0, "Efek seperti bayangan sebaiknya digunakan secukupnya agar tidak mengganggu informasi utama."),
    q("cn07-07", "cn-06", "Apa yang perlu diperhatikan saat menyusun informasi pada carousel media sosial?", ["Menyusun informasi menjadi beberapa halaman dengan alur yang saling terhubung", "Membuat setiap halaman tanpa keterkaitan tema", "Menulis satu paragraf sangat panjang di tiap slide tanpa jeda", "Mengabaikan konsistensi identitas brand"], 0, "Untuk carousel, susun informasi menjadi beberapa halaman dengan alur yang saling terhubung."),
    q("cn07-08", "cn-06", "Apa yang diprioritaskan saat merancang konten untuk Instagram Story?", ["Pesan yang ringkas dan visual yang nyaman dilihat melalui layar ponsel", "Tabel data berukuran sangat kecil dan padat", "Orientasi cetak majalah A4 horizontal", "Mengabaikan kenyamanan baca di ponsel"], 0, "Untuk Instagram Story, prioritaskan pesan yang ringkas dan visual nyaman dilihat di layar ponsel."),
    q("cn07-09", "cn-06", "Apa yang perlu disesuaikan sebelum mulai menyusun konten media sosial?", ["Ukuran kanvas dengan format unggahan serta penggunaan warna, font, dan gaya gambar yang konsisten", "Menghapus identitas brand", "Mengubah seluruh teks menjadi gambar buram", "Menonaktifkan penyimpanan desain"], 0, "Sesuaikan ukuran kanvas dengan format unggahan dan jaga konsistensi warna, font, serta gaya gambar."),
    q("cn07-10", "cn-06", "Dalam latihan tahap cn-06, paket promosi produk fiktif terdiri dari...", ["Tiga halaman carousel dan satu Instagram Story dengan palet warna serta tipografi yang sama", "Satu halaman kosong tanpa gambar", "Hanya daftar harga teks polos", "Video berdurasi satu jam"], 0, "Latihan cn-06 membuat tiga halaman carousel dan satu Instagram Story yang konsisten."),
    q("cn07-11", "cn-08", "Hal apa saja yang perlu diperiksa saat meninjau kembali desain sebelum digunakan?", ["Ejaan, alignment, jarak, kontras, kualitas gambar, dan konsistensi antarhalaman", "Hanya jumlah klik pada menu pengaturan", "Kecepatan koneksi internet saat membuka file", "Urutan alfabet nama font di daftar"], 0, "Periksa ejaan, alignment, jarak, kontras, kualitas gambar, dan konsistensi antarhalaman."),
    q("cn07-12", "cn-08", "Kapan format ekspor PNG cocok dipilih?", ["Untuk gambar dengan detail tajam atau transparansi", "Untuk mengedit struktur dokumen teks multi-halaman", "Untuk membuat presentasi interaktif dengan transisi slide", "Untuk menyimpan rekaman suara"], 0, "PNG cocok untuk gambar dengan detail tajam atau transparansi."),
    q("cn07-13", "cn-08", "Kapan format ekspor JPG cocok dipilih?", ["Untuk gambar yang lebih ringan", "Untuk transparansi latar belakang", "Untuk mencetak buku multi-halaman standar cetak", "Untuk mengekspor klip video berdurasi panjang"], 0, "JPG cocok untuk gambar yang lebih ringan."),
    q("cn07-14", "cn-08", "Kapan format ekspor PDF umum digunakan?", ["Untuk dokumen dan kebutuhan cetak", "Untuk menambahkan efek suara latar", "Untuk memotong durasi video", "Untuk membuat animasi keyframe"], 0, "PDF umum digunakan untuk dokumen dan kebutuhan cetak."),
    q("cn07-15", "cn-08", "Apa yang dilakukan pada tahap review dan revisi sebelum mengekspor hasil akhir?", ["Mencatat masukan yang relevan, melakukan revisi, lalu membandingkan hasil sebelum dan sesudah perbaikan", "Menghapus seluruh elemen desain", "Mengabaikan ejaan dan kontras", "Mengunci file agar tidak bisa diunduh"], 0, "Catat masukan yang relevan, lakukan revisi, lalu bandingkan hasil sebelum dan sesudah perbaikan."),
  ],

  "cc-03": [
    q("cc03-01", "cc-00", "Di mana saja CapCut tersedia sesuai materi tahap persiapan?", ["Untuk komputer maupun perangkat seluler", "Hanya untuk printer thermal", "Hanya untuk server tanpa layar", "Hanya untuk pemutar DVD"], 0, "CapCut tersedia untuk komputer maupun perangkat seluler."),
    q("cc03-02", "cc-00", "Mengapa footage, audio, gambar, dan aset pendukung perlu dikelompokkan dalam folder?", ["Agar proses penyuntingan lebih teratur dan mudah dikenali", "Supaya durasi video otomatis menjadi 10 detik", "Agar fitur Split tidak muncul di timeline", "Supaya suara latar otomatis terhapus"], 0, "Mengelompokkan aset dalam folder membantu proses penyuntingan lebih teratur."),
    q("cc03-03", "cc-00", "Bagian apa saja yang dikenali setelah membuka CapCut pada tahap persiapan?", ["Area media, preview, timeline, dan panel pengaturan", "Pengaturan BIOS komputer", "Daftar aplikasi terinstal di Windows", "Pengaturan format partisi hard disk"], 0, "Setelah membuka CapCut, kenali area media, preview, timeline, dan panel pengaturan."),
    q("cc03-04", "cc-00", "Apa kegunaan Split dan Trim pada latihan awal di timeline?", ["Memotong dan membuang bagian video yang tidak diperlukan", "Mengubah warna seluruh video menjadi gelap", "Menambahkan subtitle otomatis berbahasa asing", "Menggandakan ukuran resolusi layar monitor"], 0, "Split dan Trim digunakan untuk memotong dan membuang bagian video yang tidak diperlukan."),
    q("cc03-05", "cc-00", "Apa yang perlu dipastikan sebelum melakukan instalasi CapCut?", ["Perangkat memenuhi persyaratan aplikasi", "Menghapus seluruh file di folder dokumen", "Mematikan layar selama instalasi berlangsung", "Mengubah tanggal sistem ke tahun 1990"], 0, "Pastikan perangkat memenuhi persyaratan aplikasi sebelum melakukan instalasi."),
    q("cc03-06", "cc-01", "Apa dampak audio yang tidak sinkron atau terlalu keras terhadap penonton?", ["Dapat mengganggu pengalaman menonton", "Membuat klip video otomatis terhapus dari timeline", "Mengubah rasio video menjadi persegi", "Menghilangkan seluruh warna pada gambar"], 0, "Audio yang tidak sinkron atau terlalu keras dapat mengganggu pengalaman menonton."),
    q("cc03-07", "cc-01", "Bagaimana pengaturan level suara vokal dibanding musik latar yang tepat?", ["Suara vokal tetap terdengar jelas dibanding musik latar", "Musik latar dibuat jauh lebih keras daripada vokal", "Suara vokal dimatikan seluruhnya saat musik berjalan", "Volume keduanya dibuat nol"], 0, "Atur level suara vokal agar tetap terdengar jelas dibanding musik latar."),
    q("cc03-08", "cc-01", "Hal apa saja yang diperiksa sebelum ekspor pada tahap cc-01?", ["Resolusi, frame rate, format file, dan durasi video sesuai kebutuhan platform", "Hanya warna ikon aplikasi di desktop", "Jumlah folder kosong di drive C", "Bahasa sistem operasi printer"], 0, "Sebelum ekspor, periksa resolusi, frame rate, format file, dan durasi video sesuai kebutuhan platform."),
    q("cc03-09", "cc-01", "Mengapa bagian awal, tengah, dan akhir klip perlu diperiksa kembali setelah sinkronisasi audio?", ["Untuk memastikan suara sesuai dengan gerakan atau adegan", "Karena sinkronisasi otomatis selalu menghapus musik", "Supaya durasi video bertambah otomatis", "Agar teks caption hilang"], 0, "Periksa kembali bagian awal, tengah, dan akhir klip untuk memastikan suara sesuai gerakan atau adegan."),
    q("cc03-10", "cc-01", "Apa fungsi fade-in atau fade-out pada latihan audio di tahap cc-01?", ["Membantu transisi masuk dan keluar suara lebih halus", "Menghapus bagian tengah video", "Mengubah huruf pada judul", "Mempercepat gerakan kamera dua kali lipat"], 0, "Fade-in atau fade-out membantu transisi suara terasa lebih halus bila diperlukan."),
    q("cc03-11", "cc-02", "Apa urutan struktur cerita yang dijelaskan pada materi storytelling video pendek?", ["Hook yang menarik perhatian, isi yang menjawab kebutuhan penonton, lalu kesimpulan atau ajakan bertindak", "Penutup di awal, tanpa isi, lalu diakhiri daftar pustaka", "Satu adegan panjang tanpa pembuka maupun penutup", "Hanya menampilkan logo selama 30 detik"], 0, "Mulai dengan hook, lanjutkan dengan isi yang menjawab kebutuhan penonton, lalu kesimpulan atau ajakan bertindak."),
    q("cc03-12", "cc-02", "Apa yang berkaitan dengan pacing dalam penyuntingan video?", ["Durasi dan ritme pergantian klip", "Jenis font yang dipakai pada judul utama", "Format kompresi file saat diunduh", "Jumlah warna pada palet brand"], 0, "Pacing berkaitan dengan durasi dan ritme pergantian klip."),
    q("cc03-13", "cc-02", "Apa risiko potongan yang terlalu lambat atau terlalu cepat?", ["Potongan terlalu lambat bisa terasa monoton, sedangkan terlalu cepat bisa membuat informasi sulit diikuti", "Tidak berpengaruh sama sekali pada penonton", "Membuat file video otomatis berubah format", "Menghapus seluruh trek musik"], 0, "Potongan terlalu lambat dapat terasa monoton, sedangkan terlalu cepat dapat membuat informasi sulit diikuti."),
    q("cc03-14", "cc-02", "Dengan apa ritme potongan (pacing) dan pemilihan musik disesuaikan?", ["Disesuaikan dengan pesan dan suasana video", "Dipilih secara acak tanpa melihat isi", "Selalu memakai ritme tercepat di semua adegan", "Disesuaikan dengan ukuran file mentah saja"], 0, "Sesuaikan ritme dengan pesan dan pilih musik yang mendukung suasana video."),
    q("cc03-15", "cc-02", "Dalam latihan tahap cc-02, berapa durasi kerangka video promosi yang disusun?", ["20–30 detik dengan struktur hook, isi, dan penutup", "2 jam penuh tanpa potongan", "1 detik saja", "5 menit khusus kredit akhir"], 0, "Latihan cc-02 menyusun kerangka video promosi berdurasi 20–30 detik dengan hook, isi, dan penutup."),
  ],

  "cc-07": [
    q("cc07-01", "cc-04", "Apa fungsi color correction sebelum membangun tampilan warna lebih artistik?", ["Memperbaiki ketidakseimbangan kecerahan dan warna pada footage yang direkam pada kondisi berbeda", "Menghapus seluruh suara pada video", "Menambahkan animasi teks otomatis", "Mengubah rasio layar menjadi vertikal"], 0, "Color correction membantu memperbaiki ketidakseimbangan kecerahan dan warna antar klip."),
    q("cc07-02", "cc-04", "Penyesuaian apa saja yang disebutkan untuk membuat gambar terlihat wajar pada color correction?", ["Exposure, brightness, contrast, white balance, dan saturation", "Volume vokal, echo, dan bass", "Kecepatan putar teks subtitle", "Ukuran margin kertas cetak"], 0, "Sesuaikan exposure, brightness, contrast, white balance, dan saturation agar gambar terlihat wajar."),
    q("cc07-03", "cc-04", "Apa yang perlu diperhatikan saat melakukan color grading setelah koreksi dasar?", ["Membangun suasana visual secara konsisten dan menghindari saturasi atau kontras berlebihan", "Membuat saturasi dan kontras setinggi mungkin di semua klip", "Menghapus klip yang berurutan", "Mengubah durasi klip menjadi nol"], 0, "Gunakan color grading untuk membangun suasana visual secara konsisten dan hindari saturasi/kontras berlebihan."),
    q("cc07-04", "cc-05", "Apa fungsi keyframe dalam editing video?", ["Menentukan perubahan properti pada titik waktu tertentu, seperti posisi, skala, rotasi, atau opasitas", "Menghapus seluruh trek audio secara otomatis", "Mengubah format file menjadi PDF", "Menambah jumlah slide presentasi"], 0, "Keyframe menentukan perubahan properti pada titik waktu tertentu (posisi, skala, rotasi, atau opasitas)."),
    q("cc07-05", "cc-05", "Gerakan apa yang dapat dibuat dengan dua atau lebih keyframe?", ["Gerakan zoom dan panning yang terkontrol", "Pemotongan audio otomatis", "Penghapusan batas layar", "Penggantian bahasa aplikasi"], 0, "Dengan dua atau lebih keyframe, kamu dapat membuat gerakan zoom dan panning yang terkontrol."),
    q("cc07-06", "cc-05", "Apa yang perlu dipastikan saat menambahkan animasi teks?", ["Durasi kemunculan cukup untuk dibaca dan tidak menutupi objek utama", "Teks muncul sangat singkat agar tidak terbaca", "Teks menutupi seluruh wajah pembicara", "Animasi teks selalu berulang tanpa batas di seluruh layar"], 0, "Pastikan durasi kemunculan teks cukup untuk dibaca dan tidak menutupi objek utama."),
    q("cc07-07", "cc-06", "Apa fungsi sound design dalam sebuah video?", ["Membangun suasana dan memperjelas aksi yang terlihat di layar", "Menggantikan seluruh gambar dengan teks", "Mempercepat video menjadi sepuluh kali lipat", "Menghapus seluruh narasi"], 0, "Sound design membantu membangun suasana dan memperjelas aksi yang terlihat di layar."),
    q("cc07-08", "cc-06", "Bagaimana penempatan efek suara dan musik latar yang tepat pada sound design?", ["Efek suara sesuai konteks pada momen tepat, dan musik latar mendukung suasana tanpa menutupi dialog/narasi", "Musik latar selalu lebih keras daripada narasi", "Efek suara diletakkan acak tanpa memperhatikan momen aksi", "Seluruh suara dimatikan sebelum ekspor"], 0, "Tempatkan efek suara sesuai konteks pada momen tepat dan jaga musik latar agar tidak menutupi dialog/narasi."),
    q("cc07-09", "cc-06", "Bagaimana cara memeriksa keseimbangan audio hasil sound design?", ["Mendengarkan hasil akhir menggunakan speaker atau headphone", "Melihatnya hanya dari warna latar belakang", "Menghitung jumlah huruf pada judul", "Mengekspornya tanpa memutar ulang"], 0, "Dengarkan hasil akhir menggunakan speaker atau headphone untuk memeriksa keseimbangan audio."),
    q("cc07-10", "cc-08", "Rasio video apa yang digunakan untuk konten vertikal seperti Reels, Shorts, dan TikTok?", ["9:16", "16:9", "4:3 horizontal cetak", "1:100"], 0, "Gunakan rasio 9:16 untuk konten vertikal seperti Reels, Shorts, dan TikTok."),
    q("cc07-11", "cc-08", "Rasio video apa yang digunakan untuk format layar lebar?", ["16:9", "9:16", "2:19", "1:45"], 0, "Gunakan rasio 16:9 untuk format layar lebar."),
    q("cc07-12", "cc-08", "Apa tujuan memeriksa safe area saat menyiapkan video untuk platform berbeda?", ["Agar teks dan objek penting tidak tertutup elemen antarmuka platform", "Menghapus seluruh audio dari video", "Mengubah warna video menjadi hitam putih", "Menambah durasi video menjadi satu jam"], 0, "Periksa safe area agar teks dan objek penting tidak tertutup elemen antarmuka platform."),
    q("cc07-13", "cc-08", "Mengapa hasil Auto Captions tetap perlu diperiksa sebelum video diekspor?", ["Untuk mengoreksi ejaan, tanda baca, pemenggalan kalimat, dan waktu tampil", "Karena Auto Captions selalu menghasilkan teks kosong", "Karena Auto Captions menghapus klip video", "Karena Auto Captions mengubah resolusi layar"], 0, "Koreksi ejaan, tanda baca, pemenggalan kalimat, dan waktu tampil sebelum video diekspor."),
    q("cc07-14", "cc-08", "Dalam latihan tahap cc-08, video diedit menjadi format apa?", ["Format vertikal 9:16 dengan area aman, Auto Captions terkoreksi, lalu diekspor", "Format teks polos tanpa video", "Gambar diam tanpa audio", "Dokumen PDF multi-halaman"], 0, "Latihan cc-08 mengedit video ke format vertikal 9:16, memeriksa area aman, mengoreksi Auto Captions, lalu mengekspor."),
    q("cc07-15", "cc-04", "Mengapa klip yang berurutan perlu dibandingkan saat melakukan color correction?", ["Supaya perubahan warna tidak terasa mendadak", "Agar durasi tiap klip menjadi sama persis", "Agar suara musik hilang di antara klip", "Supaya resolusi turun otomatis"], 0, "Bandingkan klip yang berurutan supaya perubahan warna tidak terasa mendadak."),
  ],
};

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getQuizMeta(quizId) {
  return QUIZ_META[quizId] || QUIZ_META["ex-03"];
}

export function getQuizResources(quizId) {
  const meta = getQuizMeta(quizId);
  const items = [];
  (meta.sourceLessonIds || []).forEach((lessonId) => {
    const lesson = LESSON_DATA[lessonId];
    if (lesson?.resources) {
      lesson.resources.forEach((res) => {
        items.push({ ...res, lessonId });
      });
    }
  });
  return items;
}

export function getQuizTopics(quizId) {
  const meta = getQuizMeta(quizId);
  return (meta.sourceLessonIds || [])
    .map((lessonId) => {
      const lesson = LESSON_DATA[lessonId];
      if (!lesson) return null;
      return {
        id: lessonId,
        title: lesson.title,
      };
    })
    .filter(Boolean);
}

export function buildQuizSession(quizId, count = 15) {
  const bank = QUIZ_BANKS[quizId] || QUIZ_BANKS["ex-03"];
  const pickedQuestions = shuffleArray(bank).slice(
    0,
    Math.min(count, bank.length),
  );

  return pickedQuestions.map((item) => {
    const indexedOptions = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.answerIndex,
    }));
    const shuffledOptions = shuffleArray(indexedOptions);
    const nextAnswerIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      ...item,
      options: shuffledOptions.map((opt) => opt.text),
      answerIndex: nextAnswerIndex,
    };
  });
}