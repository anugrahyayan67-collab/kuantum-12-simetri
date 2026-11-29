// Naskah narasi "Bahasa Simetri" — Kimia Kuantum pertemuan 12–13: Simetri Molekul & Teori Grup (versi lengkap).
// Setiap adegan berisi baris narasi. Durasi baris dihitung otomatis dari jumlah
// suku kata (lihat timeline.ts) atau dari rekaman suara bila sudah ada,
// jadi cukup ubah teks di sini: visual, subtitle, dan musik ikut menyesuaikan.
//
// Aturan menulis teks narasi (dibaca mesin TTS):
//  - angka & simbol ditulis sebagai kata ("dua puluh meter per detik"),
//  - rumus ditulis sebagai kalimat; rumus rapi tampil di layar (komponen Formula).
// Angka & term sudah dicek di naskah/AUDIT.md (Atkins, Levine, CRC, NIST CCCBDB).
//
// hl     : kata/frasa yang disorot pada subtitle
// pause  : jeda (detik) SETELAH baris dibacakan
// lead   : jeda (detik) sebelum baris pertama adegan
// tail   : jeda (detik) setelah baris terakhir adegan
// fixed  : durasi tetap (detik) untuk adegan tanpa narasi

export type Line = {
  text: string;
  /** Teks khusus TTS (opsional). Bila kosong, dibuat otomatis oleh src/tts.ts. */
  tts?: string;
  hl?: string[];
  pause?: number;
};

export type SceneScript = {
  id: string;
  chapter: string; // nomor bab di heading, "" untuk tanpa heading
  part?: 1 | 2 | 3 | 4 | 5 | 6 | 7; // tujuh bagian (lihat PARTS di ChapterHeading.tsx)
  title: string;
  lines: Line[];
  lead?: number;
  tail?: number;
  fixed?: number;
  mood: 'mystery' | 'title' | 'wonder' | 'build' | 'quantum' | 'tension' | 'bright' | 'resolve' | 'outro';
};

