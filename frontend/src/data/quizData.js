import { LESSON_DATA } from "./lessonData.js";

export const QUIZ_META = {
  "ex-03": {
    "id": "ex-03",
    "skillId": "excel",
    "skillLabel": "Microsoft Excel",
    "stageLabel": "TAHAP 03 • KUIS EVALUASI 1",
    "title": "Kuis Evaluasi 1: Dasar Excel & Agregasi",
    "subtitle": "Menguji pemahaman persiapan file, format sel, referensi sel, dan fungsi agregasi dasar.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "ex-00",
      "ex-01",
      "ex-02"
    ]
  },
  "ex-07": {
    "id": "ex-07",
    "skillId": "excel",
    "skillLabel": "Microsoft Excel",
    "stageLabel": "TAHAP 07 • KUIS EVALUASI 2",
    "title": "Kuis Evaluasi 2: Logika, Lookup, Data Cleaning & Analisis",
    "subtitle": "Menguji pemahaman IF/AND/OR, SUMIF/COUNTIF, VLOOKUP/XLOOKUP/IFERROR, pembersihan data, serta PivotTable.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "ex-04",
      "ex-05",
      "ex-06",
      "ex-08"
    ]
  },
  "cn-03": {
    "id": "cn-03",
    "skillId": "canva",
    "skillLabel": "Canva",
    "stageLabel": "TAHAP 03 • KUIS EVALUASI 1",
    "title": "Kuis Evaluasi 1: Dasar Ruang Kerja, Tipografi & Warna",
    "subtitle": "Menguji pemahaman persiapan akun/folder, ukuran kanvas, hierarki tipografi, dan palet warna brand.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "cn-00",
      "cn-01",
      "cn-02"
    ]
  },
  "cn-07": {
    "id": "cn-07",
    "skillId": "canva",
    "skillLabel": "Canva",
    "stageLabel": "TAHAP 07 • KUIS EVALUASI 2",
    "title": "Kuis Evaluasi 2: Layout, Olah Foto, Sosmed & Ekspor",
    "subtitle": "Menguji pemahaman alignment, proximity, whitespace, olah foto/frame, carousel/story, dan format ekspor.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "cn-04",
      "cn-05",
      "cn-06",
      "cn-08"
    ]
  },
  "cc-03": {
    "id": "cc-03",
    "skillId": "capcut",
    "skillLabel": "CapCut",
    "stageLabel": "TAHAP 03 • KUIS EVALUASI 1",
    "title": "Kuis Evaluasi 1: Persiapan, Audio/Export & Storytelling",
    "subtitle": "Menguji pemahaman setup proyek/footage, split/trim, sinkronisasi & level audio, ekspor, serta hook–isi–penutup dan pacing.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "cc-00",
      "cc-01",
      "cc-02"
    ]
  },
  "cc-07": {
    "id": "cc-07",
    "skillId": "capcut",
    "skillLabel": "CapCut",
    "stageLabel": "TAHAP 07 • KUIS EVALUASI 2",
    "title": "Kuis Evaluasi 2: Color, Keyframe, Audio, Rasio & Captions",
    "subtitle": "Menguji pemahaman color correction/grading, animasi teks & keyframe, sound design, rasio 9:16/16:9, safe area, dan Auto Captions.",
    "passScore": 80,
    "questionCount": 10,
    "sourceLessonIds": [
      "cc-04",
      "cc-05",
      "cc-06",
      "cc-08"
    ]
  }
};