export const SCRIPT: SceneScript[] = [
  {
    "id": "hook",
    "chapter": "",
    "title": "Empat pita",
    "mood": "mystery",
    "lead": 1.6,
    "tail": 1.2,
    "lines": [
      {
        "text": "Tahun sembilan belas sembilan puluh, dua fisikawan menguapkan batang grafit dengan busur listrik, dan mendapatkan serbuk hitam yang larut menjadi cairan merah anggur.",
        "hl": [
          "serbuk hitam"
        ],
        "pause": 0.8
      },
      {
        "text": "Dugaan mereka: serbuk itu adalah C enam puluh, enam puluh atom karbon yang tersusun seperti bola sepak.",
        "hl": [
          "bola sepak"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul dengan enam puluh atom punya seratus tujuh puluh empat cara bergetar. Spektrum inframerahnya mestinya penuh pita yang kusut.",
        "hl": [
          "seratus tujuh puluh empat"
        ],
        "pause": 0.8
      },
      {
        "text": "Kenyataannya, spektrum itu hanya menampilkan empat pita tajam. Tidak lebih.",
        "hl": [
          "empat pita tajam"
        ],
        "pause": 1.0
      },
      {
        "text": "Dan angka empat itu sudah diramalkan bertahun-tahun sebelumnya, tanpa menghitung satu pun gaya ikatan. Cukup dari bentuk molekulnya.",
        "hl": [
          "sudah diramalkan"
        ],
        "pause": 0.8
      },
      {
        "text": "Alat yang membuat ramalan itu adalah teori grup: matematika simetri. Di video ini kita akan mempelajarinya dari nol sampai bisa memakainya sendiri.",
        "hl": [
          "teori grup"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "title",
    "chapter": "",
    "title": "Bahasa Simetri",
    "mood": "title",
    "fixed": 7,
    "lines": []
  },
  {
    "id": "roadmap",
    "chapter": "",
    "title": "Peta perjalanan",
    "mood": "wonder",
    "lead": 0.8,
    "tail": 1.6,
    "lines": [
      {
        "text": "Perjalanan kita panjang, jadi mari lihat petanya dulu. Ada tujuh bagian, dan setiap bagian berdiri di atas bagian sebelumnya.",
        "hl": [
          "tujuh bagian"
        ],
        "pause": 0.8
      },
      {
        "text": "Pertama, operasi simetri: gerakan apa saja yang membuat molekul tampak tidak berubah, dan bagaimana menuliskannya sebagai matriks.",
        "hl": [
          "operasi simetri"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua, grup titik: cara memberi nama pada himpunan simetri sebuah molekul, lengkap dengan diagram alirnya. Dari sini kita langsung bisa meramal kepolaran.",
        "hl": [
          "grup titik"
        ],
        "pause": 0.7
      },
      {
        "text": "Ketiga, struktur grup dan representasi: mengapa operasi-operasi itu membentuk grup, dan bagaimana grup itu bertindak pada orbital.",
        "hl": [
          "representasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Keempat, tabel karakter dan rumus reduksi: alat hitung utama teori grup. Kelima, orbital molekul yang disusun dari simetri.",
        "hl": [
          "tabel karakter",
          "rumus reduksi"
        ],
        "pause": 0.7
      },
      {
        "text": "Keenam, getaran dan transisi elektronik: dari sinilah empat pita C enam puluh terjawab. Ketujuh, kiralitas dan aktivitas optik.",
        "hl": [
          "getaran",
          "kiralitas"
        ],
        "pause": 0.8
      },
      {
        "text": "Kita tidak akan terburu-buru. Setiap gagasan dibangun pelan, dengan contoh yang dihitung sampai selesai.",
        "hl": [
          "tidak akan terburu-buru"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "why",
    "chapter": "01",
    "title": "Mengapa simetri penting",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari mulai dari molekul air. Putar molekul ini setengah putaran terhadap garis yang membagi dua sudut H O H.",
        "hl": [
          "setengah putaran"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua atom hidrogen bertukar tempat. Tetapi karena keduanya identik, molekul itu tampak persis seperti semula.",
        "hl": [
          "persis seperti semula"
        ],
        "pause": 0.7
      },
      {
        "text": "Yang lebih penting, operator Hamilton molekul juga tidak berubah. Setiap tarikan elektron ke hidrogen pertama berubah menjadi tarikan yang sama besar ke hidrogen kedua.",
        "hl": [
          "operator Hamilton"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam bahasa kuantum, operator putaran itu komut dengan Hamiltonian. Dan kita sudah tahu akibatnya: keduanya punya fungsi eigen bersama.",
        "hl": [
          "komut dengan Hamiltonian",
          "fungsi eigen bersama"
        ],
        "pause": 0.8
      },
      {
        "text": "Artinya, setiap keadaan stasioner bisa diberi label menurut perilakunya terhadap operasi simetri. Untuk paritas, labelnya genap atau ganjil.",
        "hl": [
          "diberi label"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk molekul, labelnya berupa lambang seperti a satu, b dua, e, atau t dua g. Label itu bukan hiasan.",
        "hl": [
          "bukan hiasan"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari label saja kita bisa tahu empat hal: degenerasi tingkat energi, integral mana yang pasti nol, transisi mana yang diizinkan, dan bagaimana perhitungan dipecah menjadi bagian kecil.",
        "hl": [
          "empat hal"
        ],
        "pause": 0.8
      },
      {
        "text": "Semua itu dapat diketahui sebelum persamaan Schrödinger diselesaikan. Langkah pertamanya: mendaftar dengan cermat simetri apa saja yang dimiliki molekul.",
        "hl": [
          "sebelum persamaan Schrödinger diselesaikan"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "element",
    "chapter": "02",
    "title": "Unsur dan operasi",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Ada dua istilah yang sering tertukar, jadi kita bedakan sejak awal: operasi simetri dan unsur simetri.",
        "hl": [
          "operasi simetri",
          "unsur simetri"
        ],
        "pause": 0.7
      },
      {
        "text": "Operasi simetri adalah gerakan yang membawa molekul ke kedudukan yang tidak bisa dibedakan dari semula. Setiap atom pindah ke tempat atom sejenis, atau tetap di tempatnya.",
        "hl": [
          "tidak bisa dibedakan"
        ],
        "pause": 0.7
      },
      {
        "text": "Unsur simetri adalah benda geometri yang menjadi acuan operasi itu: sebuah titik, sebuah garis, atau sebuah bidang.",
        "hl": [
          "titik",
          "garis",
          "bidang"
        ],
        "pause": 0.7
      },
      {
        "text": "Bedanya halus tetapi penting. Satu unsur bisa menghasilkan lebih dari satu operasi.",
        "hl": [
          "lebih dari satu operasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Lihat amonia dari atas. Sumbu yang melewati nitrogen adalah satu unsur. Tetapi putaran seratus dua puluh derajat dan dua ratus empat puluh derajat adalah dua operasi yang berbeda.",
        "hl": [
          "satu unsur",
          "dua operasi"
        ],
        "pause": 0.8
      },
      {
        "text": "Karena molekul selalu punya satu titik yang tidak pernah bergerak, yaitu pusat massanya, hanya ada lima jenis operasi yang mungkin.",
        "hl": [
          "lima jenis operasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Identitas E, putaran C n, pencerminan sigma, inversi i, dan putaran tak wajar S n. Mari kita bahas satu per satu.",
        "hl": [
          "Identitas E",
          "putaran C n",
          "pencerminan sigma",
          "inversi i",
          "putaran tak wajar S n"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "rotation",
    "chapter": "03",
    "title": "Identitas dan putaran",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Identitas, E, berarti tidak melakukan apa-apa. Kedengarannya remeh, tetapi ia wajib ada agar himpunan operasi membentuk grup, sama seperti angka nol dalam penjumlahan.",
        "hl": [
          "Identitas, E",
          "angka nol"
        ],
        "pause": 0.8
      },
      {
        "text": "Putaran sejati, C n, adalah putaran sebesar tiga ratus enam puluh derajat dibagi n. Sumbunya disebut sumbu putar lipat n.",
        "hl": [
          "C n",
          "lipat n"
        ],
        "pause": 0.7
      },
      {
        "text": "Air punya sumbu C dua: putaran seratus delapan puluh derajat. Amonia punya C tiga. Benzena punya C enam: setiap putaran enam puluh derajat membuatnya tampak sama.",
        "hl": [
          "C dua",
          "C tiga",
          "C enam"
        ],
        "pause": 0.7
      },
      {
        "text": "Putaran C n yang diulang k kali ditulis C n pangkat k. Jelas, diulang n kali kita kembali ke awal: C n pangkat n sama dengan E.",
        "hl": [
          "C n pangkat n sama dengan E"
        ],
        "pause": 0.7
      },
      {
        "text": "Beberapa pangkat bisa disederhanakan. C enam pangkat dua adalah putaran seratus dua puluh derajat, yaitu C tiga. C enam pangkat tiga adalah C dua.",
        "hl": [
          "C enam pangkat dua",
          "C enam pangkat tiga"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi sumbu C enam benzena sekaligus memuat sumbu C tiga dan C dua di garis yang sama.",
        "hl": [
          "sekaligus memuat"
        ],
        "pause": 0.7
      },
      {
        "text": "Sumbu dengan n terbesar disebut sumbu utama, dan menurut kesepakatan dijadikan sumbu z. Arah putaran dihitung berlawanan jarum jam bila dilihat dari ujung positif sumbu.",
        "hl": [
          "sumbu utama",
          "sumbu z"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "mirror",
    "chapter": "04",
    "title": "Bidang cermin",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Operasi kedua adalah pencerminan, sigma. Setiap atom dipantulkan melalui sebuah bidang ke jarak yang sama di sisi seberang.",
        "hl": [
          "pencerminan, sigma"
        ],
        "pause": 0.7
      },
      {
        "text": "Bidang cermin diberi nama menurut letaknya terhadap sumbu utama. Ini penting, karena namanya akan muncul di label grup titik.",
        "hl": [
          "letaknya terhadap sumbu utama"
        ],
        "pause": 0.7
      },
      {
        "text": "Sigma h, horizontal, tegak lurus sumbu utama. Pada boron trifluorida, sigma h adalah bidang molekul itu sendiri.",
        "hl": [
          "Sigma h, horizontal"
        ],
        "pause": 0.7
      },
      {
        "text": "Sigma v, vertikal, memuat sumbu utama. Air punya dua: bidang molekul, dan bidang yang memotongnya tegak lurus.",
        "hl": [
          "Sigma v, vertikal"
        ],
        "pause": 0.7
      },
      {
        "text": "Perhatikan, kedua bidang air itu berbeda secara fisis. Yang satu menukar kedua hidrogen, yang lain membiarkan semua atom di tempatnya.",
        "hl": [
          "berbeda secara fisis"
        ],
        "pause": 0.8
      },
      {
        "text": "Sigma d, dihedral, juga memuat sumbu utama, tetapi membagi dua sudut antara dua sumbu C dua yang tegak lurus sumbu utama.",
        "hl": [
          "Sigma d, dihedral"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu sifat sederhana: mencerminkan dua kali mengembalikan semuanya. Sigma kuadrat sama dengan E.",
        "hl": [
          "Sigma kuadrat sama dengan E"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "inversion",
    "chapter": "05",
    "title": "Pusat inversi",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Operasi ketiga adalah inversi, i. Setiap titik ditarik lurus melalui satu titik pusat, ke jarak yang sama di sisi seberang.",
        "hl": [
          "inversi, i"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam koordinat, x menjadi minus x, y menjadi minus y, dan z menjadi minus z sekaligus.",
        "hl": [
          "minus x",
          "minus y",
          "minus z"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul yang punya pusat inversi disebut sentrosimetris. Setiap atom yang tidak tepat di pusat harus punya pasangan sejenis di seberangnya.",
        "hl": [
          "sentrosimetris"
        ],
        "pause": 0.7
      },
      {
        "text": "Karbon dioksida, benzena, etilena, dan belerang heksafluorida adalah contohnya.",
        "pause": 0.7
      },
      {
        "text": "Air, amonia, dan metana tidak punya pusat inversi. Coba cari pasangan untuk atom oksigen air: tidak ada.",
        "hl": [
          "tidak punya pusat inversi"
        ],
        "pause": 0.8
      },
      {
        "text": "Inversi dua kali juga kembali ke awal: i kuadrat sama dengan E. Dan atom yang tepat di pusat tidak berpindah sama sekali.",
        "hl": [
          "i kuadrat sama dengan E"
        ],
        "pause": 0.7
      },
      {
        "text": "Kelak kita akan melihat bahwa inversi inilah asal label g dan u pada orbital, dari bahasa Jerman gerade dan ungerade, genap dan ganjil.",
        "hl": [
          "gerade dan ungerade"
        ],
        "pause": 1.0,
        "tts": "Kelak kita akan melihat bahwa inversi inilah asal label ge dan u pada orbital, dari bahasa Jerman gerade dan ungerade, genap dan ganjil."
      }
    ]
  },
  {
    "id": "improper",
    "chapter": "06",
    "title": "Putaran tak wajar",
    "mood": "tension",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Operasi keempat paling licik: putaran tak wajar, S n. Ia gabungan dua langkah.",
        "hl": [
          "putaran tak wajar, S n"
        ],
        "pause": 0.7
      },
      {
        "text": "Langkah pertama, putar sebesar tiga ratus enam puluh derajat dibagi n. Langkah kedua, cerminkan pada bidang yang tegak lurus sumbu itu.",
        "hl": [
          "Langkah pertama",
          "Langkah kedua"
        ],
        "pause": 0.7
      },
      {
        "text": "Yang mengejutkan: molekul bisa punya sumbu S n tanpa punya sumbu C n maupun bidang sigma h secara terpisah.",
        "hl": [
          "tanpa punya sumbu C n"
        ],
        "pause": 0.8
      },
      {
        "text": "Metana adalah contoh klasiknya. Letakkan karbon di pusat, dan empat hidrogen di sudut-sudut kubus yang berselang-seling.",
        "hl": [
          "Metana"
        ],
        "pause": 0.7
      },
      {
        "text": "Putar sembilan puluh derajat terhadap sumbu z: hidrogen pindah ke sudut kubus yang kosong. Jadi C empat bukan operasi simetri.",
        "hl": [
          "C empat bukan operasi simetri"
        ],
        "pause": 0.7
      },
      {
        "text": "Cerminkan saja pada bidang x y: hidrogen juga jatuh di sudut kosong. Sigma h pun bukan operasi simetri.",
        "hl": [
          "Sigma h pun bukan"
        ],
        "pause": 0.7
      },
      {
        "text": "Tetapi lakukan keduanya berurutan, dan setiap hidrogen jatuh tepat di posisi hidrogen lain. S empat adalah operasi simetri metana.",
        "hl": [
          "S empat adalah operasi simetri metana"
        ],
        "pause": 0.8
      },
      {
        "text": "Dua kasus khusus perlu diingat. S satu, putar tiga ratus enam puluh lalu cerminkan, sama dengan sigma. S dua, putar seratus delapan puluh lalu cerminkan, sama dengan i.",
        "hl": [
          "S satu",
          "S dua"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "powers",
    "chapter": "07",
    "title": "Pangkat S n",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Apa yang terjadi bila S empat diulang? Mari ikuti langkahnya.",
        "hl": [
          "S empat diulang"
        ],
        "pause": 0.7
      },
      {
        "text": "S empat kuadrat berarti dua kali putaran sembilan puluh derajat, dan dua kali pencerminan. Dua pencerminan saling menghapus, tersisa putaran seratus delapan puluh derajat.",
        "hl": [
          "dua kali pencerminan"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi S empat kuadrat sama dengan C dua. Molekul yang punya sumbu S empat otomatis punya sumbu C dua di garis yang sama.",
        "hl": [
          "S empat kuadrat sama dengan C dua"
        ],
        "pause": 0.7
      },
      {
        "text": "S empat pangkat tiga adalah kebalikan S empat, dan S empat pangkat empat kembali ke E. Sumbu S empat menghasilkan dua operasi baru: S empat dan S empat pangkat tiga.",
        "hl": [
          "kebalikan S empat"
        ],
        "pause": 0.7
      },
      {
        "text": "Secara umum, bila n genap, S n pangkat n sama dengan E. Bila n ganjil, jumlah pencerminannya ganjil, sehingga S n pangkat n sama dengan sigma h.",
        "hl": [
          "n genap",
          "n ganjil"
        ],
        "pause": 0.8
      },
      {
        "text": "Akibatnya, sumbu S n dengan n ganjil selalu datang bersama C n dan sigma h yang terpisah. Hanya S n dengan n genap yang bisa bersembunyi, seperti pada metana.",
        "hl": [
          "bisa bersembunyi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "matrix",
    "chapter": "08",
    "title": "Operasi sebagai matriks",
    "mood": "quantum",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Setiap operasi simetri memindahkan titik x y z ke titik baru secara linear. Jadi setiap operasi bisa ditulis sebagai perkalian dengan matriks tiga kali tiga.",
        "hl": [
          "matriks tiga kali tiga"
        ],
        "pause": 0.7
      },
      {
        "text": "Mari turunkan matriks putaran. Titik di bidang x y dengan jarak rho dan sudut phi punya x sama dengan rho cos phi, dan y sama dengan rho sin phi.",
        "hl": [
          "rho cos phi",
          "rho sin phi"
        ],
        "pause": 0.7
      },
      {
        "text": "Setelah diputar sebesar theta, sudutnya menjadi phi plus theta. Dengan rumus jumlah sudut, x baru sama dengan x cos theta minus y sin theta, dan y baru sama dengan x sin theta plus y cos theta.",
        "hl": [
          "phi plus theta"
        ],
        "pause": 0.8
      },
      {
        "text": "Koordinat z tidak berubah. Itulah tiga baris matriks C n. Untuk S n, cukup tambahkan pembalikan tanda pada z.",
        "hl": [
          "matriks C n"
        ],
        "pause": 0.7
      },
      {
        "text": "Pencerminan hanya membalik tanda koordinat yang tegak lurus bidang. Sigma pada bidang x y menjadi matriks diagonal satu, satu, minus satu.",
        "hl": [
          "diagonal satu, satu, minus satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Inversi adalah minus matriks identitas, dan identitas adalah matriks identitas.",
        "hl": [
          "minus matriks identitas"
        ],
        "pause": 0.7
      },
      {
        "text": "Dua angka dari matriks ini akan sering kita pakai. Determinan bernilai plus satu untuk operasi sejati, dan minus satu untuk operasi tak sejati, yang mengubah tangan kanan menjadi tangan kiri.",
        "hl": [
          "Determinan"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan teras, jumlah unsur diagonal, hanya bergantung pada sudut putar: satu plus dua cos theta untuk putaran, minus satu plus dua cos theta untuk putaran tak wajar. Ingat angka ini, kita akan memakainya lagi untuk getaran.",
        "hl": [
          "teras",
          "satu plus dua cos theta"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "count",
    "chapter": "09",
    "title": "Mendaftar operasi",
    "mood": "resolve",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita latih mata. Kita daftar semua operasi tiga molekul, dari yang sederhana sampai yang licik.",
        "hl": [
          "latih mata"
        ],
        "pause": 0.7
      },
      {
        "text": "Air. Satu sumbu C dua, dua bidang sigma v, tanpa pusat inversi. Ditambah E, jumlahnya empat operasi.",
        "hl": [
          "empat operasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Amonia. Sumbu C tiga memberi dua operasi, C tiga dan C tiga kuadrat. Ada tiga bidang sigma v, masing-masing memuat satu ikatan N H. Ditambah E, enam operasi.",
        "hl": [
          "enam operasi"
        ],
        "pause": 0.8
      },
      {
        "text": "Metana. Empat sumbu C tiga sepanjang ikatan C H, masing-masing memberi dua operasi: delapan. Tiga sumbu S empat, masing-masing dua operasi: enam.",
        "hl": [
          "delapan",
          "enam"
        ],
        "pause": 0.7
      },
      {
        "text": "Ketiga sumbu S empat itu sekaligus sumbu C dua: tiga operasi lagi. Ada enam bidang cermin, masing-masing memuat karbon dan dua hidrogen: enam.",
        "hl": [
          "tiga operasi lagi"
        ],
        "pause": 0.7
      },
      {
        "text": "Ditambah E: satu plus delapan plus tiga plus enam plus enam, sama dengan dua puluh empat operasi.",
        "hl": [
          "dua puluh empat operasi"
        ],
        "pause": 0.8
      },
      {
        "text": "Banyaknya operasi ini disebut orde grup, dan kita tulis h. Air berorde empat, amonia enam, metana dua puluh empat. Angka h akan muncul di setiap rumus nanti.",
        "hl": [
          "orde grup"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "pointgroup",
    "chapter": "10",
    "title": "Grup titik",
    "mood": "wonder",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Himpunan lengkap operasi simetri sebuah molekul selalu membentuk struktur matematika yang disebut grup. Definisinya akan kita bahas di bagian tiga.",
        "hl": [
          "grup"
        ],
        "pause": 0.7
      },
      {
        "text": "Karena semua operasi itu membiarkan satu titik tetap, yaitu pusat massa, grupnya disebut grup titik.",
        "hl": [
          "grup titik"
        ],
        "pause": 0.7
      },
      {
        "text": "Grup titik diberi nama dengan lambang Schoenflies. Air termasuk C dua v, amonia C tiga v, metana T d.",
        "hl": [
          "lambang Schoenflies"
        ],
        "pause": 0.7,
        "tts": "Grup titik diberi nama dengan lambang Syunflis. Air termasuk C dua v, amonia C tiga v, metana T d."
      },
      {
        "text": "Meskipun ada tak hingga banyaknya grup titik, molekul nyata hampir selalu masuk beberapa keluarga saja. Kita kenali mulai dari yang simetrinya paling rendah.",
        "hl": [
          "beberapa keluarga"
        ],
        "pause": 0.7
      },
      {
        "text": "C satu: hanya punya E. Contohnya bromoklorofluorometana, karbon dengan empat substituen berbeda.",
        "hl": [
          "C satu"
        ],
        "pause": 0.7
      },
      {
        "text": "C s: hanya satu bidang cermin, seperti asam hipoklorit. C i: hanya pusat inversi. C n: hanya satu sumbu C n, seperti hidrogen peroksida yang termasuk C dua.",
        "hl": [
          "C s",
          "C i",
          "C n"
        ],
        "pause": 0.7
      },
      {
        "text": "C n v: sumbu C n ditambah n bidang sigma v, seperti air dan amonia. C n h: sumbu C n ditambah sigma h, seperti trans N dua F dua.",
        "hl": [
          "C n v",
          "C n h"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "families",
    "chapter": "11",
    "title": "Keluarga D dan grup kubik",
    "mood": "wonder",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Keluarga berikutnya ditandai oleh huruf D. Cirinya: selain sumbu utama C n, ada n sumbu C dua yang tegak lurus padanya.",
        "hl": [
          "n sumbu C dua yang tegak lurus"
        ],
        "pause": 0.7
      },
      {
        "text": "D n: hanya sumbu-sumbu itu, tanpa bidang cermin. Kompleks trisetilenadiamina kobalt adalah contohnya, termasuk D tiga.",
        "hl": [
          "D n"
        ],
        "pause": 0.7
      },
      {
        "text": "D n h: ditambah sigma h. Boron trifluorida D tiga h, ion tetrakloroplatinat D empat h, benzena D enam h.",
        "hl": [
          "D n h"
        ],
        "pause": 0.7
      },
      {
        "text": "D n d: ditambah n bidang sigma d. Alena termasuk D dua d, etana konformasi bersilang termasuk D tiga d.",
        "hl": [
          "D n d"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul linear punya keluarga sendiri. Dengan pusat inversi, seperti karbon dioksida, D tak hingga h. Tanpa pusat inversi, seperti H C l, C tak hingga v.",
        "hl": [
          "D tak hingga h",
          "C tak hingga v"
        ],
        "pause": 0.7
      },
      {
        "text": "Terakhir, grup berderajat tinggi, yang punya lebih dari satu sumbu berorde tiga atau lebih.",
        "hl": [
          "lebih dari satu sumbu"
        ],
        "pause": 0.7
      },
      {
        "text": "T d, tetrahedron, berorde dua puluh empat: metana. O h, oktahedron, berorde empat puluh delapan: belerang heksafluorida. I h, ikosahedron, berorde seratus dua puluh: C enam puluh.",
        "hl": [
          "T d",
          "O h",
          "I h"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "flowchart",
    "chapter": "12",
    "title": "Diagram alir",
    "mood": "build",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Menentukan grup titik bisa dibuat sistematis. Ajukan pertanyaan-pertanyaan berikut secara berurutan, dan jangan melompat.",
        "hl": [
          "secara berurutan"
        ],
        "pause": 0.7
      },
      {
        "text": "Pertanyaan satu: apakah molekulnya linear? Jika ya, cukup cek pusat inversi. Ada, D tak hingga h. Tidak ada, C tak hingga v.",
        "hl": [
          "apakah molekulnya linear"
        ],
        "pause": 0.7
      },
      {
        "text": "Pertanyaan dua: adakah dua atau lebih sumbu C n dengan n paling kecil tiga? Jika ya, grupnya berderajat tinggi: ada C lima, I h. Ada C empat dan pusat inversi, O h. Hanya C tiga dan S empat, T d.",
        "hl": [
          "dua atau lebih sumbu C n"
        ],
        "pause": 0.8
      },
      {
        "text": "Pertanyaan tiga: adakah sumbu putar sejati sama sekali? Jika tidak: ada bidang cermin, C s. Ada pusat inversi, C i. Tidak keduanya, C satu.",
        "hl": [
          "sumbu putar sejati"
        ],
        "pause": 0.7
      },
      {
        "text": "Pertanyaan empat: pilih sumbu utama C n. Adakah n sumbu C dua yang tegak lurus padanya? Jika ya, kita masuk keluarga D.",
        "hl": [
          "keluarga D"
        ],
        "pause": 0.7
      },
      {
        "text": "Di keluarga D: ada sigma h, D n h. Ada n bidang sigma d, D n d. Tanpa bidang cermin, D n.",
        "hl": [
          "D n h",
          "D n d"
        ],
        "pause": 0.7
      },
      {
        "text": "Jika tidak ada C dua tegak lurus, kita di keluarga C: ada sigma h, C n h. Ada n bidang sigma v, C n v. Ada S dua n berimpit dengan sumbu utama, S dua n. Selain itu, C n.",
        "hl": [
          "keluarga C"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "flowdemo",
    "chapter": "13",
    "title": "Diagram alir dalam praktik",
    "mood": "resolve",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari jalankan diagram alir itu pada lima molekul, pelan-pelan.",
        "hl": [
          "lima molekul"
        ],
        "pause": 0.7
      },
      {
        "text": "Diklorometana. Tidak linear, hanya satu sumbu C dua, tanpa C dua tegak lurus, tanpa sigma h, tetapi ada dua sigma v. Hasilnya C dua v.",
        "hl": [
          "Diklorometana"
        ],
        "pause": 0.7
      },
      {
        "text": "Kloroform. Sumbu C tiga sepanjang ikatan C H, tiga sigma v, tanpa C dua tegak lurus. Hasilnya C tiga v.",
        "hl": [
          "Kloroform"
        ],
        "pause": 0.7
      },
      {
        "text": "Fosfor pentaklorida, bipiramida segitiga. Sumbu utama C tiga melalui kedua klor aksial, tiga C dua tegak lurus sepanjang ikatan ekuatorial, dan bidang ekuatorial adalah sigma h. Hasilnya D tiga h.",
        "hl": [
          "Fosfor pentaklorida"
        ],
        "pause": 0.8
      },
      {
        "text": "Trans N dua F dua. Sumbu C dua tegak lurus bidang molekul, tanpa C dua lain, dan bidang molekul adalah sigma h. Hasilnya C dua h, dan pusat inversi muncul otomatis.",
        "hl": [
          "Trans N dua F dua"
        ],
        "pause": 0.7,
        "tts": "Trans en dua ef dua. Sumbu C dua tegak lurus bidang molekul, tanpa C dua lain, dan bidang molekul adalah sigma h. Hasilnya C dua h, dan pusat inversi muncul otomatis."
      },
      {
        "text": "Hidrogen peroksida. Satu sumbu C dua yang membagi sudut dihedral, tanpa bidang cermin, tanpa pusat inversi. Hasilnya C dua.",
        "hl": [
          "Hidrogen peroksida"
        ],
        "pause": 0.7
      },
      {
        "text": "Perhatikan isomer cis N dua F dua: sumbu C duanya terletak di bidang molekul, dengan dua sigma v, sehingga grupnya C dua v. Rumus sama, grup berbeda.",
        "hl": [
          "Rumus sama, grup berbeda"
        ],
        "pause": 1.0,
        "tts": "Perhatikan isomer cis en dua ef dua: sumbu C duanya terletak di bidang molekul, dengan dua sigma v, sehingga grupnya C dua v. Rumus sama, grup berbeda."
      }
    ]
  },
  {
    "id": "geometry3d",
    "chapter": "14",
    "title": "Pakai geometri tiga dimensi",
    "mood": "tension",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Ada satu jebakan yang sering membuat jawaban salah: grup titik ditentukan oleh geometri tiga dimensi yang sebenarnya, bukan oleh rumus struktur di kertas.",
        "hl": [
          "geometri tiga dimensi"
        ],
        "pause": 0.8
      },
      {
        "text": "Hidrogen peroksida tampak datar bila ditulis H O O H. Padahal sudut dihedralnya sekitar seratus dua belas derajat, sehingga grupnya C dua, bukan C dua h.",
        "hl": [
          "sekitar seratus dua belas derajat"
        ],
        "pause": 0.7
      },
      {
        "text": "Sikloheksana kursi bukan segi enam datar D enam h, tetapi D tiga d.",
        "hl": [
          "D tiga d"
        ],
        "pause": 0.7
      },
      {
        "text": "Contoh paling indah adalah alena: dua gugus C H dua di ujung-ujungnya terletak pada bidang yang saling tegak lurus.",
        "hl": [
          "alena"
        ],
        "pause": 0.7
      },
      {
        "text": "Sumbu C C C adalah sumbu C dua. Ada dua sumbu C dua lagi yang tegak lurus padanya, membentuk sudut empat puluh lima derajat dengan kedua bidang C H dua. Jadi alena masuk keluarga D dua.",
        "hl": [
          "keluarga D dua"
        ],
        "pause": 0.8
      },
      {
        "text": "Tidak ada sigma h, tetapi kedua bidang H C H membagi dua sudut antara sumbu C dua tegak lurus: itulah sigma d. Grupnya D dua d.",
        "hl": [
          "D dua d"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan sumbu C C C ternyata sumbu S empat tersembunyi: putar sembilan puluh derajat lalu cerminkan, maka ujung depan jatuh tepat di posisi ujung belakang.",
        "hl": [
          "S empat tersembunyi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "dipole",
    "chapter": "15",
    "title": "Simetri dan momen dipol",
    "mood": "quantum",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang hasil pertama teori kita yang bisa langsung diuji: kepolaran.",
        "hl": [
          "kepolaran"
        ],
        "pause": 0.7
      },
      {
        "text": "Momen dipol adalah sifat molekul. Setelah operasi simetri, molekul tidak bisa dibedakan dari semula, jadi vektor dipolnya pun harus tetap sama.",
        "hl": [
          "harus tetap sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila ada sumbu C n, dipol harus terletak pada sumbu itu. Vektor yang miring akan berubah arah oleh putaran.",
        "hl": [
          "terletak pada sumbu itu"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila ada dua sumbu yang tidak berimpit, dipol tidak bisa terletak pada keduanya sekaligus. Satu-satunya pilihan: nol.",
        "hl": [
          "nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila ada bidang cermin, dipol harus terletak pada bidang itu. Bila ada sigma h atau pusat inversi, dipol pasti nol, karena inversi membalik setiap vektor.",
        "hl": [
          "pasti nol"
        ],
        "pause": 0.8
      },
      {
        "text": "Kesimpulannya ringkas: hanya grup C satu, C s, C n, dan C n v yang mengizinkan momen dipol permanen. Semua grup lain memaksa dipol nol.",
        "hl": [
          "C satu, C s, C n, dan C n v"
        ],
        "pause": 0.8
      },
      {
        "text": "Simetri tidak mengatakan berapa besar dipolnya. Simetri hanya mengatakan kapan dipol itu pasti nol.",
        "hl": [
          "pasti nol"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "polar",
    "chapter": "16",
    "title": "Polar atau tidak",
    "mood": "resolve",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari uji aturan ini. Belerang tetrafluorida, bentuk jungkat-jungkit, termasuk C dua v. Polar, dengan dipol sepanjang sumbu C dua.",
        "hl": [
          "Belerang tetrafluorida"
        ],
        "pause": 0.7
      },
      {
        "text": "Xenon tetrafluorida, bujur sangkar, termasuk D empat h: nonpolar, meskipun setiap ikatannya polar.",
        "hl": [
          "D empat h"
        ],
        "pause": 0.7
      },
      {
        "text": "Cis dikloroetena termasuk C dua v dan polar, sekitar satu koma sembilan debye. Trans dikloroetena termasuk C dua h, punya pusat inversi, jadi tepat nol.",
        "hl": [
          "satu koma sembilan debye",
          "tepat nol"
        ],
        "pause": 0.8
      },
      {
        "text": "Kita juga bisa memperkirakan besarnya dengan menjumlahkan momen ikatan sebagai vektor. Klorobenzena punya momen satu koma enam sembilan debye.",
        "hl": [
          "menjumlahkan momen ikatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Dua vektor sama besar yang membentuk sudut phi menghasilkan dua kali momen kali cos setengah phi. Untuk orto, sudutnya enam puluh derajat, hasilnya sekitar dua koma sembilan tiga debye.",
        "hl": [
          "cos setengah phi"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk meta, seratus dua puluh derajat: satu koma enam sembilan. Untuk para, seratus delapan puluh derajat: nol.",
        "hl": [
          "meta",
          "para"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasil terukur: dua koma lima, satu koma tujuh dua, dan nol. Meta cocok, orto meleset sekitar tujuh belas persen karena kedua klor saling memengaruhi. Tetapi para tepat nol, karena simetri yang menjaminnya. Penjumlahan vektor adalah model, simetri adalah hukum.",
        "hl": [
          "simetri adalah hukum"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "axioms",
    "chapter": "17",
    "title": "Empat syarat grup",
    "mood": "quantum",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Kita sudah memakai kata grup berkali-kali. Sekarang saatnya mendefinisikannya dengan tepat.",
        "hl": [
          "mendefinisikannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Grup adalah himpunan unsur beserta satu cara menggabungkan dua unsur, yang kita sebut perkalian, dengan empat syarat.",
        "hl": [
          "empat syarat"
        ],
        "pause": 0.7
      },
      {
        "text": "Syarat satu, tertutup: hasil kali dua unsur grup juga unsur grup. Melakukan dua operasi simetri berurutan pasti juga operasi simetri.",
        "hl": [
          "tertutup"
        ],
        "pause": 0.7
      },
      {
        "text": "Syarat dua, ada identitas: unsur E yang tidak mengubah apa pun bila dikalikan.",
        "hl": [
          "ada identitas"
        ],
        "pause": 0.7
      },
      {
        "text": "Syarat tiga, setiap unsur punya invers: operasi yang membatalkannya. Invers C tiga adalah C tiga kuadrat, invers sigma adalah sigma sendiri.",
        "hl": [
          "punya invers"
        ],
        "pause": 0.7
      },
      {
        "text": "Syarat empat, asosiatif: A dikali B, lalu dikali C, sama dengan A dikali hasil B kali C.",
        "hl": [
          "asosiatif"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu hal yang tidak disyaratkan: urutan. A kali B tidak harus sama dengan B kali A. Dan perhatikan cara membacanya: A B berarti lakukan B dulu, baru A, seperti operator dalam mekanika kuantum.",
        "hl": [
          "tidak harus sama"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "multtable",
    "chapter": "18",
    "title": "Tabel perkalian C dua v",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Semua informasi tentang sebuah grup tersimpan dalam tabel perkaliannya. Mari isi tabel untuk C dua v, grup molekul air.",
        "hl": [
          "tabel perkaliannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Baris dan kolom berisi keempat operasi: E, C dua, sigma v, dan sigma v aksen. Setiap kotak berisi hasil kali baris dengan kolom.",
        "hl": [
          "Setiap kotak"
        ],
        "pause": 0.7
      },
      {
        "text": "Baris E dan kolom E mudah: identitas tidak mengubah apa pun. Diagonalnya juga mudah: setiap operasi C dua v adalah invers dirinya sendiri, jadi kuadratnya E.",
        "hl": [
          "Diagonalnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Sekarang kotak yang menarik: sigma v dikali C dua. Ikuti satu titik. Putar dulu seratus delapan puluh derajat, lalu cerminkan pada bidang x z.",
        "hl": [
          "sigma v dikali C dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Titik x y z menjadi minus x minus y z, lalu menjadi minus x y z. Itu persis efek sigma v aksen, pencerminan pada bidang y z.",
        "hl": [
          "sigma v aksen"
        ],
        "pause": 0.7
      },
      {
        "text": "Dengan cara yang sama, seluruh tabel terisi. Perhatikan dua hal: setiap operasi muncul tepat sekali di setiap baris dan setiap kolom, seperti sudoku.",
        "hl": [
          "tepat sekali"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan tabelnya simetris terhadap diagonal: urutan tidak berpengaruh. Grup seperti ini disebut abelian, atau komutatif.",
        "hl": [
          "abelian"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "c3v",
    "chapter": "19",
    "title": "Grup yang tidak komutatif",
    "mood": "tension",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Tidak semua grup seramah itu. Amonia, grup C tiga v, adalah contoh grup yang urutannya penting.",
        "hl": [
          "urutannya penting"
        ],
        "pause": 0.7
      },
      {
        "text": "Beri nomor pada ketiga hidrogen agar perpindahannya terlihat: satu, dua, tiga.",
        "hl": [
          "Beri nomor"
        ],
        "pause": 0.7
      },
      {
        "text": "Pertama, lakukan C tiga dulu, lalu sigma v yang memuat hidrogen satu. Catat di mana setiap nomor berakhir.",
        "hl": [
          "C tiga dulu"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua, balik urutannya: sigma v dulu, baru C tiga. Hasil akhirnya berbeda. Yang pertama setara dengan satu bidang cermin, yang kedua setara dengan bidang cermin lain.",
        "hl": [
          "Hasil akhirnya berbeda"
        ],
        "pause": 0.8
      },
      {
        "text": "Jadi sigma v kali C tiga tidak sama dengan C tiga kali sigma v. C tiga v adalah grup tidak komutatif.",
        "hl": [
          "grup tidak komutatif"
        ],
        "pause": 0.7
      },
      {
        "text": "Ini bukan sekadar keanehan matematika. Ketidakkomutatifan inilah yang kelak memaksa sebagian tingkat energi amonia menjadi berdegenerasi dua.",
        "hl": [
          "berdegenerasi dua"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "classes",
    "chapter": "20",
    "title": "Subgrup dan kelas",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Dua gagasan lagi dari struktur grup, karena keduanya akan muncul langsung di tabel karakter: subgrup dan kelas.",
        "hl": [
          "subgrup dan kelas"
        ],
        "pause": 0.7
      },
      {
        "text": "Subgrup adalah bagian dari grup yang sudah merupakan grup sendiri. Pada C tiga v, himpunan E, C tiga, dan C tiga kuadrat adalah subgrup C tiga.",
        "hl": [
          "Subgrup"
        ],
        "pause": 0.7
      },
      {
        "text": "Teorema Lagrange mengatakan: orde subgrup selalu membagi habis orde grup. C tiga v berorde enam bisa punya subgrup berorde satu, dua, tiga, atau enam, tetapi tidak empat atau lima.",
        "hl": [
          "Teorema Lagrange"
        ],
        "pause": 0.8,
        "tts": "Teorema Lagranj mengatakan: orde subgrup selalu membagi habis orde grup. C tiga v berorde enam bisa punya subgrup berorde satu, dua, tiga, atau enam, tetapi tidak empat atau lima."
      },
      {
        "text": "Inilah yang terjadi saat simetri turun: mengganti satu hidrogen metana dengan klor menurunkan T d menjadi C tiga v, sebuah subgrup. Substitusi hanya bisa menghapus operasi, tidak menambah.",
        "hl": [
          "simetri turun"
        ],
        "pause": 0.7
      },
      {
        "text": "Kelas lebih halus. Dua operasi A dan B sekelas bila ada operasi X dalam grup sehingga B sama dengan X invers kali A kali X.",
        "hl": [
          "Dua operasi A dan B sekelas"
        ],
        "pause": 0.7
      },
      {
        "text": "Artinya intuitif: B adalah operasi A yang sama, hanya dilihat dari sudut pandang yang sudah diputar atau dicerminkan oleh X.",
        "hl": [
          "dilihat dari sudut pandang"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada C tiga v, ketiga bidang cermin sekelas, karena C tiga membawa bidang yang satu ke bidang yang lain. C tiga dan C tiga kuadrat juga sekelas. Jadi enam operasi terbagi menjadi tiga kelas: E, dua C tiga, dan tiga sigma v.",
        "hl": [
          "tiga kelas"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "rep",
    "chapter": "21",
    "title": "Representasi matriks",
    "mood": "quantum",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang langkah besar: membuat grup bertindak pada sesuatu yang bisa kita hitung.",
        "hl": [
          "bertindak"
        ],
        "pause": 0.7
      },
      {
        "text": "Pilih sebuah basis, misalnya tiga koordinat x, y, z. Setiap operasi grup mengubah basis itu, dan perubahannya bisa ditulis sebagai matriks.",
        "hl": [
          "sebuah basis"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk C dua v: E adalah matriks identitas. C dua membalik tanda x dan y. Sigma v pada bidang x z membalik y. Sigma v aksen membalik x.",
        "hl": [
          "C dua membalik tanda x dan y"
        ],
        "pause": 0.7
      },
      {
        "text": "Yang menakjubkan: matriks-matriks ini dikalikan persis mengikuti tabel perkalian grup. Matriks C dua dikali matriks sigma v menghasilkan matriks sigma v aksen.",
        "hl": [
          "mengikuti tabel perkalian"
        ],
        "pause": 0.7
      },
      {
        "text": "Himpunan matriks yang mengikuti tabel perkalian seperti ini disebut representasi grup. Basis yang berbeda menghasilkan representasi yang berbeda.",
        "hl": [
          "representasi grup"
        ],
        "pause": 0.8
      },
      {
        "text": "Kita juga bisa memakai fungsi sebagai basis. Orbital p z oksigen air tidak berubah oleh keempat operasi: representasinya cukup angka satu, satu, satu, satu.",
        "hl": [
          "p z"
        ],
        "pause": 0.7
      },
      {
        "text": "Orbital p x berganti tanda oleh C dua dan oleh sigma v aksen: satu, minus satu, satu, minus satu. Orbital p y: satu, minus satu, minus satu, satu.",
        "hl": [
          "p x",
          "p y"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "reducible",
    "chapter": "22",
    "title": "Tereduksi dan tak tereduksi",
    "mood": "quantum",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Perhatikan matriks koordinat x y z pada C dua v tadi. Semuanya diagonal. Artinya x, y, dan z tidak pernah tercampur: masing-masing berubah sendiri.",
        "hl": [
          "tidak pernah tercampur"
        ],
        "pause": 0.7
      },
      {
        "text": "Representasi tiga dimensi itu sebenarnya tiga representasi satu dimensi yang ditumpuk. Representasi seperti ini disebut tereduksi.",
        "hl": [
          "tereduksi"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada amonia, ceritanya berbeda. Pakai tiga orbital satu s hidrogen sebagai basis. Operasi C tiga memindahkan hidrogen satu ke dua, dua ke tiga, tiga ke satu.",
        "hl": [
          "tiga orbital satu s hidrogen"
        ],
        "pause": 0.7
      },
      {
        "text": "Matriksnya penuh dengan nol dan satu yang berpindah-pindah. Tetapi dengan memilih kombinasi orbital yang tepat, matriks itu bisa dipecah menjadi blok satu kali satu dan blok dua kali dua.",
        "hl": [
          "blok satu kali satu dan blok dua kali dua"
        ],
        "pause": 0.8
      },
      {
        "text": "Blok satu kali satu berasal dari jumlah ketiga orbital. Blok dua kali dua tidak bisa dipecah lagi dengan pilihan basis apa pun: dua fungsi di dalamnya selalu tercampur oleh C tiga.",
        "hl": [
          "tidak bisa dipecah lagi"
        ],
        "pause": 0.7
      },
      {
        "text": "Representasi yang tidak bisa dipecah lagi disebut representasi tak tereduksi, disingkat irep. Irep adalah batu bata dasar: setiap representasi bisa dipecah menjadi irep.",
        "hl": [
          "representasi tak tereduksi"
        ],
        "pause": 0.8
      },
      {
        "text": "Dan dimensi irep inilah yang menentukan degenerasi. Fungsi dalam irep berdimensi dua harus punya energi yang sama, dipaksa oleh simetri.",
        "hl": [
          "menentukan degenerasi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "character",
    "chapter": "23",
    "title": "Karakter sebagai sidik jari",
    "mood": "wonder",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Matriks representasi bergantung pada pilihan basis, dan itu merepotkan. Untungnya ada satu angka yang tidak bergantung: teras matriks, jumlah unsur diagonalnya.",
        "hl": [
          "teras matriks"
        ],
        "pause": 0.7
      },
      {
        "text": "Teras matriks representasi disebut karakter, dilambangkan chi. Bila basis diganti, matriksnya berubah, tetapi karakternya tetap.",
        "hl": [
          "karakter, dilambangkan chi"
        ],
        "pause": 0.7,
        "tts": "Teras matriks representasi disebut karakter, dilambangkan khi. Bila basis diganti, matriksnya berubah, tetapi karakternya tetap."
      },
      {
        "text": "Ada akibat yang lebih kuat lagi. Operasi yang sekelas selalu punya karakter yang sama, karena mereka hanyalah operasi yang sama dilihat dari sudut lain.",
        "hl": [
          "sekelas selalu punya karakter yang sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi untuk menggambarkan sebuah representasi, kita tidak perlu menyimpan semua matriksnya. Cukup satu angka per kelas.",
        "hl": [
          "satu angka per kelas"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk orbital satu s hidrogen amonia: E tidak memindahkan apa pun, karakternya tiga. C tiga memindahkan semua, karakternya nol. Sigma v membiarkan satu hidrogen, karakternya satu.",
        "hl": [
          "tiga",
          "nol",
          "satu"
        ],
        "pause": 0.8
      },
      {
        "text": "Aturan praktisnya: hitung berapa fungsi basis yang tetap di tempatnya. Fungsi yang pindah tidak menyumbang apa-apa ke diagonal.",
        "hl": [
          "Aturan praktisnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Deretan angka tiga, nol, satu adalah sidik jari representasi itu. Tabel karakter adalah daftar sidik jari semua irep.",
        "hl": [
          "sidik jari"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "table",
    "chapter": "24",
    "title": "Membaca tabel karakter",
    "mood": "build",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Inilah tabel karakter C dua v. Mari baca bagian demi bagian.",
        "hl": [
          "tabel karakter C dua v"
        ],
        "pause": 0.7
      },
      {
        "text": "Baris paling atas berisi kelas operasi: E, C dua, sigma v x z, sigma v aksen y z. Pojok kiri atas berisi nama grup.",
        "hl": [
          "kelas operasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Setiap baris di bawahnya adalah satu irep: A satu, A dua, B satu, B dua. Angkanya adalah karakter irep itu untuk setiap operasi.",
        "hl": [
          "satu irep"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu berarti simetris terhadap operasi itu: tidak berubah. Minus satu berarti antisimetris: berganti tanda.",
        "hl": [
          "simetris",
          "antisimetris"
        ],
        "pause": 0.7
      },
      {
        "text": "Kolom kanan berisi fungsi yang bertransformasi menurut irep itu. Z ada di A satu, x di B satu, y di B dua. R z, putaran terhadap sumbu z, ada di A dua.",
        "hl": [
          "Kolom kanan"
        ],
        "pause": 0.7
      },
      {
        "text": "Kolom paling kanan berisi fungsi kuadrat seperti x kuadrat, x y, dan y z. Kolom ini kelak menentukan aktivitas Raman, dan juga simetri orbital d.",
        "hl": [
          "fungsi kuadrat"
        ],
        "pause": 0.7
      },
      {
        "text": "Sekarang cocokkan dengan hasil kita tadi: p z punya karakter satu, satu, satu, satu, yaitu A satu. P x, satu, minus satu, satu, minus satu: B satu. P y: B dua. Tabel ini sudah kita bangun sendiri.",
        "hl": [
          "sudah kita bangun sendiri"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "mulliken",
    "chapter": "25",
    "title": "Lambang Mulliken",
    "mood": "build",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Nama-nama irep itu bukan sembarang huruf. Lambang Mulliken punya aturan yang bisa dibaca.",
        "hl": [
          "Lambang Mulliken"
        ],
        "pause": 0.7,
        "tts": "Nama-nama irep itu bukan sembarang huruf. Lambang Maliken punya aturan yang bisa dibaca."
      },
      {
        "text": "Huruf besar menunjukkan dimensi. A dan B berdimensi satu, E berdimensi dua, T berdimensi tiga. Grup ikosahedral bahkan punya G dan H, berdimensi empat dan lima.",
        "hl": [
          "Huruf besar menunjukkan dimensi"
        ],
        "pause": 0.7
      },
      {
        "text": "Jangan tertukar: E sebagai nama irep berdimensi dua berbeda dengan E sebagai operasi identitas. Konteks yang membedakannya.",
        "hl": [
          "Jangan tertukar"
        ],
        "pause": 0.7
      },
      {
        "text": "A atau B ditentukan oleh sumbu utama. A simetris terhadap putaran C n, karakternya plus satu. B antisimetris, karakternya minus satu.",
        "hl": [
          "A atau B"
        ],
        "pause": 0.7
      },
      {
        "text": "Angka indeks satu atau dua menunjukkan perilaku terhadap C dua yang tegak lurus, atau terhadap sigma v bila tidak ada C dua itu. Satu simetris, dua antisimetris.",
        "hl": [
          "Angka indeks"
        ],
        "pause": 0.7
      },
      {
        "text": "Indeks g dan u, genap dan ganjil, muncul hanya pada grup yang punya pusat inversi, dan menunjukkan perilaku terhadap i.",
        "hl": [
          "Indeks g dan u"
        ],
        "pause": 0.7,
        "tts": "Indeks ge dan u, genap dan ganjil, muncul hanya pada grup yang punya pusat inversi, dan menunjukkan perilaku terhadap i."
      },
      {
        "text": "Tanda aksen tunggal dan ganda menunjukkan perilaku terhadap sigma h. Huruf kecil, seperti a satu atau t dua g, dipakai untuk orbital. Huruf besar untuk keadaan dan getaran.",
        "hl": [
          "Huruf kecil"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "c3vtable",
    "chapter": "26",
    "title": "Tabel C tiga v dan irep E",
    "mood": "quantum",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari lihat tabel yang lebih kaya: C tiga v. Kolomnya tiga kelas: E, dua C tiga, dan tiga sigma v. Angka di depan menunjukkan banyaknya operasi dalam kelas.",
        "hl": [
          "tiga kelas"
        ],
        "pause": 0.7
      },
      {
        "text": "A satu: satu, satu, satu, simetris terhadap semuanya. Fungsi z ada di sini. A dua: satu, satu, minus satu, antisimetris terhadap cermin. R z ada di sini.",
        "hl": [
          "A satu",
          "A dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Baris ketiga, E: dua, minus satu, nol. Ini irep berdimensi dua. Pasangan x dan y bertransformasi bersama di sini.",
        "hl": [
          "dua, minus satu, nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Kenapa karakter C tiga untuk E sama dengan minus satu? Putar vektor x y sebesar seratus dua puluh derajat. Teras matriks putarannya dua kali cos seratus dua puluh, yaitu minus satu.",
        "hl": [
          "minus satu"
        ],
        "pause": 0.8
      },
      {
        "text": "Kenapa karakter sigma v nol? Cerminkan pasangan x y pada bidang x z: x tetap, y berganti tanda. Satu ditambah minus satu, nol.",
        "hl": [
          "nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Inilah degenerasi yang kita janjikan tadi. Orbital p x dan p y nitrogen pada amonia terkunci dalam irep E, sehingga energinya pasti sama. Simetri yang memaksanya, bukan kebetulan.",
        "hl": [
          "energinya pasti sama"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "rules",
    "chapter": "27",
    "title": "Sifat-sifat irep",
    "mood": "quantum",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Tabel karakter tidak bisa diisi sembarangan. Ada aturan ketat, dan aturan-aturan ini sangat berguna untuk memeriksa pekerjaan kita.",
        "hl": [
          "aturan ketat"
        ],
        "pause": 0.7
      },
      {
        "text": "Aturan satu: banyaknya irep sama dengan banyaknya kelas. C dua v punya empat kelas, empat irep. C tiga v punya tiga kelas, tiga irep. Tabel karakter selalu persegi.",
        "hl": [
          "banyaknya irep sama dengan banyaknya kelas"
        ],
        "pause": 0.7
      },
      {
        "text": "Aturan dua: jumlah kuadrat dimensi irep sama dengan orde grup. C tiga v: satu kuadrat plus satu kuadrat plus dua kuadrat, sama dengan enam. Cocok.",
        "hl": [
          "jumlah kuadrat dimensi"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari aturan ini saja kita tahu: molekul tetrahedral bisa punya degenerasi dua atau tiga, tetapi tidak pernah empat. Degenerasi empat dan lima hanya dimungkinkan grup ikosahedral.",
        "hl": [
          "tidak pernah empat"
        ],
        "pause": 0.7
      },
      {
        "text": "Aturan tiga: baris-baris tabel saling ortogonal. Kalikan karakter dua irep berbeda untuk setiap operasi, jumlahkan, dan hasilnya selalu nol.",
        "hl": [
          "saling ortogonal"
        ],
        "pause": 0.7
      },
      {
        "text": "Coba A satu dan A dua di C tiga v: satu kali satu, ditambah dua kali satu kali satu, ditambah tiga kali satu kali minus satu. Satu plus dua minus tiga, nol.",
        "hl": [
          "nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan bila sebuah irep dikalikan dengan dirinya sendiri, hasilnya sama dengan orde grup. Sifat ortogonal inilah yang akan kita ubah menjadi alat hitung.",
        "hl": [
          "alat hitung"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "reduce",
    "chapter": "28",
    "title": "Rumus reduksi",
    "mood": "build",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Inilah alat hitung paling penting dalam teori grup: rumus reduksi.",
        "hl": [
          "rumus reduksi"
        ],
        "pause": 0.7
      },
      {
        "text": "Pertanyaannya: diberikan sebuah representasi tereduksi, berapa kali setiap irep terkandung di dalamnya?",
        "hl": [
          "berapa kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Caranya mirip mencari komponen sebuah vektor: proyeksikan ke setiap irep. Karena irep saling ortogonal, proyeksi itu langsung memberi jawabannya.",
        "hl": [
          "proyeksikan"
        ],
        "pause": 0.7
      },
      {
        "text": "Rumusnya: banyaknya irep i sama dengan satu per orde grup, dikali jumlah, untuk setiap kelas, dari banyaknya operasi dalam kelas, dikali karakter representasi, dikali karakter irep.",
        "hl": [
          "satu per orde grup"
        ],
        "pause": 0.8
      },
      {
        "text": "Mari pakai pada orbital satu s hidrogen amonia, yang karakternya tiga, nol, satu.",
        "hl": [
          "tiga, nol, satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk A satu: satu per enam, dikali tiga kali satu, ditambah dua kali nol, ditambah tiga kali satu kali satu. Enam per enam, satu.",
        "hl": [
          "Untuk A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk A dua: satu per enam, dikali tiga, ditambah nol, dikurangi tiga. Nol. Untuk E: satu per enam, dikali dua kali tiga, ditambah nol, ditambah nol. Satu.",
        "hl": [
          "Untuk A dua",
          "Untuk E"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasilnya, gamma sama dengan A satu plus E. Periksa dimensinya: satu ditambah dua, sama dengan tiga orbital. Cocok, dan inilah blok satu kali satu dan dua kali dua yang kita lihat tadi.",
        "hl": [
          "A satu plus E"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "reduce2",
    "chapter": "29",
    "title": "Latihan reduksi: air",
    "mood": "resolve",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekali lagi, kali ini untuk air, supaya polanya melekat. Basisnya dua orbital satu s hidrogen.",
        "hl": [
          "supaya polanya melekat"
        ],
        "pause": 0.7
      },
      {
        "text": "Hitung yang tetap di tempat. E: keduanya tetap, dua. C dua: keduanya bertukar, nol. Sigma v x z: bertukar, nol. Sigma v aksen y z, bidang molekul: keduanya tetap, dua.",
        "hl": [
          "dua",
          "nol"
        ],
        "pause": 0.8
      },
      {
        "text": "Gamma sama dengan dua, nol, nol, dua. Orde grup empat, setiap kelas berisi satu operasi.",
        "hl": [
          "dua, nol, nol, dua"
        ],
        "pause": 0.7
      },
      {
        "text": "A satu: seperempat kali dua ditambah dua, satu. A dua: seperempat kali dua dikurangi dua, nol. B satu: juga nol. B dua: seperempat kali dua ditambah dua, satu.",
        "hl": [
          "A satu",
          "B dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi kedua orbital hidrogen air terbagi menjadi A satu dan B dua. Kombinasi mana persisnya, akan kita temukan di bagian lima.",
        "hl": [
          "A satu dan B dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu kebiasaan baik: selalu cek jumlah dimensinya. Bila tidak sama dengan banyaknya fungsi basis, pasti ada salah hitung.",
        "hl": [
          "cek jumlah dimensinya"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "product",
    "chapter": "30",
    "title": "Hasil kali langsung",
    "mood": "quantum",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Alat berikutnya: hasil kali langsung. Kita sering perlu tahu simetri hasil kali dua fungsi, misalnya dua orbital, atau orbital dikali operator.",
        "hl": [
          "hasil kali langsung"
        ],
        "pause": 0.7
      },
      {
        "text": "Aturannya sederhana: karakter hasil kali sama dengan hasil kali karakternya, operasi demi operasi.",
        "hl": [
          "hasil kali karakternya"
        ],
        "pause": 0.7
      },
      {
        "text": "Di C dua v, A dua dikali B satu: satu kali satu, satu kali minus satu, minus satu kali satu, minus satu kali minus satu. Hasilnya satu, minus satu, minus satu, satu. Itulah B dua.",
        "hl": [
          "Itulah B dua"
        ],
        "pause": 0.8
      },
      {
        "text": "Di grup abelian, hasil kali dua irep berdimensi satu selalu irep lagi. Dan setiap irep dikali dirinya sendiri menghasilkan A satu.",
        "hl": [
          "menghasilkan A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk irep berdimensi dua, hasilnya biasanya tereduksi. Di C tiga v, E dikali E punya karakter empat, satu, nol. Dengan rumus reduksi, itu A satu plus A dua plus E.",
        "hl": [
          "A satu plus A dua plus E"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "vanish",
    "chapter": "31",
    "title": "Teorema integral lenyap",
    "mood": "wonder",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita sampai pada hasil paling kuat dari seluruh teori ini: teorema integral lenyap.",
        "hl": [
          "teorema integral lenyap"
        ],
        "pause": 0.7
      },
      {
        "text": "Integral sebuah fungsi di seluruh ruang adalah angka. Angka tidak boleh berubah oleh operasi simetri. Jadi integral hanya bisa tidak nol bila fungsinya simetris total, yaitu termasuk A satu.",
        "hl": [
          "simetris total"
        ],
        "pause": 0.8
      },
      {
        "text": "Bayangkan fungsi yang berganti tanda oleh sebuah cermin. Setiap bagian positif di satu sisi punya pasangan negatif di sisi lain. Jumlahnya pasti nol.",
        "hl": [
          "pasti nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk integral hasil kali dua fungsi, misalnya tumpang tindih dua orbital: integral itu bisa tidak nol hanya bila hasil kali langsungnya memuat A satu.",
        "hl": [
          "memuat A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan hasil kali langsung memuat A satu hanya bila kedua fungsi termasuk irep yang sama. Orbital yang simetrinya berbeda tidak bertumpang tindih sama sekali.",
        "hl": [
          "irep yang sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk tiga fungsi, misalnya keadaan awal, operator dipol, dan keadaan akhir, berlaku hal yang sama: hasil kali ketiganya harus memuat A satu.",
        "hl": [
          "harus memuat A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu teorema ini akan menjawab tiga pertanyaan besar berikutnya: orbital mana yang bergabung, getaran mana yang terlihat, dan transisi mana yang diizinkan.",
        "hl": [
          "tiga pertanyaan besar"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "salc",
    "chapter": "32",
    "title": "Kombinasi teradaptasi simetri",
    "mood": "build",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Rumus reduksi memberi tahu bahwa dua orbital hidrogen air terdiri atas A satu dan B dua. Tetapi kombinasi mana persisnya?",
        "hl": [
          "kombinasi mana persisnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Kombinasi orbital yang bertransformasi persis seperti satu irep disebut kombinasi linear teradaptasi simetri, disingkat SALC.",
        "hl": [
          "SALC"
        ],
        "pause": 0.7,
        "tts": "Kombinasi orbital yang bertransformasi persis seperti satu irep disebut kombinasi linear teradaptasi simetri, disingkat salk."
      },
      {
        "text": "Untuk menemukannya, kita pakai operator proyeksi. Ambil satu fungsi, kenakan setiap operasi grup padanya, kalikan hasilnya dengan karakter irep, lalu jumlahkan.",
        "hl": [
          "operator proyeksi"
        ],
        "pause": 0.8
      },
      {
        "text": "Mari coba pada orbital hidrogen satu, phi satu. E membiarkannya: phi satu. C dua menukarnya: phi dua. Sigma v x z: phi dua. Sigma v aksen: phi satu.",
        "hl": [
          "phi satu",
          "phi dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk A satu, karakternya semua satu. Jumlahnya dua phi satu ditambah dua phi dua. Setelah dinormalisasi: phi satu ditambah phi dua.",
        "hl": [
          "phi satu ditambah phi dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk B dua, karakternya satu, minus satu, minus satu, satu. Jumlahnya dua phi satu dikurangi dua phi dua: phi satu dikurangi phi dua.",
        "hl": [
          "phi satu dikurangi phi dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasilnya masuk akal. Kombinasi jumlah tidak berubah oleh operasi apa pun. Kombinasi selisih berganti tanda saat kedua hidrogen ditukar. Dan untuk A dua serta B satu, proyeksinya nol, sesuai rumus reduksi.",
        "hl": [
          "Kombinasi jumlah",
          "Kombinasi selisih"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "salcnh3",
    "chapter": "33",
    "title": "SALC amonia",
    "mood": "quantum",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Pada amonia, operator proyeksi memberi hasil yang lebih kaya.",
        "hl": [
          "lebih kaya"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk A satu: phi satu ditambah phi dua ditambah phi tiga. Ketiga orbital sefase, seperti cincin yang berdenyut bersama.",
        "hl": [
          "A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk E: dua phi satu dikurangi phi dua dikurangi phi tiga. Satu orbital besar sefase, dua yang lain berlawanan fase dengan bobot setengah.",
        "hl": [
          "dua phi satu dikurangi phi dua dikurangi phi tiga"
        ],
        "pause": 0.7
      },
      {
        "text": "Tetapi E berdimensi dua, jadi kita butuh satu fungsi lagi. Proyeksikan phi dua, dan kurangkan kombinasi tadi: hasilnya phi dua dikurangi phi tiga, dengan simpul melewati hidrogen satu.",
        "hl": [
          "phi dua dikurangi phi tiga"
        ],
        "pause": 0.8
      },
      {
        "text": "Kedua fungsi E itu tampak berbeda, tetapi keduanya punya energi yang sama. Bentuknya mirip orbital p x dan p y yang diletakkan di atas segitiga hidrogen.",
        "hl": [
          "energi yang sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan memang, keduanya akan bergabung tepat dengan p x dan p y nitrogen, yang juga termasuk E. Simetri sudah menjodohkan mereka.",
        "hl": [
          "menjodohkan"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "mo",
    "chapter": "34",
    "title": "Hanya yang sesimetri bercampur",
    "mood": "quantum",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita susun orbital molekul. Orbital molekul adalah kombinasi linear orbital atom, dan koefisiennya diperoleh dari persamaan sekuler.",
        "hl": [
          "persamaan sekuler"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila basisnya adalah orbital atom pusat dan SALC ligan, masing-masing berlabel irep, teorema integral lenyap menjamin unsur matriks antara irep berbeda sama dengan nol.",
        "hl": [
          "sama dengan nol"
        ],
        "pause": 0.7,
        "tts": "Bila basisnya adalah orbital atom pusat dan salk ligan, masing-masing berlabel irep, teorema integral lenyap menjamin unsur matriks antara irep berbeda sama dengan nol."
      },
      {
        "text": "Akibatnya, matriks besar terpecah menjadi blok-blok kecil, satu blok untuk setiap irep. Setiap blok diselesaikan sendiri.",
        "hl": [
          "blok-blok kecil"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk air, basisnya enam fungsi: dua s, dua p x, dua p y, dua p z oksigen, ditambah dua SALC hidrogen. Dari dua puluh satu unsur matriks, sebelas dinyatakan nol oleh simetri tanpa dihitung.",
        "hl": [
          "sebelas dinyatakan nol"
        ],
        "pause": 0.8,
        "tts": "Untuk air, basisnya enam fungsi: dua s, dua p x, dua p y, dua p z oksigen, ditambah dua salk hidrogen. Dari dua puluh satu unsur matriks, sebelas dinyatakan nol oleh simetri tanpa dihitung."
      },
      {
        "text": "Diagonalisasi enam kali enam diganti tiga kali tiga, dua kali dua, dan satu kali satu. Untuk molekul besar bersimetri tinggi, penghematannya luar biasa.",
        "hl": [
          "penghematannya luar biasa"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "water",
    "chapter": "35",
    "title": "Orbital molekul air",
    "mood": "resolve",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari bangun diagram orbital molekul air. Di kiri, orbital valensi oksigen dengan labelnya: dua s dan dua p z termasuk a satu, dua p x b satu, dua p y b dua.",
        "hl": [
          "a satu",
          "b satu",
          "b dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Di kanan, SALC hidrogen: a satu dan b dua.",
        "hl": [
          "a satu dan b dua"
        ],
        "pause": 0.7,
        "tts": "Di kanan, salk hidrogen: a satu dan b dua."
      },
      {
        "text": "Blok a satu berisi tiga fungsi, menghasilkan tiga orbital molekul. Blok b dua berisi dua fungsi: satu ikatan, satu antiikatan.",
        "hl": [
          "Blok a satu",
          "Blok b dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Blok b satu hanya berisi satu fungsi: dua p x oksigen, yang tegak lurus bidang molekul. Tidak ada pasangannya, jadi ia tetap tak mengikat.",
        "hl": [
          "tetap tak mengikat"
        ],
        "pause": 0.7
      },
      {
        "text": "Delapan elektron valensi mengisi dua a satu, satu b dua, tiga a satu, dan satu b satu. Simetri meramalkan empat tingkat terisi yang berbeda.",
        "hl": [
          "empat tingkat terisi"
        ],
        "pause": 0.7
      },
      {
        "text": "Spektrum fotoelektron air memperlihatkan tepat empat pita valensi: dua belas koma enam, empat belas koma tujuh, delapan belas koma lima, dan tiga puluh dua koma dua elektronvolt.",
        "hl": [
          "tepat empat pita valensi"
        ],
        "pause": 0.8
      },
      {
        "text": "Perhatikan dua pasangan elektron bebas air. Gambar telinga kelinci di kimia dasar membuatnya setara. Diagram simetri justru memberi dua orbital berbeda, satu b satu dan tiga a satu, terpisah dua koma satu elektronvolt.",
        "hl": [
          "dua orbital berbeda"
        ],
        "pause": 0.8
      },
      {
        "text": "Keduanya sebenarnya tidak bertentangan: campuran dua orbital itu menghasilkan telinga kelinci. Tetapi untuk spektroskopi, orbital berlabel simetrilah yang cocok dengan pengukuran.",
        "hl": [
          "orbital berlabel simetri"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "nh3ch4",
    "chapter": "36",
    "title": "Amonia dan metana",
    "mood": "resolve",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Cara yang sama untuk amonia. Orbital valensi nitrogen: dua s dan dua p z termasuk a satu, pasangan dua p x dan dua p y termasuk e. SALC hidrogen: a satu ditambah e.",
        "hl": [
          "a satu ditambah e"
        ],
        "pause": 0.7,
        "tts": "Cara yang sama untuk amonia. Orbital valensi nitrogen: dua s dan dua p z termasuk a satu, pasangan dua p x dan dua p y termasuk e. Salk hidrogen: a satu ditambah e."
      },
      {
        "text": "Konfigurasinya dua a satu kuadrat, satu e pangkat empat, tiga a satu kuadrat. Orbital tiga a satu, yang terutama berasal dari dua p z nitrogen, adalah pasangan elektron bebas amonia.",
        "hl": [
          "pasangan elektron bebas"
        ],
        "pause": 0.7
      },
      {
        "text": "Ramalannya: tiga pita fotoelektron, yang tengah berdegenerasi dua. Teramati sekitar sepuluh koma sembilan, enam belas, dan dua puluh tujuh elektronvolt.",
        "hl": [
          "tiga pita fotoelektron"
        ],
        "pause": 0.8
      },
      {
        "text": "Metana lebih mengejutkan. Di T d, dua s karbon termasuk a satu, dan ketiga orbital dua p karbon termasuk t dua. SALC empat hidrogen ternyata juga a satu ditambah t dua.",
        "hl": [
          "a satu ditambah t dua"
        ],
        "pause": 0.7,
        "tts": "Metana lebih mengejutkan. Di T d, dua s karbon termasuk a satu, dan ketiga orbital dua p karbon termasuk t dua. Salk empat hidrogen ternyata juga a satu ditambah t dua."
      },
      {
        "text": "Jadi delapan elektron valensi metana mengisi dua tingkat energi, bukan satu: satu tingkat a satu dan satu tingkat t dua berdegenerasi tiga.",
        "hl": [
          "dua tingkat energi, bukan satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Padahal kita sering membayangkan empat ikatan C H yang identik, yang mestinya memberi satu pita. Spektrum fotoelektron metana menjawab: dua pita, sekitar empat belas dan dua puluh tiga elektronvolt, dengan perbandingan intensitas kira-kira tiga banding satu.",
        "hl": [
          "dua pita"
        ],
        "pause": 0.8
      },
      {
        "text": "Inilah bukti eksperimen paling langsung bahwa orbital molekul dengan label simetrinya bukan sekadar alat hitung.",
        "hl": [
          "bukan sekadar alat hitung"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "modes",
    "chapter": "37",
    "title": "Dari tiga N koordinat ke mode normal",
    "mood": "build",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita kembali ke teka-teki pembuka: getaran. Molekul dengan N atom punya tiga N koordinat, tiga untuk setiap atom.",
        "hl": [
          "tiga N koordinat"
        ],
        "pause": 0.7
      },
      {
        "text": "Tiga di antaranya adalah translasi seluruh molekul. Tiga lagi adalah rotasi, atau dua untuk molekul linear. Sisanya, tiga N dikurangi enam, adalah getaran.",
        "hl": [
          "tiga N dikurangi enam"
        ],
        "pause": 0.7
      },
      {
        "text": "Air punya tiga atom, sembilan koordinat, dan tiga mode getaran: regangan simetris, tekukan, dan regangan asimetris.",
        "hl": [
          "tiga mode getaran"
        ],
        "pause": 0.7
      },
      {
        "text": "Setiap mode normal adalah gerakan di mana semua atom bergetar dengan frekuensi yang sama dan fase yang terkunci. Dan setiap mode termasuk satu irep grup titik.",
        "hl": [
          "setiap mode termasuk satu irep"
        ],
        "pause": 0.8
      },
      {
        "text": "Regangan simetris dan tekukan tidak berubah oleh operasi apa pun di C dua v: keduanya a satu. Regangan asimetris berganti tanda saat kedua hidrogen ditukar: b dua.",
        "hl": [
          "a satu",
          "b dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk molekul kecil, kita bisa menebak seperti ini. Untuk molekul besar, kita butuh cara sistematis. Dan cara itu adalah rumus reduksi pada basis tiga N koordinat.",
        "hl": [
          "cara sistematis"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "gamma3n",
    "chapter": "38",
    "title": "Karakter gamma tiga N",
    "mood": "quantum",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Pasang tiga panah x, y, z pada setiap atom. Itulah basis tiga N kita. Sekarang hitung karakternya untuk setiap operasi.",
        "hl": [
          "tiga panah x, y, z"
        ],
        "pause": 0.7
      },
      {
        "text": "Kuncinya: atom yang berpindah tempat tidak menyumbang apa-apa ke teras. Hanya atom yang tetap di tempat yang menyumbang.",
        "hl": [
          "Hanya atom yang tetap"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan setiap atom yang tetap menyumbang teras matriks tiga kali tiga dari operasi itu. Masih ingat? Satu plus dua cos theta untuk putaran.",
        "hl": [
          "Satu plus dua cos theta"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi sumbangan per atom: E tiga, C dua minus satu, C tiga nol, sigma satu, i minus tiga, S empat minus satu. Rumusnya: karakter sama dengan banyaknya atom tetap dikali sumbangan per atom.",
        "hl": [
          "sumbangan per atom"
        ],
        "pause": 0.8
      },
      {
        "text": "Untuk air: E membiarkan tiga atom, karakternya tiga kali tiga, sembilan. C dua membiarkan oksigen saja, satu kali minus satu, minus satu.",
        "hl": [
          "sembilan",
          "minus satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Sigma v x z juga hanya oksigen: satu. Sigma v aksen y z, bidang molekul, membiarkan ketiga atom: tiga. Gamma tiga N sama dengan sembilan, minus satu, satu, tiga.",
        "hl": [
          "sembilan, minus satu, satu, tiga"
        ],
        "pause": 0.7
      },
      {
        "text": "Reduksi memberi tiga A satu, satu A dua, dua B satu, dan tiga B dua. Jumlah dimensinya sembilan, cocok.",
        "hl": [
          "tiga A satu, satu A dua, dua B satu, dan tiga B dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Kurangkan translasi, yang mengikuti x, y, z: A satu, B satu, B dua. Kurangkan rotasi, yang mengikuti R x, R y, R z: B dua, B satu, A dua. Sisanya, gamma getaran sama dengan dua A satu ditambah B dua. Persis tebakan kita.",
        "hl": [
          "dua A satu ditambah B dua"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "irraman",
    "chapter": "39",
    "title": "Aturan seleksi IR dan Raman",
    "mood": "quantum",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mode mana yang terlihat di spektrum? Teorema integral lenyap menjawabnya.",
        "hl": [
          "Mode mana yang terlihat"
        ],
        "pause": 0.7
      },
      {
        "text": "Sebuah mode aktif inframerah bila getarannya mengubah momen dipol. Secara simetri: hasil kali keadaan dasar, operator dipol, dan keadaan tereksitasi harus memuat A satu.",
        "hl": [
          "aktif inframerah"
        ],
        "pause": 0.7
      },
      {
        "text": "Keadaan dasar getaran simetris total, dan operator dipol bertransformasi seperti x, y, atau z. Jadi aturannya ringkas: mode aktif IR bila irepnya sama dengan irep x, y, atau z.",
        "hl": [
          "irep x, y, atau z"
        ],
        "pause": 0.8
      },
      {
        "text": "Hamburan Raman bergantung pada perubahan polarisabilitas, yang bertransformasi seperti fungsi kuadrat. Mode aktif Raman bila irepnya sama dengan irep x kuadrat, x y, dan sejenisnya.",
        "hl": [
          "fungsi kuadrat"
        ],
        "pause": 0.7
      },
      {
        "text": "Itulah gunanya dua kolom terakhir tabel karakter. Cukup lihat kolomnya, dan kita tahu mode mana yang terlihat.",
        "hl": [
          "dua kolom terakhir"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk air, a satu berisi z dan x kuadrat, b dua berisi y dan y z. Ketiga mode aktif IR sekaligus aktif Raman: tiga pita di masing-masing spektrum.",
        "hl": [
          "aktif IR sekaligus aktif Raman"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "exclusion",
    "chapter": "40",
    "title": "Aturan saling meniadakan",
    "mood": "tension",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Karbon dioksida memberi pelajaran yang berbeda. Molekulnya linear dengan pusat inversi: D tak hingga h.",
        "hl": [
          "D tak hingga h"
        ],
        "pause": 0.7
      },
      {
        "text": "Empat mode getarannya: regangan simetris, dua tekukan yang berdegenerasi, dan regangan asimetris.",
        "hl": [
          "Empat mode getarannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Regangan simetris tidak mengubah dipol, karena molekul tetap simetris. Tidak aktif IR. Tetapi ia mengubah polarisabilitas: aktif Raman.",
        "hl": [
          "aktif Raman"
        ],
        "pause": 0.7
      },
      {
        "text": "Tekukan dan regangan asimetris sebaliknya: keduanya mengubah dipol, aktif IR, di enam ratus enam puluh tujuh dan dua ribu tiga ratus empat puluh sembilan per sentimeter. Tetapi tidak aktif Raman.",
        "hl": [
          "aktif IR"
        ],
        "pause": 0.8
      },
      {
        "text": "Ini bukan kebetulan. Pada molekul berpusat inversi, x, y, z semuanya ganjil terhadap inversi, sedangkan fungsi kuadrat semuanya genap.",
        "hl": [
          "ganjil",
          "genap"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi tidak ada mode yang bisa aktif IR sekaligus aktif Raman. Inilah aturan saling meniadakan: pada molekul sentrosimetris, mode aktif IR tidak aktif Raman, dan sebaliknya.",
        "hl": [
          "aturan saling meniadakan"
        ],
        "pause": 0.8
      },
      {
        "text": "Aturan ini berguna sebagai uji bentuk: bila sebuah molekul punya pita yang muncul di IR dan Raman sekaligus, molekul itu pasti tidak punya pusat inversi.",
        "hl": [
          "uji bentuk"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "c60",
    "chapter": "41",
    "title": "Jawaban teka-teki C enam puluh",
    "mood": "resolve",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Kita siap menjawab teka-teki pembuka. Mulai dari metana sebagai pemanasan.",
        "hl": [
          "pemanasan"
        ],
        "pause": 0.7
      },
      {
        "text": "Gamma tiga N metana direduksi menjadi A satu, E, T satu, dan tiga T dua. Setelah translasi dan rotasi dikurangi, getarannya A satu ditambah E ditambah dua T dua: sembilan mode.",
        "hl": [
          "A satu ditambah E ditambah dua T dua"
        ],
        "pause": 0.8
      },
      {
        "text": "Di T d, x, y, z termasuk T dua. Jadi hanya dua pita IR. Fungsi kuadrat termasuk A satu, E, dan T dua: empat pita Raman. Sembilan mode, dua pita IR.",
        "hl": [
          "dua pita IR"
        ],
        "pause": 0.7
      },
      {
        "text": "Sekarang C enam puluh, grup I h berorde seratus dua puluh. Setiap operasi selain E dan bidang cermin memindahkan semua atom, sehingga karakternya hampir semua nol. Perhitungannya ternyata ringkas.",
        "hl": [
          "hampir semua nol"
        ],
        "pause": 0.8
      },
      {
        "text": "Dari seratus tujuh puluh empat mode, empat termasuk T satu u, satu-satunya irep yang memuat x, y, z. Hanya empat itu yang aktif IR.",
        "hl": [
          "T satu u"
        ],
        "pause": 0.7,
        "tts": "Dari seratus tujuh puluh empat mode, empat termasuk T satu u, satu-satunya irep yang memuat eks, ye, zet. Hanya empat itu yang aktif IR."
      },
      {
        "text": "Empat pita yang teramati di lima ratus dua puluh tujuh, lima ratus tujuh puluh tujuh, seribu seratus delapan puluh tiga, dan seribu empat ratus dua puluh sembilan per sentimeter, cocok tepat dengan ramalan.",
        "hl": [
          "cocok tepat dengan ramalan"
        ],
        "pause": 0.8
      },
      {
        "text": "Spektrum Raman juga cocok: dua A g dan delapan H g, sepuluh pita. Kesesuaian ini menjadi salah satu bukti terkuat bahwa C enam puluh benar-benar berbentuk bola sepak, tanpa satu pun tetapan gaya.",
        "hl": [
          "sepuluh pita"
        ],
        "pause": 1.0,
        "tts": "Spektrum Raman juga cocok: dua A ge dan delapan H ge, sepuluh pita. Kesesuaian ini menjadi salah satu bukti terkuat bahwa C enam puluh benar-benar berbentuk bola sepak, tanpa satu pun tetapan gaya."
      }
    ]
  },
  {
    "id": "electronic",
    "chapter": "42",
    "title": "Aturan seleksi elektronik",
    "mood": "quantum",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Teorema yang sama berlaku untuk transisi elektronik, yang menentukan warna dan spektrum ultraviolet tampak.",
        "hl": [
          "transisi elektronik"
        ],
        "pause": 0.7
      },
      {
        "text": "Transisi dari keadaan awal ke keadaan akhir diizinkan bila hasil kali irep keadaan awal, irep x, y, atau z, dan irep keadaan akhir memuat A satu.",
        "hl": [
          "memuat A satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Lebih dari itu, simetri juga memberi tahu arah polarisasinya. Bila hanya z yang memenuhi syarat, transisi hanya menyerap cahaya yang terpolarisasi sepanjang z.",
        "hl": [
          "arah polarisasinya"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada molekul sentrosimetris, ada versi sederhana yang terkenal: aturan Laporte. Operator dipol bersifat u, jadi transisi hanya diizinkan antara keadaan g dan u. Transisi g ke g atau u ke u terlarang.",
        "hl": [
          "aturan Laporte"
        ],
        "pause": 0.8,
        "tts": "Pada molekul sentrosimetris, ada versi sederhana yang terkenal: aturan Laport. Operator dipol bersifat u, jadi transisi hanya diizinkan antara keadaan ge dan u. Transisi ge ke ge atau u ke u terlarang."
      },
      {
        "text": "Orbital d bersifat g. Pada kompleks oktahedral yang punya pusat inversi, transisi d ke d terlarang Laporte. Larutan heksaakuokobalt dua plus berwarna merah muda pucat, koefisien ekstingsinya hanya sekitar lima.",
        "hl": [
          "merah muda pucat"
        ],
        "pause": 0.8,
        "tts": "Orbital d bersifat ge. Pada kompleks oktahedral yang punya pusat inversi, transisi d ke d terlarang Laport. Larutan heksaakuokobalt dua plus berwarna merah muda pucat, koefisien ekstingsinya hanya sekitar lima."
      },
      {
        "text": "Tetraklorokobaltat, yang tetrahedral, tidak punya pusat inversi. Orbital d bisa bercampur dengan orbital p, transisinya sebagian diizinkan, dan larutannya biru pekat, sekitar seratus dua puluh kali lebih intens.",
        "hl": [
          "biru pekat"
        ],
        "pause": 0.8
      },
      {
        "text": "Lalu mengapa kompleks oktahedral tetap sedikit berwarna? Karena molekul bergetar. Getaran bersimetri u sesaat merusak pusat inversi, dan meminjamkan sedikit intensitas. Ini disebut kopling vibronik.",
        "hl": [
          "kopling vibronik"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "chiral",
    "chapter": "43",
    "title": "Syarat simetri kiralitas",
    "mood": "mystery",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Bagian terakhir kita: kiralitas. Molekul kiral adalah molekul yang tidak bisa ditumpuk tepat di atas bayangan cerminnya, seperti tangan kiri dan tangan kanan.",
        "hl": [
          "tidak bisa ditumpuk"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam bahasa simetri, syaratnya bisa dinyatakan dengan tepat: molekul kiral bila dan hanya bila ia tidak punya putaran tak wajar S n sama sekali.",
        "hl": [
          "tidak punya putaran tak wajar"
        ],
        "pause": 0.8
      },
      {
        "text": "Ingat, bidang cermin adalah S satu dan pusat inversi adalah S dua. Jadi molekul kiral tidak punya bidang cermin, tidak punya pusat inversi, dan tidak punya S n lain.",
        "hl": [
          "S satu",
          "S dua"
        ],
        "pause": 0.7
      },
      {
        "text": "Mengapa? Operasi tak wajar mengubah molekul menjadi bayangan cerminnya. Bila operasi tak wajar itu juga operasi simetri, bayangan cermin tidak bisa dibedakan dari aslinya.",
        "hl": [
          "bayangan cerminnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Akibatnya, hanya grup C n dan D n, termasuk C satu, yang kiral. Grup yang lain semuanya memuat operasi tak wajar.",
        "hl": [
          "C n dan D n"
        ],
        "pause": 0.7
      },
      {
        "text": "Kesalahan umum: menganggap kiralitas selalu butuh atom karbon asimetris. Metana yang terdistorsi tetap akiral karena sumbu S empatnya, dan alena tersubstitusi bisa kiral tanpa satu pun karbon asimetris.",
        "hl": [
          "Kesalahan umum"
        ],
        "pause": 0.8
      },
      {
        "text": "Kompleks trisetilenadiamina kobalt, grup D tiga, juga kiral: bentuknya seperti baling-baling yang berputar ke kiri atau ke kanan.",
        "hl": [
          "baling-baling"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "carvone",
    "chapter": "44",
    "title": "Dua bayangan cermin",
    "mood": "wonder",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Contoh yang paling akrab di hidung kita: karvon.",
        "hl": [
          "karvon"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua bentuk karvon tersusun dari atom yang sama dengan ikatan yang sama persis. Keduanya bayangan cermin satu sama lain.",
        "hl": [
          "bayangan cermin"
        ],
        "pause": 0.7
      },
      {
        "text": "Bentuk R berbau daun mint. Bentuk S berbau jintan. Sifat fisis keduanya, seperti titik didih, persis sama.",
        "hl": [
          "daun mint",
          "jintan"
        ],
        "pause": 0.7
      },
      {
        "text": "Hidung kita membedakannya karena reseptor penciuman tersusun dari protein, dan protein juga kiral. Interaksi dua benda kiral bergantung pada pasangan tangannya.",
        "hl": [
          "protein juga kiral"
        ],
        "pause": 0.7
      },
      {
        "text": "Satu-satunya sifat fisis yang membedakan kedua bentuk itu tanpa bantuan benda kiral lain adalah interaksinya dengan cahaya terpolarisasi.",
        "hl": [
          "cahaya terpolarisasi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "optical",
    "chapter": "45",
    "title": "Aktivitas optik",
    "mood": "quantum",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Cahaya terpolarisasi linear bisa dipandang sebagai jumlah dua gelombang terpolarisasi melingkar, putar kiri dan putar kanan, dengan amplitudo sama.",
        "hl": [
          "dua gelombang terpolarisasi melingkar"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul kiral berinteraksi berbeda dengan keduanya. Indeks biasnya berbeda, sehingga kedua komponen merambat dengan laju berbeda.",
        "hl": [
          "Indeks biasnya berbeda"
        ],
        "pause": 0.7
      },
      {
        "text": "Akibatnya, setelah melewati larutan, salah satu komponen tertinggal sedikit, dan bidang polarisasi resultannya berputar. Inilah rotasi optik.",
        "hl": [
          "rotasi optik"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul akiral tidak bisa melakukannya. Operasi tak wajar menukar putar kiri dengan putar kanan, jadi molekul yang memilikinya harus memperlakukan keduanya sama.",
        "hl": [
          "tidak bisa melakukannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua enantiomer memutar bidang polarisasi dengan sudut yang sama besar tetapi arah berlawanan. Campuran sama banyak, yang disebut rasemat, tidak memutar sama sekali.",
        "hl": [
          "rasemat"
        ],
        "pause": 0.7
      },
      {
        "text": "Besarnya putaran dinormalisasi menjadi rotasi jenis: sudut terukur dibagi panjang sel dan konsentrasi. Rotasi jenis adalah ciri khas setiap senyawa kiral.",
        "hl": [
          "rotasi jenis"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari situ kita bisa menghitung kelebihan enantiomer: rotasi jenis sampel dibagi rotasi jenis enantiomer murni, dikali seratus persen. Sampel yang memutar setengah dari nilai murni punya kelebihan enantiomer lima puluh persen.",
        "hl": [
          "kelebihan enantiomer"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "recap",
    "chapter": "46",
    "title": "Merangkai semuanya",
    "mood": "resolve",
    "lead": 1.0,
    "tail": 2.4,
    "lines": [
      {
        "text": "Mari tarik benang merah seluruh perjalanan ini.",
        "hl": [
          "benang merah"
        ],
        "pause": 0.7
      },
      {
        "text": "Kita mulai dari lima operasi simetri, dan belajar menuliskannya sebagai matriks dengan determinan dan teras.",
        "hl": [
          "lima operasi simetri"
        ],
        "pause": 0.7
      },
      {
        "text": "Himpunan operasi itu membentuk grup titik, yang bisa ditentukan dengan diagram alir, dan langsung meramal kepolaran.",
        "hl": [
          "grup titik"
        ],
        "pause": 0.7
      },
      {
        "text": "Grup bertindak pada orbital melalui representasi. Representasi dipecah menjadi irep dengan rumus reduksi, memakai tabel karakter.",
        "hl": [
          "rumus reduksi"
        ],
        "pause": 0.7
      },
      {
        "text": "Teorema integral lenyap mengubah label irep menjadi ramalan: orbital mana yang bergabung, mode mana yang aktif IR dan Raman, transisi mana yang diizinkan.",
        "hl": [
          "Teorema integral lenyap"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan ketiadaan operasi tak wajar menentukan kiralitas serta aktivitas optik.",
        "hl": [
          "kiralitas"
        ],
        "pause": 0.7
      },
      {
        "text": "Rantai penalarannya selalu sama: bentuk molekul, lalu grup titik, lalu tabel karakter, lalu label, lalu sifat yang bisa diukur. Semuanya sebelum persamaan Schrödinger diselesaikan.",
        "hl": [
          "Rantai penalarannya selalu sama"
        ],
        "pause": 0.8
      },
      {
        "text": "Di pertemuan berikutnya, label-label simetri ini akan menjadi bahasa sehari-hari kita untuk membaca spektroskopi molekul.",
        "hl": [
          "spektroskopi molekul"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "outro",
    "chapter": "",
    "title": "Penutup",
    "mood": "outro",
    "fixed": 15,
    "lines": []
  }
];