export const QUIZ_BANKS = {
  "ex-03": [
    {
      "id": "ex03-01",
      "topicId": "ex-00",
      "relatedStepId": "ex-00",
      "question": "Apa perbedaan utama antara workbook dan worksheet di Microsoft Excel?",
      "explanation": "Satu file Excel disebut workbook yang dapat memuat banyak worksheet (lembar kerja).",
      "options": [
        {
          "id": "9112d317-e20c-48bb-9c97-b3eb8a4a6535",
          "text": "Workbook adalah satu file Excel, sedangkan worksheet adalah lembar kerja di dalamnya"
        },
        {
          "id": "0d9767f0-1cc0-46c7-b9dc-4ca68e14c8eb",
          "text": "Tidak ada perbedaan karena keduanya berarti satu sel tunggal"
        },
        {
          "id": "42bdf849-a2cc-44c5-a2c1-32c8b58903c4",
          "text": "Worksheet adalah file .xlsx, sedangkan workbook hanya satu kolom"
        },
        {
          "id": "247f00fd-e457-4c35-bf42-9bfd66643544",
          "text": "Workbook hanya berisi grafik, sedangkan worksheet berisi rumus"
        }
      ]
    },
    {
      "id": "ex03-02",
      "topicId": "ex-00",
      "relatedStepId": "ex-00",
      "question": "Mengapa disarankan memisahkan data mentah, hasil pengolahan, dan ringkasan ke sheet berbeda?",
      "explanation": "Memisahkan sheet data mentah, proses, dan ringkasan menjaga struktur kerja tetap rapi dan aman.",
      "options": [
        {
          "id": "e1d72882-4ea7-4fb4-81a1-d435f78d6499",
          "text": "Agar rumus SUM tidak bisa membaca sel di sheet lain"
        },
        {
          "id": "82d4baa5-4ac1-4ba6-9cd2-245a5fe3c1fd",
          "text": "Agar file lebih teratur, mudah dilacak, dan mengurangi risiko data asli tertimpa"
        },
        {
          "id": "c976070d-6861-417c-a63a-6d7f7eb0657e",
          "text": "Supaya ukuran file otomatis mengecil hingga 0 KB"
        },
        {
          "id": "64a8432c-e1fa-473b-bd6e-bf5ab34e2b84",
          "text": "Karena Excel membatasi maksimal 10 baris data dalam satu sheet"
        }
      ]
    },
    {
      "id": "ex03-03",
      "topicId": "ex-00",
      "relatedStepId": "ex-00",
      "question": "Bagaimana cara mulai memakai Excel jika belum menginstal aplikasi desktop di komputer?",
      "explanation": "Excel dapat digunakan lewat browser menggunakan Excel untuk web maupun aplikasi desktop.",
      "options": [
        {
          "id": "ac88f7a8-9d98-48f2-b71f-6aea027095f0",
          "text": "Mengubah ekstensi file gambar menjadi .xlsx"
        },
        {
          "id": "0da80327-8d01-4ad9-bce9-6ad75b5498e8",
          "text": "Mengakses Excel untuk web melalui browser dengan akun Microsoft"
        },
        {
          "id": "a5a425d5-a335-41fb-bb9b-90c950808553",
          "text": "Hanya bisa lewat aplikasi pihak ketiga tanpa akun"
        },
        {
          "id": "b02285e8-7919-48d0-b91b-04f9437bdfda",
          "text": "Menghapus folder System32 lalu membuka browser"
        }
      ]
    },
    {
      "id": "ex03-04",
      "topicId": "ex-00",
      "relatedStepId": "ex-00",
      "question": "Contoh pembagian nama sheet yang tepat pada latihan awal administrasi Excel adalah...",
      "explanation": "Penamaan sheet yang jelas seperti Data Barang, Data Transaksi, dan Ringkasan mempermudah navigasi.",
      "options": [
        {
          "id": "a6877c6a-338b-4616-99d4-bd0851f4e8f4",
          "text": "Menyimpan seluruh data ke file teks biasa"
        },
        {
          "id": "a879602e-0674-4920-8c6c-098f86f45a6c",
          "text": "Data Barang, Data Transaksi, dan Ringkasan"
        },
        {
          "id": "840a9900-6829-4dc4-81ef-cd6acd57d5e3",
          "text": "Hanya satu kolom panjang di bagian bawah"
        },
        {
          "id": "563e159f-c44d-4c1b-ae72-4d45777ae700",
          "text": "Sheet1 saja untuk semua catatan tanpa judul"
        }
      ]
    },
    {
      "id": "ex03-05",
      "topicId": "ex-00",
      "relatedStepId": "ex-00",
      "question": "Apa yang dimaksud dengan sel di dalam lembar kerja Excel?",
      "explanation": "Sel adalah pertemuan baris, kolom, dan sel sebagai tempat menyimpan serta mengelola data.",
      "options": [
        {
          "id": "a2b1b101-5e4e-4b19-a59c-2818a14b0bcf",
          "text": "Nama keseluruhan file Excel yang tersimpan di folder"
        },
        {
          "id": "9c189762-91ed-415c-ac88-e8395f36a9f4",
          "text": "Tombol untuk menutup jendela aplikasi Excel"
        },
        {
          "id": "962872c1-8b5f-4564-b6f9-89bb10691676",
          "text": "Pertemuan antara satu kolom dan satu baris tempat data atau rumus disimpan"
        },
        {
          "id": "5787630e-5ee9-4971-92f2-7e3b422723a1",
          "text": "Daftar seluruh font yang tersedia di komputer"
        }
      ]
    },
    {
      "id": "ex03-06",
      "topicId": "ex-01",
      "relatedStepId": "ex-01",
      "question": "Fitur apa yang digunakan untuk mengatur format mata uang, tanggal, persentase, dan batas/perataan sel?",
      "explanation": "Format Cells mengatur mata uang, tanggal, persentase, jumlah desimal, serta batas dan perataan sel.",
      "options": [
        {
          "id": "46af521a-0a3c-4ebf-9d75-d9857ef465a9",
          "text": "Freeze Panes saja"
        },
        {
          "id": "bd5f03f9-b612-451e-89ff-eb0088ae6a8f",
          "text": "Page Break Preview"
        },
        {
          "id": "6f0df8e3-72b3-48f8-8e9e-4e1b0ff23654",
          "text": "Data Validation"
        },
        {
          "id": "84818697-df40-457f-849c-ef951ba4580f",
          "text": "Format Cells"
        }
      ]
    },
    {
      "id": "ex03-07",
      "topicId": "ex-01",
      "relatedStepId": "ex-01",
      "question": "Apa fungsi tanda dolar ($) pada referensi sel seperti $A$1?",
      "explanation": "Referensi absolut berguna ketika rumus harus selalu mengacu pada satu sel tertentu saat disalin.",
      "options": [
        {
          "id": "05189e0b-afe1-44f0-a9fa-d7a99f53348b",
          "text": "Mengubah nilai angka menjadi mata uang dolar AS secara otomatis"
        },
        {
          "id": "bf333611-1e5e-4c42-849a-0ac20664d036",
          "text": "Mengunci referensi sel agar tetap mengacu ke sel yang sama saat rumus disalin"
        },
        {
          "id": "400b962f-0ac0-4ef9-804b-7ea4a4f9536b",
          "text": "Menghapus tanda minus pada angka negatif"
        },
        {
          "id": "a3105b80-2af7-423c-ae80-250cb908a733",
          "text": "Mengunci lembar kerja agar tidak bisa dibuka orang lain"
        }
      ]
    },
    {
      "id": "ex03-08",
      "topicId": "ex-01",
      "relatedStepId": "ex-01",
      "question": "Apa perbedaan referensi sel relatif (A1) dan referensi absolut ($A$1) saat rumus disalin?",
      "explanation": "Referensi relatif seperti A1 menyesuaikan arah salinan, sedangkan absolut seperti $A$1 tetap terkunci.",
      "options": [
        {
          "id": "d93adc4c-cc0b-4081-a2d7-220b4f038072",
          "text": "$A$1 selalu bergeser ke kanan, sedangkan A1 selalu diam di tempat"
        },
        {
          "id": "f0875836-14e6-4536-89f0-f320a13c91f7",
          "text": "A1 hanya bisa dipakai untuk teks, sedangkan $A$1 untuk angka"
        },
        {
          "id": "ef967e6a-1230-4025-a4ff-29d83f609ccb",
          "text": "A1 menyesuaikan posisi saat disalin, sedangkan $A$1 tetap mengacu ke sel terkunci"
        },
        {
          "id": "61ae7987-4527-4e5c-af99-595d9d9a27cc",
          "text": "Keduanya memiliki perilaku yang sama persis"
        }
      ]
    },
    {
      "id": "ex03-09",
      "topicId": "ex-01",
      "relatedStepId": "ex-01",
      "question": "Mana contoh referensi sel campuran yang mengunci baris 1 sementara kolomnya tetap fleksibel?",
      "explanation": "Pada A$1, tanda $ mengunci baris 1 sehingga rumus tetap mengacu ke baris tersebut saat disalin.",
      "options": [
        {
          "id": "0f650810-bbf0-4d4c-b14a-266d7c1e626c",
          "text": "$A$1"
        },
        {
          "id": "a79881d5-39be-4f13-93a8-c245fab4182e",
          "text": "SUM(A1)"
        },
        {
          "id": "c4abc00d-6a7e-4162-871e-4cba8e9275c2",
          "text": "A1"
        },
        {
          "id": "9f1b6da6-b3c5-47cb-a8c4-6120bf46c3ab",
          "text": "A$1"
        }
      ]
    },
    {
      "id": "ex03-10",
      "topicId": "ex-01",
      "relatedStepId": "ex-01",
      "question": "Mana contoh referensi sel campuran yang mengunci kolom A sementara barisnya tetap fleksibel?",
      "explanation": "Pada $A1, tanda $ mengunci kolom A sehingga acuan kolom tidak berubah saat disalin.",
      "options": [
        {
          "id": "39b28a48-653e-4154-85d6-6f0680a7c7b7",
          "text": "AVERAGE(A1:A5)"
        },
        {
          "id": "261b6f50-4012-4b6b-9132-b2231a7170c7",
          "text": "A$1"
        },
        {
          "id": "f0202e9e-f619-401e-965e-10956d6e402f",
          "text": "$A$1"
        },
        {
          "id": "e897ee35-53b1-4400-9e33-f1528fc6c9bd",
          "text": "$A1"
        }
      ]
    },
    {
      "id": "ex03-11",
      "topicId": "ex-02",
      "relatedStepId": "ex-02",
      "question": "Fungsi Excel manakah yang digunakan untuk menjumlahkan nilai dalam suatu rentang sel?",
      "explanation": "SUM digunakan untuk menjumlahkan nilai pada rentang sel.",
      "options": [
        {
          "id": "8d0b7328-59cf-4ee2-8e48-01a43ca62daa",
          "text": "AVERAGE"
        },
        {
          "id": "a031127c-b340-4009-b429-1e2f218870bc",
          "text": "SUM"
        },
        {
          "id": "8c391ce3-0d0d-432a-9edb-4b81faf1508a",
          "text": "COUNTA"
        },
        {
          "id": "a7938e7f-ab8f-4409-868c-722d1ccb0538",
          "text": "MIN"
        }
      ]
    },
    {
      "id": "ex03-12",
      "topicId": "ex-02",
      "relatedStepId": "ex-02",
      "question": "Fungsi apa yang tepat untuk menghitung nilai rata-rata dari sekumpulan angka?",
      "explanation": "AVERAGE menghitung rata-rata dari nilai-nilai pada rentang yang dipilih.",
      "options": [
        {
          "id": "8fcaaf75-a93e-442b-a5e8-202848ab1efc",
          "text": "SUM"
        },
        {
          "id": "e86035c3-867c-4635-b1ca-a52044eff521",
          "text": "COUNT"
        },
        {
          "id": "d694ebe9-ece8-4290-8f99-a2af5092ebe9",
          "text": "AVERAGE"
        },
        {
          "id": "3c95d228-369a-4288-ad08-389a572cddce",
          "text": "MAX"
        }
      ]
    },
    {
      "id": "ex03-13",
      "topicId": "ex-02",
      "relatedStepId": "ex-02",
      "question": "Apa perbedaan utama antara COUNT dan COUNTA?",
      "explanation": "COUNT menghitung sel berisi angka, sedangkan COUNTA menghitung sel yang tidak kosong.",
      "options": [
        {
          "id": "9ef84470-8406-47ed-8cbb-ec40f439bf8a",
          "text": "COUNT menghitung sel berisi angka, sedangkan COUNTA menghitung sel yang tidak kosong"
        },
        {
          "id": "e890fdbc-de78-45cb-aaeb-a561b58d3ccf",
          "text": "Tidak ada perbedaan antara COUNT dan COUNTA"
        },
        {
          "id": "f08e3e5a-9a89-4f69-93f7-d56ae541e2a2",
          "text": "COUNTA hanya menghitung angka negatif, sedangkan COUNT menghitung teks"
        },
        {
          "id": "f4123429-909d-4aef-bf33-f37396753f47",
          "text": "COUNT menghitung jumlah worksheet, sedangkan COUNTA menghitung jumlah kolom"
        }
      ]
    },
    {
      "id": "ex03-14",
      "topicId": "ex-02",
      "relatedStepId": "ex-02",
      "question": "Fungsi manakah yang digunakan untuk mencari nilai terkecil dan nilai terbesar dalam rentang data?",
      "explanation": "MIN dan MAX digunakan untuk menemukan nilai terkecil dan terbesar.",
      "options": [
        {
          "id": "b0ca80c1-fb9d-43d6-9ed9-2eb592569c68",
          "text": "SUM dan AVERAGE"
        },
        {
          "id": "48736d73-371e-478b-a2a8-87f2c9368d2d",
          "text": "MIN dan MAX"
        },
        {
          "id": "dd2db678-8e3a-4013-a968-9d0ea74babbd",
          "text": "MIN dan COUNT"
        },
        {
          "id": "f0c0758b-8b1b-47e2-9c37-ecd9e1a48c7e",
          "text": "COUNT dan COUNTA"
        }
      ]
    },
    {
      "id": "ex03-15",
      "topicId": "ex-02",
      "relatedStepId": "ex-02",
      "question": "Apa risiko jika rentang sel yang digunakan dalam rumus agregasi tidak tepat?",
      "explanation": "Kesalahan memilih rentang dapat membuat hasil rekap berbeda dari data sumber.",
      "options": [
        {
          "id": "eff9bc3c-f655-411e-af96-29b36e078982",
          "text": "Semua sel di sheet akan terhapus"
        },
        {
          "id": "d1227ad5-ab8a-4637-98ca-94b579338b41",
          "text": "Huruf kolom akan berubah menjadi angka romawi"
        },
        {
          "id": "291cf47b-bf2b-44d5-88a5-068c2f9c9ece",
          "text": "Hasil rekap dapat berbeda dari data sumber"
        },
        {
          "id": "99d66605-61a1-43d8-b0b6-cac0aeb16877",
          "text": "Excel akan langsung menutup file tanpa menyimpan"
        }
      ]
    }
  ],
  "ex-07": [
    {
      "id": "ex07-01",
      "topicId": "ex-04",
      "relatedStepId": "ex-04",
      "question": "Apa fungsi utama rumus IF di Microsoft Excel?",
      "explanation": "Fungsi IF mengembalikan hasil berbeda berdasarkan kondisi benar atau salah.",
      "options": [
        {
          "id": "37123a04-f086-4ab2-864f-067248abc80d",
          "text": "Menghapus baris yang mengandung teks huruf besar"
        },
        {
          "id": "98e2b80f-ba30-4979-9242-2b418fc842e4",
          "text": "Menampilkan grafik batang dari dua kolom"
        },
        {
          "id": "f2e7e824-9a77-42d3-9aa6-7110ee7f71d5",
          "text": "Mengembalikan hasil berbeda berdasarkan pengujian kondisi benar atau salah"
        },
        {
          "id": "4efd6592-8865-49c7-9723-bd8e0659ebb2",
          "text": "Mengurutkan data dari abjad Z ke A secara otomatis"
        }
      ]
    },
    {
      "id": "ex07-02",
      "topicId": "ex-04",
      "relatedStepId": "ex-04",
      "question": "Bagaimana fungsi AND dan OR membantu saat menguji kondisi?",
      "explanation": "AND dan OR membantu menguji lebih dari satu kondisi dalam pengambilan keputusan.",
      "options": [
        {
          "id": "3f2e42bd-5320-4a6f-aa9b-098a6543d10a",
          "text": "Keduanya hanya menghitung sel kosong"
        },
        {
          "id": "84624a5e-afa3-4628-a9ff-9487dfbb9f81",
          "text": "AND menghapus spasi, sedangkan OR mengurutkan tanggal"
        },
        {
          "id": "3e8507dd-bf14-45e1-a018-d2b0225455c4",
          "text": "OR membalikkan hasil penjumlahan menjadi negatif"
        },
        {
          "id": "5e297cfb-5ab7-49d5-8cf6-59e946779893",
          "text": "AND menguji beberapa kondisi sekaligus (semua terpenuhi), sedangkan OR memenuhi minimal salah satu kondisi"
        }
      ]
    },
    {
      "id": "ex07-03",
      "topicId": "ex-04",
      "relatedStepId": "ex-04",
      "question": "Fungsi mana yang digunakan untuk menjumlahkan atau menghitung data yang memenuhi kriteria tertentu?",
      "explanation": "SUMIF dan COUNTIF digunakan untuk menjumlahkan atau menghitung data yang memenuhi kriteria.",
      "options": [
        {
          "id": "36cca726-dec8-4772-8b09-9637cdb1f22e",
          "text": "TRIM dan COUNT"
        },
        {
          "id": "9a4811cc-ebf4-4c63-8f3a-9a48e88494bb",
          "text": "SUMIF dan COUNTIF"
        },
        {
          "id": "588c3c98-4d50-4ebc-9e8f-5bc37a527511",
          "text": "SUM dan AVERAGE"
        },
        {
          "id": "4cbdd11f-3aa6-487f-b182-0c5de4364ec4",
          "text": "MAX dan MIN"
        }
      ]
    },
    {
      "id": "ex07-04",
      "topicId": "ex-04",
      "relatedStepId": "ex-04",
      "question": "Mengapa kriteria pada rekap bersyarat perlu dipilih dengan jelas?",
      "explanation": "Kriteria yang jelas membuat hasil rekap tetap akurat dan terbarui saat data sumber berubah.",
      "options": [
        {
          "id": "68962c58-eabf-444e-a492-5678957087dc",
          "text": "Supaya rumus tidak perlu menggunakan tanda sama dengan (=)"
        },
        {
          "id": "070752a7-d284-430b-97d5-c071637adf80",
          "text": "Supaya kolom angka berubah menjadi format tanggal"
        },
        {
          "id": "919d9770-e865-493d-984f-1bfd8481e2f6",
          "text": "Agar hasil rekap dapat diperbarui ketika data sumber berubah"
        },
        {
          "id": "0b97c9c3-b35b-4299-b5a0-9c4ef798d1a4",
          "text": "Agar data mentah otomatis terkunci dari pengeditan"
        }
      ]
    },
    {
      "id": "ex07-05",
      "topicId": "ex-05",
      "relatedStepId": "ex-05",
      "question": "Apa fungsi utama VLOOKUP dalam mengelola data antar tabel?",
      "explanation": "VLOOKUP mencari nilai pada kolom pertama suatu tabel dan mengembalikan informasi dari kolom lain.",
      "options": [
        {
          "id": "8fedfb50-3c61-4cc1-bf39-73d129fe46fe",
          "text": "Membuat grafik lingkaran otomatis"
        },
        {
          "id": "1e8acc9a-50a4-4a15-afa9-7aebd76be8b1",
          "text": "Mencari nilai pada kolom pertama suatu tabel dan mengembalikan informasi dari kolom lain"
        },
        {
          "id": "4b16c27b-75db-4cb2-946a-be27202234b6",
          "text": "Menghapus spasi berlebih pada awal dan akhir teks"
        },
        {
          "id": "ee00158f-68b6-45dc-82ce-be3c50db3720",
          "text": "Menghitung rata-rata nilai dari seluruh sheet"
        }
      ]
    },
    {
      "id": "ex07-06",
      "topicId": "ex-05",
      "relatedStepId": "ex-05",
      "question": "Keunggulan apa yang dimiliki XLOOKUP dibanding VLOOKUP?",
      "explanation": "XLOOKUP menawarkan pencarian yang lebih fleksibel, termasuk saat kolom hasil berada di sebelah kiri.",
      "options": [
        {
          "id": "42c178df-8c0e-408e-9489-4255354d6079",
          "text": "Tidak memerlukan nilai kunci atau referensi sama sekali"
        },
        {
          "id": "1797cc71-9088-453a-984c-def345a7cd64",
          "text": "Hanya berfungsi jika tabel berada di lembar kerja yang sama"
        },
        {
          "id": "1c209585-33d5-44f7-8064-eb63859741c0",
          "text": "Lebih fleksibel, termasuk ketika kolom hasil berada di sebelah kiri kolom pencarian"
        },
        {
          "id": "44e24a70-b9c0-4b86-9067-a1c7fa609074",
          "text": "Hanya bisa mencari data yang diurutkan secara menurun"
        }
      ]
    },
    {
      "id": "ex07-07",
      "topicId": "ex-05",
      "relatedStepId": "ex-05",
      "question": "Apa fungsi IFERROR saat digunakan bersama rumus pencarian data?",
      "explanation": "IFERROR menampilkan pesan pengganti ketika rumus menghasilkan kesalahan.",
      "options": [
        {
          "id": "bb45893f-d292-4bb8-9048-630b9bfb6bc0",
          "text": "Menampilkan pesan pengganti ketika rumus menghasilkan kesalahan, misalnya saat kode tidak ditemukan"
        },
        {
          "id": "0e27605d-a867-43b7-bdbf-38f39a8edce3",
          "text": "Menggandakan seluruh baris data pada tabel master"
        },
        {
          "id": "e13ff1cd-8eb2-4e28-a4e4-2f7bd93c5f0e",
          "text": "Mengubah format tanggal menjadi huruf kapital"
        },
        {
          "id": "e6a4750b-3fb5-40ce-be71-2f24a32e13f5",
          "text": "Menghitung total keseluruhan kolom secara otomatis"
        }
      ]
    },
    {
      "id": "ex07-08",
      "topicId": "ex-05",
      "relatedStepId": "ex-05",
      "question": "Apa yang perlu diperiksa agar rumus lookup berjalan akurat saat mencocokkan kode antar tabel?",
      "explanation": "Periksa apakah format dan penulisan kode pada kedua tabel sudah konsisten.",
      "options": [
        {
          "id": "7ff40c11-ff06-4fca-94b0-0361c147f749",
          "text": "Jumlah lembar kerja yang tidak terpakai"
        },
        {
          "id": "53762be3-badb-44db-b164-a9dfd5e98a5e",
          "text": "Ukuran margin kertas saat mencetak"
        },
        {
          "id": "00334bf2-51a9-42ae-9975-7b80cfeb8eb8",
          "text": "Apakah format dan penulisan kode pada kedua tabel sudah konsisten"
        },
        {
          "id": "54d35684-327d-4ea0-9b41-69962812c881",
          "text": "Warna latar belakang pada tombol toolbar Excel"
        }
      ]
    },
    {
      "id": "ex07-09",
      "topicId": "ex-06",
      "relatedStepId": "ex-06",
      "question": "Apa fungsi TRIM pada pembersihan data teks?",
      "explanation": "TRIM digunakan untuk membantu menghapus spasi yang tidak diperlukan.",
      "options": [
        {
          "id": "9b97c8f3-39e2-441f-a6a8-ea4bf941ee73",
          "text": "Membantu menghapus spasi yang tidak diperlukan"
        },
        {
          "id": "2d6f8d56-3cc2-40c6-b0f2-72cdc7bd99bf",
          "text": "Menghitung jumlah total baris yang mengandung angka"
        },
        {
          "id": "2a47b10b-7325-4afd-bbbe-af4416ebf6e3",
          "text": "Menyaring data berdasarkan rentang tanggal"
        },
        {
          "id": "cd3612c0-fca6-431a-9937-4a36f4151744",
          "text": "Membuat daftar pilihan drop-down di dalam sel"
        }
      ]
    },
    {
      "id": "ex07-10",
      "topicId": "ex-06",
      "relatedStepId": "ex-06",
      "question": "Fitur apa yang digunakan untuk menangani baris ganda serta mengatur dan menampilkan data sesuai kebutuhan?",
      "explanation": "Remove Duplicates menangani baris ganda, sedangkan Sort dan Filter mengatur dan menampilkan data.",
      "options": [
        {
          "id": "3e5665e4-1e15-4f54-b492-09d35e6c47f2",
          "text": "Word Wrap dan Merge Cells"
        },
        {
          "id": "83a3b279-ed8b-4be6-a6b7-ff5add84f7cd",
          "text": "Print Area dan Gridlines"
        },
        {
          "id": "0c3ba212-e2e3-45ef-97c7-c4046b0547a4",
          "text": "Format Painter dan Freeze Panes"
        },
        {
          "id": "75a28f1d-1b01-43f5-9056-59f9b5123eb7",
          "text": "Remove Duplicates serta Sort dan Filter"
        }
      ]
    },
    {
      "id": "ex07-11",
      "topicId": "ex-06",
      "relatedStepId": "ex-06",
      "question": "Apa fungsi Data Validation seperti daftar pilihan drop-down pada kolom Status atau Kategori?",
      "explanation": "Data Validation dapat membatasi input pengguna, misalnya menyediakan daftar pilihan untuk Status atau Kategori.",
      "options": [
        {
          "id": "7c31f267-8235-4d28-b885-7331c3d679eb",
          "text": "Membatasi input pengguna dengan menyediakan daftar pilihan agar hasil lebih dapat dipercaya"
        },
        {
          "id": "c7c26400-1aa0-4992-9e85-e6e0a343e409",
          "text": "Menghubungkan file Excel ke basis data eksternal secara otomatis"
        },
        {
          "id": "5b6c6b59-45dd-4cdd-8e5b-56040361efa8",
          "text": "Menghitung jumlah karakter maksimal setiap sheet"
        },
        {
          "id": "f2538111-ab31-42f6-aabb-bab1ddb5de8b",
          "text": "Menambahkan efek bayangan pada teks di dalam sel"
        }
      ]
    },
    {
      "id": "ex07-12",
      "topicId": "ex-06",
      "relatedStepId": "ex-06",
      "question": "Mengapa disarankan memeriksa salinan data sebelum menghapus duplikat?",
      "explanation": "Selalu periksa salinan data sebelum menghapus duplikat agar data asli tetap aman.",
      "options": [
        {
          "id": "446a102b-92e8-404b-b71e-4b3f3e4dfb55",
          "text": "Karena Remove Duplicates hanya bisa dijalankan pada file yang dikunci"
        },
        {
          "id": "2e04871a-cfbd-4ee4-ac86-f97cec00f019",
          "text": "Supaya formula di dalam sel berubah menjadi gambar"
        },
        {
          "id": "c68a13bd-0600-4717-b00b-7e0c9ca20ec8",
          "text": "Agar header kolom ikut terhapus otomatis"
        },
        {
          "id": "c0ef865a-f391-4047-a1d2-63cc17cc4d0c",
          "text": "Agar data asli tetap aman"
        }
      ]
    },
    {
      "id": "ex07-13",
      "topicId": "ex-08",
      "relatedStepId": "ex-08",
      "question": "Apa kegunaan utama PivotTable saat jumlah data semakin besar?",
      "explanation": "PivotTable membantu merangkum data berdasarkan kategori sehingga pola dan perbandingan mudah dipahami.",
      "options": [
        {
          "id": "b4162866-9ca9-43e7-bf5e-8a2ba59ff7b1",
          "text": "Menghapus seluruh baris kosong secara acak"
        },
        {
          "id": "a3c3e822-c97c-40ca-b900-12ff1cf38439",
          "text": "Merangkum data berdasarkan kategori sehingga pola dan perbandingan lebih mudah dipahami"
        },
        {
          "id": "d87cd3c3-d5a7-425a-842d-5a04bea40da7",
          "text": "Mengganti nama file di folder komputer"
        },
        {
          "id": "c9119da2-a4a2-41cd-b738-f030717e0223",
          "text": "Mengedit foto produk di dalam lembar kerja"
        }
      ]
    },
    {
      "id": "ex07-14",
      "topicId": "ex-08",
      "relatedStepId": "ex-08",
      "question": "Bagaimana ringkasan PivotTable dapat disajikan agar lebih mudah dibaca?",
      "explanation": "Hasil ringkasan dari dimensi seperti bulan, cabang, kategori, atau status dapat disajikan dalam PivotChart.",
      "options": [
        {
          "id": "b10f8168-7670-4821-939f-2784db5fe502",
          "text": "Dengan menyembunyikan seluruh nilai ringkasan"
        },
        {
          "id": "21ce0b11-a623-4e57-b3b6-384858ecac97",
          "text": "Dengan menghapus header kolom sumber"
        },
        {
          "id": "4ea6b63b-70b7-4f3f-ad13-a47c30d256e5",
          "text": "Dengan mengubah angka menjadi teks acak"
        },
        {
          "id": "4f8308c3-a62e-4d78-9b70-427683dd667e",
          "text": "Melalui PivotChart berdasarkan dimensi seperti bulan, cabang, kategori, atau status"
        }
      ]
    },
    {
      "id": "ex07-15",
      "topicId": "ex-08",
      "relatedStepId": "ex-08",
      "question": "Apa fungsi Conditional Formatting dalam analisis data?",
      "explanation": "Conditional Formatting menyoroti nilai penting seperti penjualan tertinggi, stok rendah, atau batas tertentu.",
      "options": [
        {
          "id": "211d1d07-b826-4add-826c-13f2994a1d0c",
          "text": "Menggabungkan dua file Excel menjadi satu"
        },
        {
          "id": "4081daf4-d8b8-4525-aa6f-71cce09241f7",
          "text": "Mengubah orientasi halaman menjadi landscape"
        },
        {
          "id": "f3ddeceb-fbd9-4fe5-8d00-04c5c10f4b6b",
          "text": "Menyoroti nilai penting seperti penjualan tertinggi, stok rendah, atau transaksi melewati batas"
        },
        {
          "id": "b07cc3c0-aab4-4179-bb30-a0cc675567b1",
          "text": "Menghitung rata-rata seluruh kolom di sheet lain"
        }
      ]
    }
  ],
  "cn-03": [
    {
      "id": "cn03-01",
      "topicId": "cn-00",
      "relatedStepId": "cn-00",
      "question": "Bagaimana cara mulai mengakses Canva tanpa memasang aplikasi tambahan di komputer?",
      "explanation": "Canva dapat digunakan langsung melalui browser maupun aplikasi desktop untuk Windows dan macOS.",
      "options": [
        {
          "id": "f9ccf688-7353-4215-aff7-c516c99b1b0c",
          "text": "Menginstal sistem operasi baru terlebih dahulu"
        },
        {
          "id": "cdf13e98-50e1-4b68-9e9e-18c958164361",
          "text": "Mengubah file gambar menjadi kode HTML"
        },
        {
          "id": "4e95cc2d-2b58-47e9-a901-4343ec9c68fd",
          "text": "Menghubungkan kabel printer ke monitor"
        },
        {
          "id": "2057e637-c8ad-49b4-8d1d-f0109cfc64ec",
          "text": "Menggunakan Canva melalui website/browser tanpa harus memasang aplikasi tambahan"
        }
      ]
    },
    {
      "id": "cn03-02",
      "topicId": "cn-00",
      "relatedStepId": "cn-00",
      "question": "Apa manfaat menyiapkan folder khusus untuk logo, foto, ilustrasi, dan aset lain di Canva?",
      "explanation": "Menyiapkan folder khusus untuk logo, foto, ilustrasi, dan aset lain membantu kerapian proyek.",
      "options": [
        {
          "id": "0b36cbcd-23a3-445a-8e91-6d1e223cc2b0",
          "text": "Menghilangkan kebutuhan mengatur ukuran kanvas"
        },
        {
          "id": "6060fc36-09ba-4fb9-a7c2-b07e3e449dfc",
          "text": "Mengubah semua gambar menjadi vektor secara otomatis"
        },
        {
          "id": "7c785716-6200-46ff-81fc-e07d01f0aa99",
          "text": "Menonaktifkan fitur undo pada editor"
        },
        {
          "id": "50a2175d-c5f6-4696-b937-53ca0bcfa4c2",
          "text": "Agar aset yang akan digunakan dalam proyek tersimpan rapi dan mudah diakses"
        }
      ]
    },
    {
      "id": "cn03-03",
      "topicId": "cn-00",
      "relatedStepId": "cn-00",
      "question": "Bagian apa saja yang perlu dikenali setelah masuk ke Canva sebelum membuat desain pertama?",
      "explanation": "Setelah masuk ke Canva, kenali halaman utama, pilihan template, editor desain, dan panel elemen.",
      "options": [
        {
          "id": "56c9e052-651d-4585-b688-f9017790115d",
          "text": "Halaman utama, pilihan template, editor desain, dan panel elemen"
        },
        {
          "id": "7bbbc996-0cca-4f5c-bb6e-b9cf8f3339c4",
          "text": "Menu kompilasi kode sumber"
        },
        {
          "id": "447a79a9-6e69-49bf-931c-bfb3e82e9484",
          "text": "Pengaturan registry sistem operasi"
        },
        {
          "id": "3ab2d5c4-bbd2-4659-9920-425135dd997f",
          "text": "Panel pengaturan jaringan Wi-Fi"
        }
      ]
    },
    {
      "id": "cn03-04",
      "topicId": "cn-00",
      "relatedStepId": "cn-00",
      "question": "Contoh ukuran kanvas yang disebutkan pada latihan awal tahap persiapan Canva adalah...",
      "explanation": "Latihan awal dapat dimulai dengan membuat desain kosong seperti presentasi 16:9 atau unggahan persegi.",
      "options": [
        {
          "id": "39f3f74f-9143-4613-b663-a6c8c0771d39",
          "text": "Kanvas tak terbatas tanpa batas tepi"
        },
        {
          "id": "36587355-9e27-48e6-8e8c-30036f920222",
          "text": "Kertas struk kasir 58mm saja"
        },
        {
          "id": "290240f9-0b11-45db-a11e-91f24eeade40",
          "text": "Presentasi 16:9 atau unggahan persegi"
        },
        {
          "id": "6736a7df-37dd-466c-be83-92f85b7adaa4",
          "text": "Ukuran khusus layar jam tangan saja"
        }
      ]
    },
    {
      "id": "cn03-05",
      "topicId": "cn-00",
      "relatedStepId": "cn-00",
      "question": "Untuk sistem operasi apa aplikasi desktop Canva tersedia sesuai materi cn-00?",
      "explanation": "Canva menyediakan aplikasi desktop untuk Windows dan macOS selain akses melalui website.",
      "options": [
        {
          "id": "ddd743ce-9728-461b-8603-879be72b12df",
          "text": "Hanya Linux server tanpa antarmuka"
        },
        {
          "id": "0eda720a-9eba-4dc7-bb40-1f832d7e9b33",
          "text": "Windows dan macOS"
        },
        {
          "id": "4aa2c9ed-edab-4888-8969-d2ad64956042",
          "text": "Hanya perangkat kasir POS"
        },
        {
          "id": "2be12b0a-731b-488a-a9d1-f2b0f2013d61",
          "text": "Hanya kalkulator grafik"
        }
      ]
    },
    {
      "id": "cn03-06",
      "topicId": "cn-01",
      "relatedStepId": "cn-01",
      "question": "Apa fungsi utama membangun hierarki tipografi dalam sebuah desain?",
      "explanation": "Hierarki tipografi mengatur perbedaan judul, subjudul, dan teks isi agar urutan baca jelas.",
      "options": [
        {
          "id": "8cc6043c-9374-4f53-abc1-69859be3094c",
          "text": "Menyembunyikan teks utama agar tidak terbaca"
        },
        {
          "id": "17300d63-7753-4125-a870-ccfb6b1d556c",
          "text": "Membuat semua teks memiliki ukuran dan gaya yang sama persis"
        },
        {
          "id": "92c2df6e-aee6-4de1-96cb-e48237262a3e",
          "text": "Mengatur perbedaan judul, subjudul, dan teks isi agar pembaca tahu informasi mana yang diperhatikan lebih dulu"
        },
        {
          "id": "aa339b4d-89aa-4f0e-bc1f-3e265740ba0c",
          "text": "Menambah jumlah jenis font sebanyak mungkin"
        }
      ]
    },
    {
      "id": "cn03-07",
      "topicId": "cn-01",
      "relatedStepId": "cn-01",
      "question": "Mengapa jumlah jenis huruf disarankan dibatasi dalam sebuah desain?",
      "explanation": "Membatasi jumlah jenis huruf menjaga desain tetap konsisten dan mudah dibaca.",
      "options": [
        {
          "id": "eb8a13ef-fe00-4330-9ca3-c6f1864b5114",
          "text": "Agar ukuran file selalu lebih besar"
        },
        {
          "id": "b33aa886-1189-415f-85db-3fd7a2c0318f",
          "text": "Karena Canva hanya menyediakan dua font di seluruh sistem"
        },
        {
          "id": "71a48c86-4f96-49fa-a82e-c323216ce1dc",
          "text": "Supaya warna teks berubah secara acak"
        },
        {
          "id": "d5b4369a-0c7d-4086-accb-1b0419c49133",
          "text": "Agar desain tetap konsisten dan mudah dibaca"
        }
      ]
    },
    {
      "id": "cn03-08",
      "topicId": "cn-01",
      "relatedStepId": "cn-01",
      "question": "Aspek apa saja yang perlu diperhatikan agar tipografi nyaman dibaca?",
      "explanation": "Jarak antarhuruf, jarak antarbaris, perataan teks, dan kontras warna memengaruhi keterbacaan.",
      "options": [
        {
          "id": "024c7087-48a8-47c6-9d52-bec16293b31a",
          "text": "Kecepatan animasi pada seluruh tombol"
        },
        {
          "id": "b36c9932-3648-4531-9776-aaf57c4a428b",
          "text": "Jumlah halaman dalam satu file"
        },
        {
          "id": "c0a58e9b-46a8-4008-889e-62efb7fefa6d",
          "text": "Hanya jumlah tanda seru di akhir kalimat"
        },
        {
          "id": "d0948309-3d7c-47cc-8747-c08111492e2a",
          "text": "Jarak antarhuruf, jarak antarbaris, perataan teks, serta kontras warna"
        }
      ]
    },
    {
      "id": "cn03-09",
      "topicId": "cn-01",
      "relatedStepId": "cn-01",
      "question": "Bagaimana seharusnya CTA atau ajakan bertindak tampil pada poster promosi?",
      "explanation": "CTA sebaiknya terlihat jelas tanpa mengalahkan informasi utama.",
      "options": [
        {
          "id": "e3f3784d-9990-493f-97fa-02987b50da00",
          "text": "Menutupi seluruh judul utama desain"
        },
        {
          "id": "6576c356-da7f-4519-8a4c-c106626225b5",
          "text": "Memakai warna yang sama persis dengan latar belakang"
        },
        {
          "id": "9883f55c-40f5-4a19-958b-37a4e5607e4b",
          "text": "Terlihat jelas tanpa mengalahkan informasi utama"
        },
        {
          "id": "fa98b772-80fa-410d-90d6-809b33384030",
          "text": "Sangat kecil hingga nyaris tidak terlihat"
        }
      ]
    },
    {
      "id": "cn03-10",
      "topicId": "cn-01",
      "relatedStepId": "cn-01",
      "question": "Komponen apa saja yang perlu ada pada latihan poster promosi di tahap tipografi?",
      "explanation": "Poster promosi sederhana memuat judul utama, subjudul, informasi pendukung, dan CTA.",
      "options": [
        {
          "id": "0dd1080f-7a66-473c-86ad-589e31d8ec29",
          "text": "Judul utama, subjudul, informasi pendukung, dan CTA (maksimal dua keluarga font)"
        },
        {
          "id": "0536da0d-45b5-4975-97f1-65d7b9167c71",
          "text": "Hanya satu kata tanpa keterangan"
        },
        {
          "id": "9157bcf9-1577-42af-b61d-f1609f337321",
          "text": "Daftar kode warna HEX saja"
        },
        {
          "id": "feda6369-4d9d-4cf6-a34d-271d097bcd0f",
          "text": "Kosong tanpa teks"
        }
      ]
    },
    {
      "id": "cn03-11",
      "topicId": "cn-02",
      "relatedStepId": "cn-02",
      "question": "Apa peran warna dalam identitas sebuah brand?",
      "explanation": "Warna memberi kesan dan membantu audiens mengenali identitas sebuah brand.",
      "options": [
        {
          "id": "b81c96b7-5a4b-4490-8499-a6d29dae2a80",
          "text": "Menentukan jumlah kata dalam paragraf"
        },
        {
          "id": "567bc2bf-3d5b-4a52-904f-b6c57baedaba",
          "text": "Menggantikan seluruh isi teks pada desain"
        },
        {
          "id": "df5a5468-8e73-4871-8b32-4e091651d618",
          "text": "Menghapus kebutuhan tata letak"
        },
        {
          "id": "8ec90ff6-3881-4ef6-9652-6514f444698f",
          "text": "Memberi kesan dan membantu audiens mengenali identitas brand"
        }
      ]
    },
    {
      "id": "cn03-12",
      "topicId": "cn-02",
      "relatedStepId": "cn-02",
      "question": "Tiga jenis warna apa yang disusun dalam palet brand pada tahap cn-02?",
      "explanation": "Palet disusun dari warna utama, warna pendukung, dan warna aksen sesuai karakter brand.",
      "options": [
        {
          "id": "7652a894-663f-40e5-baf9-06da1460eefd",
          "text": "Merah, kuning, dan biru primer wajib"
        },
        {
          "id": "629054f5-ef06-434f-9cff-4e7f873b6d66",
          "text": "Warna panas, warna dingin, dan warna transparan saja"
        },
        {
          "id": "b272852e-b067-4b14-8c89-55443b4b6803",
          "text": "Hitam, putih, dan abu-abu saja"
        },
        {
          "id": "23567fc5-384e-46fa-a432-61bb3435127e",
          "text": "Warna utama, warna pendukung, dan warna aksen"
        }
      ]
    },
    {
      "id": "cn03-13",
      "topicId": "cn-02",
      "relatedStepId": "cn-02",
      "question": "Mengapa kode HEX digunakan saat menerapkan palet warna pada berbagai desain?",
      "explanation": "Kode HEX membantu menjaga warna tetap konsisten pada berbagai desain.",
      "options": [
        {
          "id": "0ad23e26-cc3c-4d5e-a6b3-d1f69a01e19f",
          "text": "Untuk mengompres ukuran gambar menjadi ZIP"
        },
        {
          "id": "b302eb7e-6722-4dfc-9fdf-3a5564c3095a",
          "text": "Agar font otomatis menjadi miring"
        },
        {
          "id": "d7f4f1c5-a261-4a81-bd9b-9d2d5dba152b",
          "text": "Karena warna tidak bisa dipilih secara visual"
        },
        {
          "id": "c06d32e8-20fb-487a-aa1c-1c189c3d708f",
          "text": "Untuk menjaga warna tetap konsisten pada berbagai desain"
        }
      ]
    },
    {
      "id": "cn03-14",
      "topicId": "cn-02",
      "relatedStepId": "cn-02",
      "question": "Apa yang perlu diperhatikan antara teks dan latar belakang saat memilih warna?",
      "explanation": "Perhatikan kontras antara teks dan latar belakang agar informasi tetap terbaca.",
      "options": [
        {
          "id": "f4e9759a-af76-4070-986c-d2724817abdc",
          "text": "Menghindari penggunaan warna pendukung"
        },
        {
          "id": "13ac9565-5583-4754-9c0f-c67476887186",
          "text": "Menggunakan warna paling terang untuk semua elemen"
        },
        {
          "id": "e4707b31-99ba-4c1c-84a4-67fb815481e7",
          "text": "Kontras agar informasi tetap terbaca"
        },
        {
          "id": "afefe668-0ba1-4c16-ae51-fd8b0712c437",
          "text": "Memilih warna yang hampir sama agar menyatu total"
        }
      ]
    },
    {
      "id": "cn03-15",
      "topicId": "cn-02",
      "relatedStepId": "cn-02",
      "question": "Di mana warna yang dipilih dapat disimpan agar mudah dipakai kembali bila fitur tersedia di akun?",
      "explanation": "Warna yang dipilih dapat disimpan dalam palet atau Kit Merek bila fitur tersebut tersedia.",
      "options": [
        {
          "id": "d1d5645e-ef7d-417c-a441-e7ce86629ded",
          "text": "Di folder sistem operasi"
        },
        {
          "id": "eda75ae2-764e-48f9-999f-a53456a24f65",
          "text": "Di riwayat unduhan browser"
        },
        {
          "id": "cb71c957-9b57-4873-a904-a869f049740b",
          "text": "Di pengaturan resolusi layar"
        },
        {
          "id": "a74bb571-8571-48c6-97b2-7a97e8d1805b",
          "text": "Dalam palet atau Kit Merek"
        }
      ]
    }
  ],
  "cn-07": [
    {
      "id": "cn07-01",
      "topicId": "cn-04",
      "relatedStepId": "cn-04",
      "question": "Apa fungsi alignment dan proximity dalam penyusunan layout?",
      "explanation": "Alignment menjaga elemen sejajar dan proximity mengelompokkan informasi yang saling berkaitan.",
      "options": [
        {
          "id": "c737f5c7-a5d2-4889-89d7-c3b6c24483af",
          "text": "Keduanya menghapus ruang kosong di kanvas"
        },
        {
          "id": "c15540e1-6c36-4f4e-a168-1ceb37ea2441",
          "text": "Alignment menambah efek suara dan proximity mengubah warna teks"
        },
        {
          "id": "c4f51e8b-a739-4caf-afa8-d67d40dc0904",
          "text": "Alignment menggandakan jumlah halaman secara otomatis"
        },
        {
          "id": "1c075ce9-86e8-4b89-90dc-dd56f708acc2",
          "text": "Alignment menjaga elemen tetap sejajar dan proximity mengelompokkan informasi yang saling berkaitan"
        }
      ]
    },
    {
      "id": "cn07-02",
      "topicId": "cn-04",
      "relatedStepId": "cn-04",
      "question": "Bagaimana grid membantu proses menata elemen di dalam layout?",
      "explanation": "Grid membantu menjaga jarak dan konsistensi antarbagian.",
      "options": [
        {
          "id": "584a646d-b014-4e6e-ac9a-cac9c734ce09",
          "text": "Menambah jumlah halaman secara otomatis"
        },
        {
          "id": "e5c2b98f-f192-4fb6-ae9b-c9bbc286c353",
          "text": "Mengunci warna agar tidak bisa diganti"
        },
        {
          "id": "39c53a38-b52b-40b8-8c6e-d2e1da806bfd",
          "text": "Membantu menjaga jarak dan konsistensi antarbagian"
        },
        {
          "id": "acb46123-bacd-4522-88ec-ed4867948325",
          "text": "Menghapus seluruh gambar pada kanvas"
        }
      ]
    },
    {
      "id": "cn07-03",
      "topicId": "cn-04",
      "relatedStepId": "cn-04",
      "question": "Apa peran whitespace (ruang kosong) dalam desain?",
      "explanation": "Whitespace memberi jeda visual agar desain tidak terasa penuh dan informasi utama lebih menonjol.",
      "options": [
        {
          "id": "a127a663-0f3b-4d92-9de0-7e6be993f56b",
          "text": "Menyembunyikan kesalahan ejaan"
        },
        {
          "id": "de40ad39-24d6-4f24-bc23-265e3b988002",
          "text": "Membuat ukuran file menjadi sangat kecil"
        },
        {
          "id": "afa82df1-ae15-4dad-912d-c93ad9bd39d1",
          "text": "Memberi jeda visual agar desain tidak terasa penuh dan informasi utama lebih menonjol"
        },
        {
          "id": "580be342-2ca0-4d2a-91c0-9afdfe3a4727",
          "text": "Menandakan desain belum selesai dikerjakan"
        }
      ]
    },
    {
      "id": "cn07-04",
      "topicId": "cn-05",
      "relatedStepId": "cn-05",
      "question": "Apa fungsi crop dan frame saat mengolah foto di Canva?",
      "explanation": "Crop menentukan fokus gambar dan frame menempatkan foto dalam bentuk tertentu.",
      "options": [
        {
          "id": "9e83221d-fcdc-494b-97d9-6ff0d9280efa",
          "text": "Crop mengubah foto menjadi tabel dan frame menghapus warna"
        },
        {
          "id": "27f9a7de-2604-47b0-bb2d-145a4fcd8476",
          "text": "Keduanya menambah jumlah kata pada teks"
        },
        {
          "id": "e96af175-2d95-4b88-a325-b85884a0f091",
          "text": "Crop mengunci ukuran kanvas selamanya"
        },
        {
          "id": "45665fb6-2bfb-4b57-8cb8-3a38dc4fb5a8",
          "text": "Crop menentukan fokus gambar dan frame menempatkan foto dalam bentuk tertentu"
        }
      ]
    },
    {
      "id": "cn07-05",
      "topicId": "cn-05",
      "relatedStepId": "cn-05",
      "question": "Mengapa pencahayaan dan warna foto perlu disesuaikan?",
      "explanation": "Penyesuaian pencahayaan dan warna membuat foto menyatu dengan komposisi desain.",
      "options": [
        {
          "id": "60a429f6-f66e-4f84-9397-d9a1c940633b",
          "text": "Agar teks di atas foto menghilang"
        },
        {
          "id": "78a4dbb4-0eb6-48d2-bc53-7c7f956acbee",
          "text": "Agar foto terlihat konsisten dan menyatu dengan komposisi desain"
        },
        {
          "id": "3aca8b14-ef8d-462a-9f06-b006ea9ac6a7",
          "text": "Supaya ukuran kanvas mengecil otomatis"
        },
        {
          "id": "8ef6736d-e763-4578-96c5-890509703c4e",
          "text": "Supaya foto menjadi buram sepenuhnya"
        }
      ]
    },
    {
      "id": "cn07-06",
      "topicId": "cn-05",
      "relatedStepId": "cn-05",
      "question": "Bagaimana sebaiknya penggunaan efek seperti bayangan pada elemen desain?",
      "explanation": "Efek seperti bayangan sebaiknya digunakan secukupnya agar tidak mengganggu informasi utama.",
      "options": [
        {
          "id": "0c389d37-fbef-4979-b2bc-34e4c2e2db82",
          "text": "Digunakan secukupnya agar objek tetap jelas dan tidak mengganggu informasi utama"
        },
        {
          "id": "f1185ecd-6b14-4228-a635-33644d82e966",
          "text": "Dipakai tanpa memperhatikan keterbacaan"
        },
        {
          "id": "1fcbc4b3-b07d-4611-acdc-c5ecb735d8a1",
          "text": "Digunakan untuk menutupi seluruh teks"
        },
        {
          "id": "701272e6-a2fc-49d2-b9fb-5cfac44174cd",
          "text": "Dipakai di setiap elemen dengan ketebalan maksimal"
        }
      ]
    },
    {
      "id": "cn07-07",
      "topicId": "cn-06",
      "relatedStepId": "cn-06",
      "question": "Apa yang perlu diperhatikan saat menyusun informasi pada carousel media sosial?",
      "explanation": "Untuk carousel, susun informasi menjadi beberapa halaman dengan alur yang saling terhubung.",
      "options": [
        {
          "id": "79c582b5-7aad-422f-b9d3-c1d86245ad76",
          "text": "Mengabaikan konsistensi identitas brand"
        },
        {
          "id": "a78a9838-0958-40d6-90ac-ab80e04838ce",
          "text": "Membuat setiap halaman tanpa keterkaitan tema"
        },
        {
          "id": "515f6bce-e47f-4087-9cab-450a081733c4",
          "text": "Menulis satu paragraf sangat panjang di tiap slide tanpa jeda"
        },
        {
          "id": "af5d932f-b02d-4b1c-a580-1e8cb0a7fb8b",
          "text": "Menyusun informasi menjadi beberapa halaman dengan alur yang saling terhubung"
        }
      ]
    },
    {
      "id": "cn07-08",
      "topicId": "cn-06",
      "relatedStepId": "cn-06",
      "question": "Apa yang diprioritaskan saat merancang konten untuk Instagram Story?",
      "explanation": "Untuk Instagram Story, prioritaskan pesan yang ringkas dan visual nyaman dilihat di layar ponsel.",
      "options": [
        {
          "id": "b97943ae-737f-43cb-a26a-6ee0911c0a42",
          "text": "Mengabaikan kenyamanan baca di ponsel"
        },
        {
          "id": "5f47a286-bb9d-47cc-a6a2-0dbd8fab3e63",
          "text": "Pesan yang ringkas dan visual yang nyaman dilihat melalui layar ponsel"
        },
        {
          "id": "2e5009d8-5458-4508-9385-66a3162a4f1d",
          "text": "Orientasi cetak majalah A4 horizontal"
        },
        {
          "id": "0bbfe0c6-1e14-4f1f-9bda-45dc9cfc4dca",
          "text": "Tabel data berukuran sangat kecil dan padat"
        }
      ]
    },
    {
      "id": "cn07-09",
      "topicId": "cn-06",
      "relatedStepId": "cn-06",
      "question": "Apa yang perlu disesuaikan sebelum mulai menyusun konten media sosial?",
      "explanation": "Sesuaikan ukuran kanvas dengan format unggahan dan jaga konsistensi warna, font, serta gaya gambar.",
      "options": [
        {
          "id": "06d4d905-4e0d-4c44-bfff-cb8eaf7ac10b",
          "text": "Ukuran kanvas dengan format unggahan serta penggunaan warna, font, dan gaya gambar yang konsisten"
        },
        {
          "id": "a05fb432-0e05-4bec-8b04-7373ed82fa0c",
          "text": "Mengubah seluruh teks menjadi gambar buram"
        },
        {
          "id": "500bff10-db09-410e-a699-8215a27dac8b",
          "text": "Menghapus identitas brand"
        },
        {
          "id": "9e609113-a76e-43c4-8428-096318216659",
          "text": "Menonaktifkan penyimpanan desain"
        }
      ]
    },
    {
      "id": "cn07-10",
      "topicId": "cn-06",
      "relatedStepId": "cn-06",
      "question": "Dalam latihan tahap cn-06, paket promosi produk fiktif terdiri dari...",
      "explanation": "Latihan cn-06 membuat tiga halaman carousel dan satu Instagram Story yang konsisten.",
      "options": [
        {
          "id": "85e59260-3c6c-4c62-9d65-5f54814108ad",
          "text": "Tiga halaman carousel dan satu Instagram Story dengan palet warna serta tipografi yang sama"
        },
        {
          "id": "a7f685ee-27fe-44e1-8741-004a84fe1cb1",
          "text": "Hanya daftar harga teks polos"
        },
        {
          "id": "e2537197-4260-44df-8cfd-a90f3ba4302e",
          "text": "Video berdurasi satu jam"
        },
        {
          "id": "e0ab1a7e-adb1-4b82-96d0-f61f8722547e",
          "text": "Satu halaman kosong tanpa gambar"
        }
      ]
    },
    {
      "id": "cn07-11",
      "topicId": "cn-08",
      "relatedStepId": "cn-08",
      "question": "Hal apa saja yang perlu diperiksa saat meninjau kembali desain sebelum digunakan?",
      "explanation": "Periksa ejaan, alignment, jarak, kontras, kualitas gambar, dan konsistensi antarhalaman.",
      "options": [
        {
          "id": "41a9c07c-ae5b-499b-a9e7-7fcfdf0d1ff0",
          "text": "Kecepatan koneksi internet saat membuka file"
        },
        {
          "id": "2958d79b-ecc0-4c05-a73c-9643743a9040",
          "text": "Ejaan, alignment, jarak, kontras, kualitas gambar, dan konsistensi antarhalaman"
        },
        {
          "id": "99f9c2d3-4f9e-45b9-9113-4877c08a9d4b",
          "text": "Hanya jumlah klik pada menu pengaturan"
        },
        {
          "id": "b105aecb-14dd-4a48-9649-a800effec515",
          "text": "Urutan alfabet nama font di daftar"
        }
      ]
    },
    {
      "id": "cn07-12",
      "topicId": "cn-08",
      "relatedStepId": "cn-08",
      "question": "Kapan format ekspor PNG cocok dipilih?",
      "explanation": "PNG cocok untuk gambar dengan detail tajam atau transparansi.",
      "options": [
        {
          "id": "710779fa-e56f-4e6f-93b1-31e87d3cb9de",
          "text": "Untuk menyimpan rekaman suara"
        },
        {
          "id": "e605a516-f5cd-4786-a7c7-725865af8378",
          "text": "Untuk membuat presentasi interaktif dengan transisi slide"
        },
        {
          "id": "afe8bd82-170e-41f6-bb86-7139515a28dd",
          "text": "Untuk gambar dengan detail tajam atau transparansi"
        },
        {
          "id": "c32b0982-652f-4ed8-b449-2d737423f67d",
          "text": "Untuk mengedit struktur dokumen teks multi-halaman"
        }
      ]
    },
    {
      "id": "cn07-13",
      "topicId": "cn-08",
      "relatedStepId": "cn-08",
      "question": "Kapan format ekspor JPG cocok dipilih?",
      "explanation": "JPG cocok untuk gambar yang lebih ringan.",
      "options": [
        {
          "id": "1ae8441f-9f9b-43f0-8cd7-b6bc0678124d",
          "text": "Untuk gambar yang lebih ringan"
        },
        {
          "id": "8067e204-6952-4953-b5f0-2d7e781a24b5",
          "text": "Untuk mencetak buku multi-halaman standar cetak"
        },
        {
          "id": "b2b9e873-9ef8-4bd8-97bd-d36b3c1d1e74",
          "text": "Untuk mengekspor klip video berdurasi panjang"
        },
        {
          "id": "3074c763-5852-4dcf-9f09-d16dae42d23c",
          "text": "Untuk transparansi latar belakang"
        }
      ]
    },
    {
      "id": "cn07-14",
      "topicId": "cn-08",
      "relatedStepId": "cn-08",
      "question": "Kapan format ekspor PDF umum digunakan?",
      "explanation": "PDF umum digunakan untuk dokumen dan kebutuhan cetak.",
      "options": [
        {
          "id": "9b007325-fec1-490e-ac67-15c924b1f24f",
          "text": "Untuk memotong durasi video"
        },
        {
          "id": "d3fe6c80-297c-440c-a5cf-f15478638fb1",
          "text": "Untuk membuat animasi keyframe"
        },
        {
          "id": "896de09a-f172-4999-bd17-8a2b74fbf0b1",
          "text": "Untuk menambahkan efek suara latar"
        },
        {
          "id": "59ee2b23-f9f4-4f9b-bb99-bb7472ef9fc7",
          "text": "Untuk dokumen dan kebutuhan cetak"
        }
      ]
    },
    {
      "id": "cn07-15",
      "topicId": "cn-08",
      "relatedStepId": "cn-08",
      "question": "Apa yang dilakukan pada tahap review dan revisi sebelum mengekspor hasil akhir?",
      "explanation": "Catat masukan yang relevan, lakukan revisi, lalu bandingkan hasil sebelum dan sesudah perbaikan.",
      "options": [
        {
          "id": "7dd3c395-38c6-494b-95ef-2504924578ce",
          "text": "Mencatat masukan yang relevan, melakukan revisi, lalu membandingkan hasil sebelum dan sesudah perbaikan"
        },
        {
          "id": "52231661-c2b2-4fb4-9eb9-ea50549bb46e",
          "text": "Menghapus seluruh elemen desain"
        },
        {
          "id": "9ff0d514-8e98-4c36-843d-e276c1a0c396",
          "text": "Mengabaikan ejaan dan kontras"
        },
        {
          "id": "8683c7f1-fa28-4796-b26b-d1d8bb503832",
          "text": "Mengunci file agar tidak bisa diunduh"
        }
      ]
    }
  ],
  "cc-03": [
    {
      "id": "cc03-01",
      "topicId": "cc-00",
      "relatedStepId": "cc-00",
      "question": "Di mana saja CapCut tersedia sesuai materi tahap persiapan?",
      "explanation": "CapCut tersedia untuk komputer maupun perangkat seluler.",
      "options": [
        {
          "id": "3e2e62c6-36bd-4341-a772-793f15f39f2d",
          "text": "Hanya untuk server tanpa layar"
        },
        {
          "id": "8cf273c1-e1a6-49ac-9bef-03a754464145",
          "text": "Hanya untuk pemutar DVD"
        },
        {
          "id": "dd4d7706-5c85-4801-be04-634e6921788b",
          "text": "Untuk komputer maupun perangkat seluler"
        },
        {
          "id": "6c003b84-7def-40fa-ae32-78946070e36e",
          "text": "Hanya untuk printer thermal"
        }
      ]
    },
    {
      "id": "cc03-02",
      "topicId": "cc-00",
      "relatedStepId": "cc-00",
      "question": "Mengapa footage, audio, gambar, dan aset pendukung perlu dikelompokkan dalam folder?",
      "explanation": "Mengelompokkan aset dalam folder membantu proses penyuntingan lebih teratur.",
      "options": [
        {
          "id": "b90c638f-2d71-4ebb-ae7c-08203e31b008",
          "text": "Supaya durasi video otomatis menjadi 10 detik"
        },
        {
          "id": "381fd8dc-04e8-40c4-b03b-bdd09abed78d",
          "text": "Agar fitur Split tidak muncul di timeline"
        },
        {
          "id": "85fc46e4-a704-49a2-8110-efaca0335ed3",
          "text": "Supaya suara latar otomatis terhapus"
        },
        {
          "id": "70a9dcd4-5731-4680-aaab-11bb4ac6c7fb",
          "text": "Agar proses penyuntingan lebih teratur dan mudah dikenali"
        }
      ]
    },
    {
      "id": "cc03-03",
      "topicId": "cc-00",
      "relatedStepId": "cc-00",
      "question": "Bagian apa saja yang dikenali setelah membuka CapCut pada tahap persiapan?",
      "explanation": "Setelah membuka CapCut, kenali area media, preview, timeline, dan panel pengaturan.",
      "options": [
        {
          "id": "d63a0c5b-b4c5-417f-8711-0daffd84d8c6",
          "text": "Daftar aplikasi terinstal di Windows"
        },
        {
          "id": "510d0c4a-d0f9-47b7-a616-5955ee9efec0",
          "text": "Pengaturan format partisi hard disk"
        },
        {
          "id": "f16b0962-9707-4024-b957-210e89efc9a1",
          "text": "Pengaturan BIOS komputer"
        },
        {
          "id": "068b4b50-dd02-413c-9fdf-c504947f784f",
          "text": "Area media, preview, timeline, dan panel pengaturan"
        }
      ]
    },
    {
      "id": "cc03-04",
      "topicId": "cc-00",
      "relatedStepId": "cc-00",
      "question": "Apa kegunaan Split dan Trim pada latihan awal di timeline?",
      "explanation": "Split dan Trim digunakan untuk memotong dan membuang bagian video yang tidak diperlukan.",
      "options": [
        {
          "id": "4fda0f01-6dae-45c9-929a-7362fa2d8d2b",
          "text": "Menggandakan ukuran resolusi layar monitor"
        },
        {
          "id": "4c4882a4-eca7-4adb-9673-aa2e7011951a",
          "text": "Menambahkan subtitle otomatis berbahasa asing"
        },
        {
          "id": "1be0052a-9d21-43f2-9b11-f225175c4714",
          "text": "Memotong dan membuang bagian video yang tidak diperlukan"
        },
        {
          "id": "d9f42906-b2e1-4011-94d6-6adc5221c475",
          "text": "Mengubah warna seluruh video menjadi gelap"
        }
      ]
    },
    {
      "id": "cc03-05",
      "topicId": "cc-00",
      "relatedStepId": "cc-00",
      "question": "Apa yang perlu dipastikan sebelum melakukan instalasi CapCut?",
      "explanation": "Pastikan perangkat memenuhi persyaratan aplikasi sebelum melakukan instalasi.",
      "options": [
        {
          "id": "05272054-81ab-45a7-8c01-ea6cd9fc05cd",
          "text": "Mematikan layar selama instalasi berlangsung"
        },
        {
          "id": "b2314fae-e1df-4753-aea5-c26a4d1b8a68",
          "text": "Perangkat memenuhi persyaratan aplikasi"
        },
        {
          "id": "ce5fd112-9d76-465c-a824-75bc679d1876",
          "text": "Mengubah tanggal sistem ke tahun 1990"
        },
        {
          "id": "76790946-da7f-4e34-aa4d-dd1b5a20d9aa",
          "text": "Menghapus seluruh file di folder dokumen"
        }
      ]
    },
    {
      "id": "cc03-06",
      "topicId": "cc-01",
      "relatedStepId": "cc-01",
      "question": "Apa dampak audio yang tidak sinkron atau terlalu keras terhadap penonton?",
      "explanation": "Audio yang tidak sinkron atau terlalu keras dapat mengganggu pengalaman menonton.",
      "options": [
        {
          "id": "92bc9f7c-9e41-4b82-97bd-b876a2d192b4",
          "text": "Menghilangkan seluruh warna pada gambar"
        },
        {
          "id": "cbdfc8cb-a51b-4e77-bc56-ef958b98f304",
          "text": "Membuat klip video otomatis terhapus dari timeline"
        },
        {
          "id": "438807f1-6869-42de-9fab-56e06b77106a",
          "text": "Mengubah rasio video menjadi persegi"
        },
        {
          "id": "7ceb0f40-5c82-4292-914d-41534e5db4e7",
          "text": "Dapat mengganggu pengalaman menonton"
        }
      ]
    },
    {
      "id": "cc03-07",
      "topicId": "cc-01",
      "relatedStepId": "cc-01",
      "question": "Bagaimana pengaturan level suara vokal dibanding musik latar yang tepat?",
      "explanation": "Atur level suara vokal agar tetap terdengar jelas dibanding musik latar.",
      "options": [
        {
          "id": "4673a18f-7bf1-4234-b4f4-1dee06404b57",
          "text": "Suara vokal tetap terdengar jelas dibanding musik latar"
        },
        {
          "id": "7191026c-7fcf-4507-abf4-caca24c156d2",
          "text": "Suara vokal dimatikan seluruhnya saat musik berjalan"
        },
        {
          "id": "5d84337f-74e3-4f87-9903-ff2ca47b43ba",
          "text": "Volume keduanya dibuat nol"
        },
        {
          "id": "f0a87fdc-21a3-4424-8c75-5a1a778d2a27",
          "text": "Musik latar dibuat jauh lebih keras daripada vokal"
        }
      ]
    },
    {
      "id": "cc03-08",
      "topicId": "cc-01",
      "relatedStepId": "cc-01",
      "question": "Hal apa saja yang diperiksa sebelum ekspor pada tahap cc-01?",
      "explanation": "Sebelum ekspor, periksa resolusi, frame rate, format file, dan durasi video sesuai kebutuhan platform.",
      "options": [
        {
          "id": "e5fa2735-7f9d-44b5-8486-e7fa9bdee66b",
          "text": "Bahasa sistem operasi printer"
        },
        {
          "id": "42f57cdd-288f-4363-a616-0d14d9b129c3",
          "text": "Hanya warna ikon aplikasi di desktop"
        },
        {
          "id": "4840f175-403a-411a-9c0f-b0ef4b90ea74",
          "text": "Jumlah folder kosong di drive C"
        },
        {
          "id": "0b39b91e-08d6-4f51-9ad4-6bfada188289",
          "text": "Resolusi, frame rate, format file, dan durasi video sesuai kebutuhan platform"
        }
      ]
    },
    {
      "id": "cc03-09",
      "topicId": "cc-01",
      "relatedStepId": "cc-01",
      "question": "Mengapa bagian awal, tengah, dan akhir klip perlu diperiksa kembali setelah sinkronisasi audio?",
      "explanation": "Periksa kembali bagian awal, tengah, dan akhir klip untuk memastikan suara sesuai gerakan atau adegan.",
      "options": [
        {
          "id": "dc059c6b-60ee-4127-a4ab-384a5f5dcd6f",
          "text": "Agar teks caption hilang"
        },
        {
          "id": "bf9cb673-a6b8-427a-b278-60624e38f83b",
          "text": "Untuk memastikan suara sesuai dengan gerakan atau adegan"
        },
        {
          "id": "a4f01d4d-329d-42c1-a0be-52445df8251c",
          "text": "Karena sinkronisasi otomatis selalu menghapus musik"
        },
        {
          "id": "d449b2b7-c2bc-4d70-848d-82fac3c01aad",
          "text": "Supaya durasi video bertambah otomatis"
        }
      ]
    },
    {
      "id": "cc03-10",
      "topicId": "cc-01",
      "relatedStepId": "cc-01",
      "question": "Apa fungsi fade-in atau fade-out pada latihan audio di tahap cc-01?",
      "explanation": "Fade-in atau fade-out membantu transisi suara terasa lebih halus bila diperlukan.",
      "options": [
        {
          "id": "8f6f1fb5-7e7a-4cb2-969f-0ac676146bfd",
          "text": "Mempercepat gerakan kamera dua kali lipat"
        },
        {
          "id": "d06c0f33-6121-4014-95ae-6d1aa4193c6b",
          "text": "Membantu transisi masuk dan keluar suara lebih halus"
        },
        {
          "id": "75cd614f-808b-493e-ac7b-6f5427551a3f",
          "text": "Mengubah huruf pada judul"
        },
        {
          "id": "3900fec1-1913-42b6-a72a-342ec5e668c4",
          "text": "Menghapus bagian tengah video"
        }
      ]
    },
    {
      "id": "cc03-11",
      "topicId": "cc-02",
      "relatedStepId": "cc-02",
      "question": "Apa urutan struktur cerita yang dijelaskan pada materi storytelling video pendek?",
      "explanation": "Mulai dengan hook, lanjutkan dengan isi yang menjawab kebutuhan penonton, lalu kesimpulan atau ajakan bertindak.",
      "options": [
        {
          "id": "1f00626c-33a6-4ae4-bd9f-4cf37b0db707",
          "text": "Hanya menampilkan logo selama 30 detik"
        },
        {
          "id": "ef741a25-a71f-4427-a527-b2ab48bd71ec",
          "text": "Satu adegan panjang tanpa pembuka maupun penutup"
        },
        {
          "id": "7a11365f-98c0-46ef-adb2-34c86f70570d",
          "text": "Penutup di awal, tanpa isi, lalu diakhiri daftar pustaka"
        },
        {
          "id": "db0197fd-341c-4274-a0a7-c56fd9c84290",
          "text": "Hook yang menarik perhatian, isi yang menjawab kebutuhan penonton, lalu kesimpulan atau ajakan bertindak"
        }
      ]
    },
    {
      "id": "cc03-12",
      "topicId": "cc-02",
      "relatedStepId": "cc-02",
      "question": "Apa yang berkaitan dengan pacing dalam penyuntingan video?",
      "explanation": "Pacing berkaitan dengan durasi dan ritme pergantian klip.",
      "options": [
        {
          "id": "52bdafb6-1209-4253-961c-c0376eb89a74",
          "text": "Jumlah warna pada palet brand"
        },
        {
          "id": "2f279c7e-bb71-43b9-b53e-9ab7f4177103",
          "text": "Jenis font yang dipakai pada judul utama"
        },
        {
          "id": "5c5058ef-85e6-48e7-8135-778a2fd5d493",
          "text": "Format kompresi file saat diunduh"
        },
        {
          "id": "87204ac8-9198-4c90-b0e8-24867f41a043",
          "text": "Durasi dan ritme pergantian klip"
        }
      ]
    },
    {
      "id": "cc03-13",
      "topicId": "cc-02",
      "relatedStepId": "cc-02",
      "question": "Apa risiko potongan yang terlalu lambat atau terlalu cepat?",
      "explanation": "Potongan terlalu lambat dapat terasa monoton, sedangkan terlalu cepat dapat membuat informasi sulit diikuti.",
      "options": [
        {
          "id": "0565283a-9a03-4778-aa34-1209f8d52f57",
          "text": "Tidak berpengaruh sama sekali pada penonton"
        },
        {
          "id": "4cc502b0-c062-4be4-88b6-402e7c126f39",
          "text": "Membuat file video otomatis berubah format"
        },
        {
          "id": "06d03be6-5f2f-4d84-9544-4ad75cbdb66d",
          "text": "Potongan terlalu lambat bisa terasa monoton, sedangkan terlalu cepat bisa membuat informasi sulit diikuti"
        },
        {
          "id": "d07140f0-72be-4b0f-9afe-5e33b2d7a6aa",
          "text": "Menghapus seluruh trek musik"
        }
      ]
    },
    {
      "id": "cc03-14",
      "topicId": "cc-02",
      "relatedStepId": "cc-02",
      "question": "Dengan apa ritme potongan (pacing) dan pemilihan musik disesuaikan?",
      "explanation": "Sesuaikan ritme dengan pesan dan pilih musik yang mendukung suasana video.",
      "options": [
        {
          "id": "8133b145-0f7a-4b03-bf69-d462459f19ad",
          "text": "Dipilih secara acak tanpa melihat isi"
        },
        {
          "id": "7d71d11a-a8bb-4d43-a903-06300285c38c",
          "text": "Disesuaikan dengan pesan dan suasana video"
        },
        {
          "id": "560d3439-a3df-4eb6-957c-5f20262de0b2",
          "text": "Disesuaikan dengan ukuran file mentah saja"
        },
        {
          "id": "1af9e38c-31a1-412c-b567-9dc2c87b0fea",
          "text": "Selalu memakai ritme tercepat di semua adegan"
        }
      ]
    },
    {
      "id": "cc03-15",
      "topicId": "cc-02",
      "relatedStepId": "cc-02",
      "question": "Dalam latihan tahap cc-02, berapa durasi kerangka video promosi yang disusun?",
      "explanation": "Latihan cc-02 menyusun kerangka video promosi berdurasi 20–30 detik dengan hook, isi, dan penutup.",
      "options": [
        {
          "id": "df968ba7-6c64-425e-8775-3f6c86f458f8",
          "text": "1 detik saja"
        },
        {
          "id": "b3e98fcd-6931-499d-b4c3-600a1bd671b4",
          "text": "20–30 detik dengan struktur hook, isi, dan penutup"
        },
        {
          "id": "53cfa56c-1396-47d0-8fca-8f769b3ade0d",
          "text": "5 menit khusus kredit akhir"
        },
        {
          "id": "c700af05-71d2-4f09-b698-f99118667713",
          "text": "2 jam penuh tanpa potongan"
        }
      ]
    }
  ],
  "cc-07": [
    {
      "id": "cc07-01",
      "topicId": "cc-04",
      "relatedStepId": "cc-04",
      "question": "Apa fungsi color correction sebelum membangun tampilan warna lebih artistik?",
      "explanation": "Color correction membantu memperbaiki ketidakseimbangan kecerahan dan warna antar klip.",
      "options": [
        {
          "id": "5ea695fb-0858-4d75-b726-d73cc3ae2e9b",
          "text": "Menambahkan animasi teks otomatis"
        },
        {
          "id": "342842bc-9c2c-4e11-871b-8338d3e034dc",
          "text": "Menghapus seluruh suara pada video"
        },
        {
          "id": "7676f44d-aac8-4ccb-8042-c831bf8fc05d",
          "text": "Memperbaiki ketidakseimbangan kecerahan dan warna pada footage yang direkam pada kondisi berbeda"
        },
        {
          "id": "88cec1a7-1071-4368-8185-200d8a787f60",
          "text": "Mengubah rasio layar menjadi vertikal"
        }
      ]
    },
    {
      "id": "cc07-02",
      "topicId": "cc-04",
      "relatedStepId": "cc-04",
      "question": "Penyesuaian apa saja yang disebutkan untuk membuat gambar terlihat wajar pada color correction?",
      "explanation": "Sesuaikan exposure, brightness, contrast, white balance, dan saturation agar gambar terlihat wajar.",
      "options": [
        {
          "id": "d0f909e8-5e19-4242-b069-a5580b92c639",
          "text": "Ukuran margin kertas cetak"
        },
        {
          "id": "8b2d9b0c-4aa5-4b32-b3e4-1deb62a73f6f",
          "text": "Kecepatan putar teks subtitle"
        },
        {
          "id": "0ce74f0d-3a5a-4287-bc14-0f953380a160",
          "text": "Exposure, brightness, contrast, white balance, dan saturation"
        },
        {
          "id": "045097d0-ce16-44d8-a4a4-d56d7dd10734",
          "text": "Volume vokal, echo, dan bass"
        }
      ]
    },
    {
      "id": "cc07-03",
      "topicId": "cc-04",
      "relatedStepId": "cc-04",
      "question": "Apa yang perlu diperhatikan saat melakukan color grading setelah koreksi dasar?",
      "explanation": "Gunakan color grading untuk membangun suasana visual secara konsisten dan hindari saturasi/kontras berlebihan.",
      "options": [
        {
          "id": "30365473-d6d0-4bd1-a5dd-e789aa843409",
          "text": "Membuat saturasi dan kontras setinggi mungkin di semua klip"
        },
        {
          "id": "20ce2f53-a1f6-441a-8547-ddf22cb5be04",
          "text": "Membangun suasana visual secara konsisten dan menghindari saturasi atau kontras berlebihan"
        },
        {
          "id": "9786505f-99b7-41db-9d8a-54a5d557d981",
          "text": "Mengubah durasi klip menjadi nol"
        },
        {
          "id": "b1b524cf-da26-4cd6-bb2f-30e009f86437",
          "text": "Menghapus klip yang berurutan"
        }
      ]
    },
    {
      "id": "cc07-04",
      "topicId": "cc-05",
      "relatedStepId": "cc-05",
      "question": "Apa fungsi keyframe dalam editing video?",
      "explanation": "Keyframe menentukan perubahan properti pada titik waktu tertentu (posisi, skala, rotasi, atau opasitas).",
      "options": [
        {
          "id": "9899d46d-2c32-4019-a02a-fde219e7996e",
          "text": "Mengubah format file menjadi PDF"
        },
        {
          "id": "effc4f7a-e924-4054-a735-3d2ceb817f2a",
          "text": "Menghapus seluruh trek audio secara otomatis"
        },
        {
          "id": "343d65ea-8431-4b5e-9aa8-386a93b3c18a",
          "text": "Menambah jumlah slide presentasi"
        },
        {
          "id": "1603506e-2a86-4593-b48d-0b9ff283c51b",
          "text": "Menentukan perubahan properti pada titik waktu tertentu, seperti posisi, skala, rotasi, atau opasitas"
        }
      ]
    },
    {
      "id": "cc07-05",
      "topicId": "cc-05",
      "relatedStepId": "cc-05",
      "question": "Gerakan apa yang dapat dibuat dengan dua atau lebih keyframe?",
      "explanation": "Dengan dua atau lebih keyframe, kamu dapat membuat gerakan zoom dan panning yang terkontrol.",
      "options": [
        {
          "id": "493221bf-8a99-49d1-bdb2-45aa25f1a973",
          "text": "Penghapusan batas layar"
        },
        {
          "id": "e66d756d-ce16-46fc-9ade-b8602d002365",
          "text": "Penggantian bahasa aplikasi"
        },
        {
          "id": "737dd644-78f1-4269-8224-7ae8b7cbc35a",
          "text": "Pemotongan audio otomatis"
        },
        {
          "id": "38a7e3c8-6a4f-4f03-9cf0-8d324a330a92",
          "text": "Gerakan zoom dan panning yang terkontrol"
        }
      ]
    },
    {
      "id": "cc07-06",
      "topicId": "cc-05",
      "relatedStepId": "cc-05",
      "question": "Apa yang perlu dipastikan saat menambahkan animasi teks?",
      "explanation": "Pastikan durasi kemunculan teks cukup untuk dibaca dan tidak menutupi objek utama.",
      "options": [
        {
          "id": "7c750d3c-677e-4de4-9f92-77081f399f25",
          "text": "Animasi teks selalu berulang tanpa batas di seluruh layar"
        },
        {
          "id": "af23bf17-989e-44d4-8ed9-304dd9a364fe",
          "text": "Teks menutupi seluruh wajah pembicara"
        },
        {
          "id": "09e8f1be-2f83-4dc0-a798-e54424144d6b",
          "text": "Teks muncul sangat singkat agar tidak terbaca"
        },
        {
          "id": "a4c84e0d-dc92-4965-a30e-a3812db7e1d3",
          "text": "Durasi kemunculan cukup untuk dibaca dan tidak menutupi objek utama"
        }
      ]
    },
    {
      "id": "cc07-07",
      "topicId": "cc-06",
      "relatedStepId": "cc-06",
      "question": "Apa fungsi sound design dalam sebuah video?",
      "explanation": "Sound design membantu membangun suasana dan memperjelas aksi yang terlihat di layar.",
      "options": [
        {
          "id": "052f0211-f351-4416-8f39-23502c9204b4",
          "text": "Mempercepat video menjadi sepuluh kali lipat"
        },
        {
          "id": "20da195b-2b1a-45a0-bda4-ddd6fbd47696",
          "text": "Menghapus seluruh narasi"
        },
        {
          "id": "423663fa-a50b-4634-837d-f409731c11a3",
          "text": "Menggantikan seluruh gambar dengan teks"
        },
        {
          "id": "3534e6c2-abbe-4081-b91d-7bb53739d893",
          "text": "Membangun suasana dan memperjelas aksi yang terlihat di layar"
        }
      ]
    },
    {
      "id": "cc07-08",
      "topicId": "cc-06",
      "relatedStepId": "cc-06",
      "question": "Bagaimana penempatan efek suara dan musik latar yang tepat pada sound design?",
      "explanation": "Tempatkan efek suara sesuai konteks pada momen tepat dan jaga musik latar agar tidak menutupi dialog/narasi.",
      "options": [
        {
          "id": "cafa95d3-c062-4462-a5fe-adebcbaca2cb",
          "text": "Seluruh suara dimatikan sebelum ekspor"
        },
        {
          "id": "c2aca8d3-11ba-4fc3-91d6-0fde19172090",
          "text": "Musik latar selalu lebih keras daripada narasi"
        },
        {
          "id": "9c195897-d824-4634-80e1-a23a7e371c2a",
          "text": "Efek suara sesuai konteks pada momen tepat, dan musik latar mendukung suasana tanpa menutupi dialog/narasi"
        },
        {
          "id": "5647962c-70c8-4fb5-8340-88b197bdc00f",
          "text": "Efek suara diletakkan acak tanpa memperhatikan momen aksi"
        }
      ]
    },
    {
      "id": "cc07-09",
      "topicId": "cc-06",
      "relatedStepId": "cc-06",
      "question": "Bagaimana cara memeriksa keseimbangan audio hasil sound design?",
      "explanation": "Dengarkan hasil akhir menggunakan speaker atau headphone untuk memeriksa keseimbangan audio.",
      "options": [
        {
          "id": "305bb4f2-44c7-4d8e-b50d-f10aa544b286",
          "text": "Melihatnya hanya dari warna latar belakang"
        },
        {
          "id": "6b138c44-b9e7-415e-9e08-5a36bcb13d56",
          "text": "Mengekspornya tanpa memutar ulang"
        },
        {
          "id": "568d2b0a-025f-483a-82f1-0f4ddedf2265",
          "text": "Mendengarkan hasil akhir menggunakan speaker atau headphone"
        },
        {
          "id": "48d257f0-ea71-44bd-9c96-e5d9d911a5e7",
          "text": "Menghitung jumlah huruf pada judul"
        }
      ]
    },
    {
      "id": "cc07-10",
      "topicId": "cc-08",
      "relatedStepId": "cc-08",
      "question": "Rasio video apa yang digunakan untuk konten vertikal seperti Reels, Shorts, dan TikTok?",
      "explanation": "Gunakan rasio 9:16 untuk konten vertikal seperti Reels, Shorts, dan TikTok.",
      "options": [
        {
          "id": "29146896-c124-4c08-ae96-a2663dd37a41",
          "text": "9:16"
        },
        {
          "id": "5fcece60-27fb-4d17-85c5-de4a4392d663",
          "text": "4:3 horizontal cetak"
        },
        {
          "id": "f89768d2-dc98-49fa-be61-1590d8e793ca",
          "text": "1:100"
        },
        {
          "id": "84510c61-fe24-48f3-ba09-ed7c16df0db8",
          "text": "16:9"
        }
      ]
    },
    {
      "id": "cc07-11",
      "topicId": "cc-08",
      "relatedStepId": "cc-08",
      "question": "Rasio video apa yang digunakan untuk format layar lebar?",
      "explanation": "Gunakan rasio 16:9 untuk format layar lebar.",
      "options": [
        {
          "id": "b4e76d99-f90b-41ba-832e-b063da3218ec",
          "text": "2:19"
        },
        {
          "id": "49cfaf6d-6972-4241-a9d0-92f70cc628d0",
          "text": "1:45"
        },
        {
          "id": "8da8ab5e-bfd8-4207-9d09-1823fada5d00",
          "text": "16:9"
        },
        {
          "id": "56cf0647-cf0b-4b61-953a-a576e83d3fa1",
          "text": "9:16"
        }
      ]
    },
    {
      "id": "cc07-12",
      "topicId": "cc-08",
      "relatedStepId": "cc-08",
      "question": "Apa tujuan memeriksa safe area saat menyiapkan video untuk platform berbeda?",
      "explanation": "Periksa safe area agar teks dan objek penting tidak tertutup elemen antarmuka platform.",
      "options": [
        {
          "id": "e8548ec7-8492-4c43-838f-3cdc8e0d4d54",
          "text": "Mengubah warna video menjadi hitam putih"
        },
        {
          "id": "6841cbb1-8934-45da-bb55-3b6caba3d123",
          "text": "Agar teks dan objek penting tidak tertutup elemen antarmuka platform"
        },
        {
          "id": "6d42e7b1-bdf1-4097-b120-fa45c44a7748",
          "text": "Menambah durasi video menjadi satu jam"
        },
        {
          "id": "a8fb2762-9115-4b6c-b044-47d505aee4cf",
          "text": "Menghapus seluruh audio dari video"
        }
      ]
    },
    {
      "id": "cc07-13",
      "topicId": "cc-08",
      "relatedStepId": "cc-08",
      "question": "Mengapa hasil Auto Captions tetap perlu diperiksa sebelum video diekspor?",
      "explanation": "Koreksi ejaan, tanda baca, pemenggalan kalimat, dan waktu tampil sebelum video diekspor.",
      "options": [
        {
          "id": "843a844e-936c-4c2f-baa2-226bb8671790",
          "text": "Untuk mengoreksi ejaan, tanda baca, pemenggalan kalimat, dan waktu tampil"
        },
        {
          "id": "693eb89c-3891-4aac-ba32-574de63576d3",
          "text": "Karena Auto Captions selalu menghasilkan teks kosong"
        },
        {
          "id": "36833fd4-44b0-4183-90ab-604fa438ac8a",
          "text": "Karena Auto Captions menghapus klip video"
        },
        {
          "id": "be6510dd-92d0-4cf6-828e-4af96e576941",
          "text": "Karena Auto Captions mengubah resolusi layar"
        }
      ]
    },
    {
      "id": "cc07-14",
      "topicId": "cc-08",
      "relatedStepId": "cc-08",
      "question": "Dalam latihan tahap cc-08, video diedit menjadi format apa?",
      "explanation": "Latihan cc-08 mengedit video ke format vertikal 9:16, memeriksa area aman, mengoreksi Auto Captions, lalu mengekspor.",
      "options": [
        {
          "id": "c742c03d-a319-43de-ac6c-5020dd99efa1",
          "text": "Format vertikal 9:16 dengan area aman, Auto Captions terkoreksi, lalu diekspor"
        },
        {
          "id": "284d5a63-66f7-491c-9287-128c88b4496f",
          "text": "Gambar diam tanpa audio"
        },
        {
          "id": "837fa00c-33ee-45b4-9c90-568c5ce4b05b",
          "text": "Format teks polos tanpa video"
        },
        {
          "id": "ef1d814d-d772-4e1f-8fb5-78b1c4c3cebd",
          "text": "Dokumen PDF multi-halaman"
        }
      ]
    },
    {
      "id": "cc07-15",
      "topicId": "cc-04",
      "relatedStepId": "cc-04",
      "question": "Mengapa klip yang berurutan perlu dibandingkan saat melakukan color correction?",
      "explanation": "Bandingkan klip yang berurutan supaya perubahan warna tidak terasa mendadak.",
      "options": [
        {
          "id": "c2d64015-9c9d-4c69-9df6-08de717d7bc2",
          "text": "Agar suara musik hilang di antara klip"
        },
        {
          "id": "662bc018-3db4-4a8e-949c-9dcb6c311881",
          "text": "Supaya resolusi turun otomatis"
        },
        {
          "id": "6ff8a3b7-3acd-468b-8b22-3fbbbf98fea5",
          "text": "Supaya perubahan warna tidak terasa mendadak"
        },
        {
          "id": "fa2b6eef-6581-466d-898e-e2934af9a01f",
          "text": "Agar durasi tiap klip menjadi sama persis"
        }
      ]
    }
  ]
};


function shuffleArray(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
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
    Math.min(count, bank.length)
  );

  return pickedQuestions.map((item) => {
    const shuffledOptions = shuffleArray(item.options);

    return {
      ...item,

      // Tetap berupa teks supaya mudah ditampilkan
      // oleh komponen quiz yang sekarang.
      options: shuffledOptions.map((option) => option.text),

      // ID mengikuti posisi pilihan yang sudah diacak.
      optionIds: shuffledOptions.map((option) => option.id),
    };
  });
}

