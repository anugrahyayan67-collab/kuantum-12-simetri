# Naskah Voice-Over — *Bahasa Simetri* (Kimia Kuantum: Simetri Molekul & Grup Titik)

Durasi total **68:10** (4090.7 dtk) · 7248 kata · tempo baca ±5.3 suku kata/detik (±118 kata/menit saat berbicara).

Cara memakai: baca setiap baris tepat pada timecode-nya. Tanda **[jeda x dtk]** adalah ruang hening agar animasi sempat "bernapas". 
Kata **tebal** adalah kata kunci yang disorot di layar — beri sedikit penekanan. 
Bila ingin merekam per baris, beri nama file sesuai kode baris (mis. `hook-00.mp3`) lalu jalankan `npm run voiceover -- --measure` agar timeline menyesuaikan durasi rekaman.

## 00:00 — Empat pita

*(buka dengan hening 1.6 dtk)*

`00:01.6` `hook-00` Tahun sembilan belas sembilan puluh, dua fisikawan menguapkan batang grafit dengan busur listrik, dan mendapatkan **serbuk hitam** yang larut menjadi cairan merah anggur. *[10.2 dtk]* **[jeda 0.8 dtk]**

`00:12.6` `hook-01` Dugaan mereka: serbuk itu adalah C enam puluh, enam puluh atom karbon yang tersusun seperti **bola sepak.** *[8.1 dtk]* **[jeda 0.7 dtk]**

`00:21.4` `hook-02` Molekul dengan enam puluh atom punya **seratus tujuh puluh empat** cara bergetar. Spektrum inframerahnya mestinya penuh pita yang kusut. *[9.0 dtk]* **[jeda 0.8 dtk]**

`00:31.1` `hook-03` Kenyataannya, spektrum itu hanya menampilkan **empat pita tajam.** Tidak lebih. *[6.0 dtk]* **[jeda 1.0 dtk]**

`00:38.1` `hook-04` Dan angka empat itu **sudah diramalkan** bertahun-tahun sebelumnya, tanpa menghitung satu pun gaya ikatan. Cukup dari bentuk molekulnya. *[9.5 dtk]* **[jeda 0.8 dtk]**

`00:48.5` `hook-05` Alat yang membuat ramalan itu adalah **teori grup:** matematika simetri. Di video ini kita akan mempelajarinya dari nol sampai bisa memakainya sendiri. *[10.6 dtk]* **[jeda 1.0 dtk]**

## 01:01 — Bahasa Simetri

*(tanpa narasi · 7.0 dtk · musik saja)*

## 01:08 — Peta perjalanan

*(buka dengan hening 0.8 dtk)*

`01:09.0` `roadmap-00` Perjalanan kita panjang, jadi mari lihat petanya dulu. Ada **tujuh bagian,** dan setiap bagian berdiri di atas bagian sebelumnya. *[8.9 dtk]* **[jeda 0.8 dtk]**

`01:18.7` `roadmap-01` Pertama, **operasi simetri:** gerakan apa saja yang membuat molekul tampak tidak berubah, dan bagaimana menuliskannya sebagai matriks. *[9.3 dtk]* **[jeda 0.7 dtk]**

`01:28.7` `roadmap-02` Kedua, **grup titik:** cara memberi nama pada himpunan simetri sebuah molekul, lengkap dengan diagram alirnya. Dari sini kita langsung bisa meramal kepolaran. *[11.7 dtk]* **[jeda 0.7 dtk]**

`01:41.1` `roadmap-03` Ketiga, struktur grup dan **representasi:** mengapa operasi-operasi itu membentuk grup, dan bagaimana grup itu bertindak pada orbital. *[9.9 dtk]* **[jeda 0.7 dtk]**

`01:51.7` `roadmap-04` Keempat, **tabel karakter** dan **rumus reduksi:** alat hitung utama teori grup. Kelima, orbital molekul yang disusun dari simetri. *[10.3 dtk]* **[jeda 0.7 dtk]**

`02:02.7` `roadmap-05` Keenam, **getaran** dan transisi elektronik: dari sinilah empat pita C enam puluh terjawab. Ketujuh, **kiralitas** dan aktivitas optik. *[11.1 dtk]* **[jeda 0.8 dtk]**

`02:14.6` `roadmap-06` Kita **tidak akan terburu-buru.** Setiap gagasan dibangun pelan, dengan contoh yang dihitung sampai selesai. *[7.8 dtk]* **[jeda 1.0 dtk]**

## 02:25 — Bab 01 · Mengapa simetri penting

*(buka dengan hening 1.2 dtk)*

`02:26.2` `why-00` Mari mulai dari molekul air. Putar molekul ini **setengah putaran** terhadap garis yang membagi dua sudut H O H. *[8.0 dtk]* **[jeda 0.7 dtk]**

`02:34.9` `why-01` Kedua atom hidrogen bertukar tempat. Tetapi karena keduanya identik, molekul itu tampak **persis seperti semula.** *[8.1 dtk]* **[jeda 0.7 dtk]**

`02:43.7` `why-02` Yang lebih penting, **operator Hamilton** molekul juga tidak berubah. Setiap tarikan elektron ke hidrogen pertama berubah menjadi tarikan yang sama besar ke hidrogen kedua. *[11.8 dtk]* **[jeda 0.7 dtk]**

`02:56.2` `why-03` Dalam bahasa kuantum, operator putaran itu **komut dengan Hamiltonian.** Dan kita sudah tahu akibatnya: keduanya punya **fungsi eigen bersama.** *[10.0 dtk]* **[jeda 0.8 dtk]**

`03:07.0` `why-04` Artinya, setiap keadaan stasioner bisa **diberi label** menurut perilakunya terhadap operasi simetri. Untuk paritas, labelnya genap atau ganjil. *[11.1 dtk]* **[jeda 0.7 dtk]**

`03:18.8` `why-05` Untuk molekul, labelnya berupa lambang seperti a satu, b dua, e, atau t dua g. Label itu **bukan hiasan.** *[9.6 dtk]* **[jeda 0.7 dtk]**

`03:29.1` `why-06` Dari label saja kita bisa tahu **empat hal:** degenerasi tingkat energi, integral mana yang pasti nol, transisi mana yang diizinkan, dan bagaimana perhitungan dipecah menjadi bagian kecil. *[13.0 dtk]* **[jeda 0.8 dtk]**

`03:43.0` `why-07` Semua itu dapat diketahui **sebelum persamaan Schrödinger diselesaikan.** Langkah pertamanya: mendaftar dengan cermat simetri apa saja yang dimiliki molekul. *[10.8 dtk]* **[jeda 1.0 dtk]**

## 03:56 — Bab 02 · Unsur dan operasi

*(buka dengan hening 1.2 dtk)*

`03:57.5` `element-00` Ada dua istilah yang sering tertukar, jadi kita bedakan sejak awal: **operasi simetri** dan **unsur simetri.** *[7.8 dtk]* **[jeda 0.7 dtk]**

`04:06.1` `element-01` Operasi simetri adalah gerakan yang membawa molekul ke kedudukan yang **tidak bisa dibedakan** dari semula. Setiap atom pindah ke tempat atom sejenis, atau tetap di tempatnya. *[12.6 dtk]* **[jeda 0.7 dtk]**

`04:19.4` `element-02` Unsur simetri adalah benda geometri yang menjadi acuan operasi itu: sebuah **titik,** sebuah **garis,** atau sebuah **bidang.** *[9.1 dtk]* **[jeda 0.7 dtk]**

`04:29.2` `element-03` Bedanya halus tetapi penting. Satu unsur bisa menghasilkan **lebih dari satu operasi.** *[6.7 dtk]* **[jeda 0.7 dtk]**

`04:36.7` `element-04` Lihat amonia dari atas. Sumbu yang melewati nitrogen adalah **satu unsur.** Tetapi putaran seratus dua puluh derajat dan dua ratus empat puluh derajat adalah **dua operasi** yang berbeda. *[13.3 dtk]* **[jeda 0.8 dtk]**

`04:50.7` `element-05` Karena molekul selalu punya satu titik yang tidak pernah bergerak, yaitu pusat massanya, hanya ada **lima jenis operasi** yang mungkin. *[8.8 dtk]* **[jeda 0.7 dtk]**

`05:00.2` `element-06` **Identitas E, putaran C n, pencerminan sigma, inversi i,** dan **putaran tak wajar S n.** Mari kita bahas satu per satu. *[10.9 dtk]* **[jeda 1.0 dtk]**

## 05:13 — Bab 03 · Identitas dan putaran

*(buka dengan hening 1.2 dtk)*

`05:14.9` `rotation-00` **Identitas, E,** berarti tidak melakukan apa-apa. Kedengarannya remeh, tetapi ia wajib ada agar himpunan operasi membentuk grup, sama seperti **angka nol** dalam penjumlahan. *[12.8 dtk]* **[jeda 0.8 dtk]**

`05:28.5` `rotation-01` Putaran sejati, **C n,** adalah putaran sebesar tiga ratus enam puluh derajat dibagi n. Sumbunya disebut sumbu putar **lipat n.** *[10.6 dtk]* **[jeda 0.7 dtk]**

`05:39.8` `rotation-02` Air punya sumbu **C dua:** putaran seratus delapan puluh derajat. Amonia punya **C tiga.** Benzena punya **C enam:** setiap putaran enam puluh derajat membuatnya tampak sama. *[13.0 dtk]* **[jeda 0.7 dtk]**

`05:53.4` `rotation-03` Putaran C n yang diulang k kali ditulis C n pangkat k. Jelas, diulang n kali kita kembali ke awal: **C n pangkat n sama dengan E.** *[11.4 dtk]* **[jeda 0.7 dtk]**

`06:05.6` `rotation-04` Beberapa pangkat bisa disederhanakan. **C enam pangkat dua** adalah putaran seratus dua puluh derajat, yaitu C tiga. **C enam pangkat tiga** adalah C dua. *[11.8 dtk]* **[jeda 0.7 dtk]**

`06:18.1` `rotation-05` Jadi sumbu C enam benzena **sekaligus memuat** sumbu C tiga dan C dua di garis yang sama. *[6.7 dtk]* **[jeda 0.7 dtk]**

`06:25.5` `rotation-06` Sumbu dengan n terbesar disebut **sumbu utama,** dan menurut kesepakatan dijadikan **sumbu z.** Arah putaran dihitung berlawanan jarum jam bila dilihat dari ujung positif sumbu. *[12.7 dtk]* **[jeda 1.0 dtk]**

## 06:40 — Bab 04 · Bidang cermin

*(buka dengan hening 1.2 dtk)*

`06:42.0` `mirror-00` Operasi kedua adalah **pencerminan, sigma.** Setiap atom dipantulkan melalui sebuah bidang ke jarak yang sama di sisi seberang. *[8.9 dtk]* **[jeda 0.7 dtk]**

`06:51.6` `mirror-01` Bidang cermin diberi nama menurut **letaknya terhadap sumbu utama.** Ini penting, karena namanya akan muncul di label grup titik. *[8.5 dtk]* **[jeda 0.7 dtk]**

`07:00.8` `mirror-02` **Sigma h, horizontal,** tegak lurus sumbu utama. Pada boron trifluorida, sigma h adalah bidang molekul itu sendiri. *[9.4 dtk]* **[jeda 0.7 dtk]**

`07:10.9` `mirror-03` **Sigma v, vertikal,** memuat sumbu utama. Air punya dua: bidang molekul, dan bidang yang memotongnya tegak lurus. *[9.4 dtk]* **[jeda 0.7 dtk]**

`07:21.0` `mirror-04` Perhatikan, kedua bidang air itu **berbeda secara fisis.** Yang satu menukar kedua hidrogen, yang lain membiarkan semua atom di tempatnya. *[10.3 dtk]* **[jeda 0.8 dtk]**

`07:32.1` `mirror-05` **Sigma d, dihedral,** juga memuat sumbu utama, tetapi membagi dua sudut antara dua sumbu C dua yang tegak lurus sumbu utama. *[9.9 dtk]* **[jeda 0.7 dtk]**

`07:42.7` `mirror-06` Satu sifat sederhana: mencerminkan dua kali mengembalikan semuanya. **Sigma kuadrat sama dengan E.** *[7.8 dtk]* **[jeda 1.0 dtk]**

## 07:53 — Bab 05 · Pusat inversi

*(buka dengan hening 1.2 dtk)*

`07:54.4` `inversion-00` Operasi ketiga adalah **inversi, i.** Setiap titik ditarik lurus melalui satu titik pusat, ke jarak yang sama di sisi seberang. *[9.4 dtk]* **[jeda 0.7 dtk]**

`08:04.5` `inversion-01` Dalam koordinat, x menjadi **minus x,** y menjadi **minus y,** dan z menjadi **minus z** sekaligus. *[8.2 dtk]* **[jeda 0.7 dtk]**

`08:13.5` `inversion-02` Molekul yang punya pusat inversi disebut **sentrosimetris.** Setiap atom yang tidak tepat di pusat harus punya pasangan sejenis di seberangnya. *[9.8 dtk]* **[jeda 0.7 dtk]**

`08:23.9` `inversion-03` Karbon dioksida, benzena, etilena, dan belerang heksafluorida adalah contohnya. *[6.5 dtk]* **[jeda 0.7 dtk]**

`08:31.1` `inversion-04` Air, amonia, dan metana **tidak punya pusat inversi.** Coba cari pasangan untuk atom oksigen air: tidak ada. *[9.1 dtk]* **[jeda 0.8 dtk]**

`08:41.0` `inversion-05` Inversi dua kali juga kembali ke awal: **i kuadrat sama dengan E.** Dan atom yang tepat di pusat tidak berpindah sama sekali. *[9.0 dtk]* **[jeda 0.7 dtk]**

`08:50.7` `inversion-06` Kelak kita akan melihat bahwa inversi inilah asal label g dan u pada orbital, dari bahasa Jerman **gerade dan ungerade,** genap dan ganjil. *[10.9 dtk]* **[jeda 1.0 dtk]**

## 09:04 — Bab 06 · Putaran tak wajar

*(buka dengan hening 1.2 dtk)*

`09:05.4` `improper-00` Operasi keempat paling licik: **putaran tak wajar, S n.** Ia gabungan dua langkah. *[6.9 dtk]* **[jeda 0.7 dtk]**

`09:12.9` `improper-01` **Langkah pertama,** putar sebesar tiga ratus enam puluh derajat dibagi n. **Langkah kedua,** cerminkan pada bidang yang tegak lurus sumbu itu. *[9.9 dtk]* **[jeda 0.7 dtk]**

`09:23.6` `improper-02` Yang mengejutkan: molekul bisa punya sumbu S n **tanpa punya sumbu C n** maupun bidang sigma h secara terpisah. *[9.0 dtk]* **[jeda 0.8 dtk]**

`09:33.4` `improper-03` **Metana** adalah contoh klasiknya. Letakkan karbon di pusat, dan empat hidrogen di sudut-sudut kubus yang berselang-seling. *[8.7 dtk]* **[jeda 0.7 dtk]**

`09:42.8` `improper-04` Putar sembilan puluh derajat terhadap sumbu z: hidrogen pindah ke sudut kubus yang kosong. Jadi **C empat bukan operasi simetri.** *[9.7 dtk]* **[jeda 0.7 dtk]**

`09:53.2` `improper-05` Cerminkan saja pada bidang x y: hidrogen juga jatuh di sudut kosong. **Sigma h pun bukan** operasi simetri. *[8.2 dtk]* **[jeda 0.7 dtk]**

`10:02.1` `improper-06` Tetapi lakukan keduanya berurutan, dan setiap hidrogen jatuh tepat di posisi hidrogen lain. **S empat adalah operasi simetri metana.** *[10.0 dtk]* **[jeda 0.8 dtk]**

`10:12.9` `improper-07` Dua kasus khusus perlu diingat. **S satu,** putar tiga ratus enam puluh lalu cerminkan, sama dengan sigma. **S dua,** putar seratus delapan puluh lalu cerminkan, sama dengan i. *[14.0 dtk]* **[jeda 1.0 dtk]**

## 10:29 — Bab 07 · Pangkat S n

*(buka dengan hening 1.2 dtk)*

`10:30.7` `powers-00` Apa yang terjadi bila **S empat diulang?** Mari ikuti langkahnya. *[4.3 dtk]* **[jeda 0.7 dtk]**

`10:35.7` `powers-01` S empat kuadrat berarti dua kali putaran sembilan puluh derajat, dan **dua kali pencerminan.** Dua pencerminan saling menghapus, tersisa putaran seratus delapan puluh derajat. *[12.8 dtk]* **[jeda 0.7 dtk]**

`10:49.2` `powers-02` Jadi **S empat kuadrat sama dengan C dua.** Molekul yang punya sumbu S empat otomatis punya sumbu C dua di garis yang sama. *[9.1 dtk]* **[jeda 0.7 dtk]**

`10:59.1` `powers-03` S empat pangkat tiga adalah **kebalikan S empat,** dan S empat pangkat empat kembali ke E. Sumbu S empat menghasilkan dua operasi baru: S empat dan S empat pangkat tiga. *[12.3 dtk]* **[jeda 0.7 dtk]**

`11:12.1` `powers-04` Secara umum, bila **n genap,** S n pangkat n sama dengan E. Bila **n ganjil,** jumlah pencerminannya ganjil, sehingga S n pangkat n sama dengan sigma h. *[12.3 dtk]* **[jeda 0.8 dtk]**

`11:25.2` `powers-05` Akibatnya, sumbu S n dengan n ganjil selalu datang bersama C n dan sigma h yang terpisah. Hanya S n dengan n genap yang **bisa bersembunyi,** seperti pada metana. *[12.6 dtk]* **[jeda 1.0 dtk]**

## 11:40 — Bab 08 · Operasi sebagai matriks

*(buka dengan hening 1.2 dtk)*

`11:41.7` `matrix-00` Setiap operasi simetri memindahkan titik x y z ke titik baru secara linear. Jadi setiap operasi bisa ditulis sebagai perkalian dengan **matriks tiga kali tiga.** *[11.4 dtk]* **[jeda 0.7 dtk]**

`11:53.7` `matrix-01` Mari turunkan matriks putaran. Titik di bidang x y dengan jarak rho dan sudut phi punya x sama dengan **rho cos phi,** dan y sama dengan **rho sin phi.** *[12.6 dtk]* **[jeda 0.7 dtk]**

`12:07.1` `matrix-02` Setelah diputar sebesar theta, sudutnya menjadi **phi plus theta.** Dengan rumus jumlah sudut, x baru sama dengan x cos theta minus y sin theta, dan y baru sama dengan x sin theta plus y cos theta. *[16.2 dtk]* **[jeda 0.8 dtk]**

`12:24.1` `matrix-03` Koordinat z tidak berubah. Itulah tiga baris **matriks C n.** Untuk S n, cukup tambahkan pembalikan tanda pada z. *[9.5 dtk]* **[jeda 0.7 dtk]**

`12:34.3` `matrix-04` Pencerminan hanya membalik tanda koordinat yang tegak lurus bidang. Sigma pada bidang x y menjadi matriks **diagonal satu, satu, minus satu.** *[10.4 dtk]* **[jeda 0.7 dtk]**

`12:45.4` `matrix-05` Inversi adalah **minus matriks identitas,** dan identitas adalah matriks identitas. *[6.7 dtk]* **[jeda 0.7 dtk]**

`12:52.8` `matrix-06` Dua angka dari matriks ini akan sering kita pakai. **Determinan** bernilai plus satu untuk operasi sejati, dan minus satu untuk operasi tak sejati, yang mengubah tangan kanan menjadi tangan kiri. *[13.4 dtk]* **[jeda 0.7 dtk]**

`13:06.9` `matrix-07` Dan **teras,** jumlah unsur diagonal, hanya bergantung pada sudut putar: **satu plus dua cos theta** untuk putaran, minus satu plus dua cos theta untuk putaran tak wajar. Ingat angka ini, kita akan memakainya lagi untuk getaran. *[16.2 dtk]* **[jeda 1.0 dtk]**

## 13:25 — Bab 09 · Mendaftar operasi

*(buka dengan hening 1.2 dtk)*

`13:26.9` `count-00` Sekarang kita **latih mata.** Kita daftar semua operasi tiga molekul, dari yang sederhana sampai yang licik. *[7.6 dtk]* **[jeda 0.7 dtk]**

`13:35.2` `count-01` Air. Satu sumbu C dua, dua bidang sigma v, tanpa pusat inversi. Ditambah E, jumlahnya **empat operasi.** *[10.0 dtk]* **[jeda 0.7 dtk]**

`13:45.9` `count-02` Amonia. Sumbu C tiga memberi dua operasi, C tiga dan C tiga kuadrat. Ada tiga bidang sigma v, masing-masing memuat satu ikatan N H. Ditambah E, **enam operasi.** *[14.5 dtk]* **[jeda 0.8 dtk]**

`14:01.2` `count-03` Metana. Empat sumbu C tiga sepanjang ikatan C H, masing-masing memberi dua operasi: **delapan.** Tiga sumbu S empat, masing-masing dua operasi: **enam.** *[12.5 dtk]* **[jeda 0.7 dtk]**

`14:14.4` `count-04` Ketiga sumbu S empat itu sekaligus sumbu C dua: **tiga operasi lagi.** Ada enam bidang cermin, masing-masing memuat karbon dan dua hidrogen: enam. *[11.1 dtk]* **[jeda 0.7 dtk]**

`14:26.2` `count-05` Ditambah E: satu plus delapan plus tiga plus enam plus enam, sama dengan **dua puluh empat operasi.** *[8.2 dtk]* **[jeda 0.8 dtk]**

`14:35.2` `count-06` Banyaknya operasi ini disebut **orde grup,** dan kita tulis h. Air berorde empat, amonia enam, metana dua puluh empat. Angka h akan muncul di setiap rumus nanti. *[13.0 dtk]* **[jeda 1.0 dtk]**

## 14:50 — Bab 10 · Grup titik

*(buka dengan hening 1.2 dtk)*

`14:52.0` `pointgroup-00` Himpunan lengkap operasi simetri sebuah molekul selalu membentuk struktur matematika yang disebut **grup.** Definisinya akan kita bahas di bagian tiga. *[9.6 dtk]* **[jeda 0.7 dtk]**

`15:02.3` `pointgroup-01` Karena semua operasi itu membiarkan satu titik tetap, yaitu pusat massa, grupnya disebut **grup titik.** *[7.7 dtk]* **[jeda 0.7 dtk]**

`15:10.7` `pointgroup-02` Grup titik diberi nama dengan **lambang Schoenflies.** Air termasuk C dua v, amonia C tiga v, metana T d. *[9.6 dtk]* **[jeda 0.7 dtk]**

`15:21.0` `pointgroup-03` Meskipun ada tak hingga banyaknya grup titik, molekul nyata hampir selalu masuk **beberapa keluarga** saja. Kita kenali mulai dari yang simetrinya paling rendah. *[11.0 dtk]* **[jeda 0.7 dtk]**

`15:32.6` `pointgroup-04` **C satu:** hanya punya E. Contohnya bromoklorofluorometana, karbon dengan empat substituen berbeda. *[8.3 dtk]* **[jeda 0.7 dtk]**

`15:41.6` `pointgroup-05` **C s:** hanya satu bidang cermin, seperti asam hipoklorit. **C i:** hanya pusat inversi. **C n:** hanya satu sumbu C n, seperti hidrogen peroksida yang termasuk C dua. *[14.8 dtk]* **[jeda 0.7 dtk]**

`15:57.1` `pointgroup-06` **C n v:** sumbu C n ditambah n bidang sigma v, seperti air dan amonia. **C n h:** sumbu C n ditambah sigma h, seperti trans N dua F dua. *[14.4 dtk]* **[jeda 1.0 dtk]**

## 16:14 — Bab 11 · Keluarga D dan grup kubik

*(buka dengan hening 1.2 dtk)*

`16:15.4` `families-00` Keluarga berikutnya ditandai oleh huruf D. Cirinya: selain sumbu utama C n, ada **n sumbu C dua yang tegak lurus** padanya. *[9.8 dtk]* **[jeda 0.7 dtk]**

`16:25.8` `families-01` **D n:** hanya sumbu-sumbu itu, tanpa bidang cermin. Kompleks trisetilenadiamina kobalt adalah contohnya, termasuk D tiga. *[10.0 dtk]* **[jeda 0.7 dtk]**

`16:36.5` `families-02` **D n h:** ditambah sigma h. Boron trifluorida D tiga h, ion tetrakloroplatinat D empat h, benzena D enam h. *[10.7 dtk]* **[jeda 0.7 dtk]**

`16:47.9` `families-03` **D n d:** ditambah n bidang sigma d. Alena termasuk D dua d, etana konformasi bersilang termasuk D tiga d. *[10.3 dtk]* **[jeda 0.7 dtk]**

`16:59.0` `families-04` Molekul linear punya keluarga sendiri. Dengan pusat inversi, seperti karbon dioksida, **D tak hingga h.** Tanpa pusat inversi, seperti H C l, **C tak hingga v.** *[13.0 dtk]* **[jeda 0.7 dtk]**

`17:12.7` `families-05` Terakhir, grup berderajat tinggi, yang punya **lebih dari satu sumbu** berorde tiga atau lebih. *[6.9 dtk]* **[jeda 0.7 dtk]**

`17:20.3` `families-06` **T d,** tetrahedron, berorde dua puluh empat: metana. **O h,** oktahedron, berorde empat puluh delapan: belerang heksafluorida. **I h,** ikosahedron, berorde seratus dua puluh: C enam puluh. *[16.6 dtk]* **[jeda 1.0 dtk]**

## 17:39 — Bab 12 · Diagram alir

*(buka dengan hening 1.2 dtk)*

`17:40.6` `flowchart-00` Menentukan grup titik bisa dibuat sistematis. Ajukan pertanyaan-pertanyaan berikut **secara berurutan,** dan jangan melompat. *[8.5 dtk]* **[jeda 0.7 dtk]**

`17:49.8` `flowchart-01` Pertanyaan satu: **apakah molekulnya linear?** Jika ya, cukup cek pusat inversi. Ada, D tak hingga h. Tidak ada, C tak hingga v. *[11.8 dtk]* **[jeda 0.7 dtk]**

`18:02.3` `flowchart-02` Pertanyaan dua: adakah **dua atau lebih sumbu C n** dengan n paling kecil tiga? Jika ya, grupnya berderajat tinggi: ada C lima, I h. Ada C empat dan pusat inversi, O h. Hanya C tiga dan S empat, T d. *[18.8 dtk]* **[jeda 0.8 dtk]**

`18:21.9` `flowchart-03` Pertanyaan tiga: adakah **sumbu putar sejati** sama sekali? Jika tidak: ada bidang cermin, C s. Ada pusat inversi, C i. Tidak keduanya, C satu. *[12.9 dtk]* **[jeda 0.7 dtk]**

`18:35.5` `flowchart-04` Pertanyaan empat: pilih sumbu utama C n. Adakah n sumbu C dua yang tegak lurus padanya? Jika ya, kita masuk **keluarga D.** *[10.7 dtk]* **[jeda 0.7 dtk]**

`18:46.9` `flowchart-05` Di keluarga D: ada sigma h, **D n h.** Ada n bidang sigma d, **D n d.** Tanpa bidang cermin, D n. *[9.8 dtk]* **[jeda 0.7 dtk]**

`18:57.5` `flowchart-06` Jika tidak ada C dua tegak lurus, kita di **keluarga C:** ada sigma h, C n h. Ada n bidang sigma v, C n v. Ada S dua n berimpit dengan sumbu utama, S dua n. Selain itu, C n. *[17.5 dtk]* **[jeda 1.0 dtk]**

## 19:17 — Bab 13 · Diagram alir dalam praktik

*(buka dengan hening 1.2 dtk)*

`19:18.8` `flowdemo-00` Mari jalankan diagram alir itu pada **lima molekul,** pelan-pelan. *[4.4 dtk]* **[jeda 0.7 dtk]**

`19:23.9` `flowdemo-01` **Diklorometana.** Tidak linear, hanya satu sumbu C dua, tanpa C dua tegak lurus, tanpa sigma h, tetapi ada dua sigma v. Hasilnya C dua v. *[13.5 dtk]* **[jeda 0.7 dtk]**

`19:38.1` `flowdemo-02` **Kloroform.** Sumbu C tiga sepanjang ikatan C H, tiga sigma v, tanpa C dua tegak lurus. Hasilnya C tiga v. *[11.3 dtk]* **[jeda 0.7 dtk]**

`19:50.1` `flowdemo-03` **Fosfor pentaklorida,** bipiramida segitiga. Sumbu utama C tiga melalui kedua klor aksial, tiga C dua tegak lurus sepanjang ikatan ekuatorial, dan bidang ekuatorial adalah sigma h. Hasilnya D tiga h. *[17.1 dtk]* **[jeda 0.8 dtk]**

`20:08.0` `flowdemo-04` **Trans N dua F dua.** Sumbu C dua tegak lurus bidang molekul, tanpa C dua lain, dan bidang molekul adalah sigma h. Hasilnya C dua h, dan pusat inversi muncul otomatis. *[14.6 dtk]* **[jeda 0.7 dtk]**

`20:23.3` `flowdemo-05` **Hidrogen peroksida.** Satu sumbu C dua yang membagi sudut dihedral, tanpa bidang cermin, tanpa pusat inversi. Hasilnya C dua. *[10.5 dtk]* **[jeda 0.7 dtk]**

`20:34.4` `flowdemo-06` Perhatikan isomer cis N dua F dua: sumbu C duanya terletak di bidang molekul, dengan dua sigma v, sehingga grupnya C dua v. **Rumus sama, grup berbeda.** *[13.3 dtk]* **[jeda 1.0 dtk]**

## 20:50 — Bab 14 · Pakai geometri tiga dimensi

*(buka dengan hening 1.2 dtk)*

`20:51.5` `geometry3d-00` Ada satu jebakan yang sering membuat jawaban salah: grup titik ditentukan oleh **geometri tiga dimensi** yang sebenarnya, bukan oleh rumus struktur di kertas. *[10.4 dtk]* **[jeda 0.8 dtk]**

`21:02.7` `geometry3d-01` Hidrogen peroksida tampak datar bila ditulis H O O H. Padahal sudut dihedralnya **sekitar seratus dua belas derajat,** sehingga grupnya C dua, bukan C dua h. *[13.0 dtk]* **[jeda 0.7 dtk]**

`21:16.4` `geometry3d-02` Sikloheksana kursi bukan segi enam datar D enam h, tetapi **D tiga d.** *[6.4 dtk]* **[jeda 0.7 dtk]**

`21:23.5` `geometry3d-03` Contoh paling indah adalah **alena:** dua gugus C H dua di ujung-ujungnya terletak pada bidang yang saling tegak lurus. *[8.8 dtk]* **[jeda 0.7 dtk]**

`21:33.0` `geometry3d-04` Sumbu C C C adalah sumbu C dua. Ada dua sumbu C dua lagi yang tegak lurus padanya, membentuk sudut empat puluh lima derajat dengan kedua bidang C H dua. Jadi alena masuk **keluarga D dua.** *[14.6 dtk]* **[jeda 0.8 dtk]**

`21:48.4` `geometry3d-05` Tidak ada sigma h, tetapi kedua bidang H C H membagi dua sudut antara sumbu C dua tegak lurus: itulah sigma d. Grupnya **D dua d.** *[11.2 dtk]* **[jeda 0.7 dtk]**

`22:00.3` `geometry3d-06` Dan sumbu C C C ternyata sumbu **S empat tersembunyi:** putar sembilan puluh derajat lalu cerminkan, maka ujung depan jatuh tepat di posisi ujung belakang. *[11.8 dtk]* **[jeda 1.0 dtk]**

## 22:14 — Bab 15 · Simetri dan momen dipol

*(buka dengan hening 1.2 dtk)*

`22:15.9` `dipole-00` Sekarang hasil pertama teori kita yang bisa langsung diuji: **kepolaran.** *[5.0 dtk]* **[jeda 0.7 dtk]**

`22:21.6` `dipole-01` Momen dipol adalah sifat molekul. Setelah operasi simetri, molekul tidak bisa dibedakan dari semula, jadi vektor dipolnya pun **harus tetap sama.** *[11.1 dtk]* **[jeda 0.7 dtk]**

`22:33.4` `dipole-02` Bila ada sumbu C n, dipol harus **terletak pada sumbu itu.** Vektor yang miring akan berubah arah oleh putaran. *[8.4 dtk]* **[jeda 0.7 dtk]**

`22:42.5` `dipole-03` Bila ada dua sumbu yang tidak berimpit, dipol tidak bisa terletak pada keduanya sekaligus. Satu-satunya pilihan: **nol.** *[9.1 dtk]* **[jeda 0.7 dtk]**

`22:52.4` `dipole-04` Bila ada bidang cermin, dipol harus terletak pada bidang itu. Bila ada sigma h atau pusat inversi, dipol **pasti nol,** karena inversi membalik setiap vektor. *[12.6 dtk]* **[jeda 0.8 dtk]**

`23:05.8` `dipole-05` Kesimpulannya ringkas: hanya grup **C satu, C s, C n, dan C n v** yang mengizinkan momen dipol permanen. Semua grup lain memaksa dipol nol. *[11.8 dtk]* **[jeda 0.8 dtk]**

`23:18.4` `dipole-06` Simetri tidak mengatakan berapa besar dipolnya. Simetri hanya mengatakan kapan dipol itu **pasti nol.** *[7.8 dtk]* **[jeda 1.0 dtk]**

## 23:28 — Bab 16 · Polar atau tidak

*(buka dengan hening 1.2 dtk)*

`23:29.9` `polar-00` Mari uji aturan ini. **Belerang tetrafluorida,** bentuk jungkat-jungkit, termasuk C dua v. Polar, dengan dipol sepanjang sumbu C dua. *[11.0 dtk]* **[jeda 0.7 dtk]**

`23:41.6` `polar-01` Xenon tetrafluorida, bujur sangkar, termasuk **D empat h:** nonpolar, meskipun setiap ikatannya polar. *[8.4 dtk]* **[jeda 0.7 dtk]**

`23:50.7` `polar-02` Cis dikloroetena termasuk C dua v dan polar, sekitar **satu koma sembilan debye.** Trans dikloroetena termasuk C dua h, punya pusat inversi, jadi **tepat nol.** *[13.9 dtk]* **[jeda 0.8 dtk]**

`24:05.4` `polar-03` Kita juga bisa memperkirakan besarnya dengan **menjumlahkan momen ikatan** sebagai vektor. Klorobenzena punya momen satu koma enam sembilan debye. *[10.1 dtk]* **[jeda 0.7 dtk]**

`24:16.2` `polar-04` Dua vektor sama besar yang membentuk sudut phi menghasilkan dua kali momen kali **cos setengah phi.** Untuk orto, sudutnya enam puluh derajat, hasilnya sekitar dua koma sembilan tiga debye. *[13.4 dtk]* **[jeda 0.7 dtk]**

`24:30.2` `polar-05` Untuk **meta,** seratus dua puluh derajat: satu koma enam sembilan. Untuk **para,** seratus delapan puluh derajat: nol. *[8.9 dtk]* **[jeda 0.7 dtk]**

`24:39.8` `polar-06` Hasil terukur: dua koma lima, satu koma tujuh dua, dan nol. Meta cocok, orto meleset sekitar tujuh belas persen karena kedua klor saling memengaruhi. Tetapi para tepat nol, karena simetri yang menjaminnya. Penjumlahan vektor adalah model, **simetri adalah hukum.** *[21.2 dtk]* **[jeda 1.0 dtk]**

## 25:03 — Bab 17 · Empat syarat grup

*(buka dengan hening 1.2 dtk)*

`25:04.8` `axioms-00` Kita sudah memakai kata grup berkali-kali. Sekarang saatnya **mendefinisikannya** dengan tepat. *[6.0 dtk]* **[jeda 0.7 dtk]**

`25:11.5` `axioms-01` Grup adalah himpunan unsur beserta satu cara menggabungkan dua unsur, yang kita sebut perkalian, dengan **empat syarat.** *[8.6 dtk]* **[jeda 0.7 dtk]**

`25:20.9` `axioms-02` Syarat satu, **tertutup:** hasil kali dua unsur grup juga unsur grup. Melakukan dua operasi simetri berurutan pasti juga operasi simetri. *[10.7 dtk]* **[jeda 0.7 dtk]**

`25:32.3` `axioms-03` Syarat dua, **ada identitas:** unsur E yang tidak mengubah apa pun bila dikalikan. *[6.7 dtk]* **[jeda 0.7 dtk]**

`25:39.7` `axioms-04` Syarat tiga, setiap unsur **punya invers:** operasi yang membatalkannya. Invers C tiga adalah C tiga kuadrat, invers sigma adalah sigma sendiri. *[12.2 dtk]* **[jeda 0.7 dtk]**

`25:52.6` `axioms-05` Syarat empat, **asosiatif:** A dikali B, lalu dikali C, sama dengan A dikali hasil B kali C. *[8.6 dtk]* **[jeda 0.7 dtk]**

`26:01.9` `axioms-06` Satu hal yang tidak disyaratkan: urutan. A kali B **tidak harus sama** dengan B kali A. Dan perhatikan cara membacanya: A B berarti lakukan B dulu, baru A, seperti operator dalam mekanika kuantum. *[16.1 dtk]* **[jeda 1.0 dtk]**

## 26:20 — Bab 18 · Tabel perkalian C dua v

*(buka dengan hening 1.2 dtk)*

`26:21.8` `multtable-00` Semua informasi tentang sebuah grup tersimpan dalam **tabel perkaliannya.** Mari isi tabel untuk C dua v, grup molekul air. *[9.7 dtk]* **[jeda 0.7 dtk]**

`26:32.2` `multtable-01` Baris dan kolom berisi keempat operasi: E, C dua, sigma v, dan sigma v aksen. **Setiap kotak** berisi hasil kali baris dengan kolom. *[12.2 dtk]* **[jeda 0.7 dtk]**

`26:45.0` `multtable-02` Baris E dan kolom E mudah: identitas tidak mengubah apa pun. **Diagonalnya** juga mudah: setiap operasi C dua v adalah invers dirinya sendiri, jadi kuadratnya E. *[13.3 dtk]* **[jeda 0.7 dtk]**

`26:59.0` `multtable-03` Sekarang kotak yang menarik: **sigma v dikali C dua.** Ikuti satu titik. Putar dulu seratus delapan puluh derajat, lalu cerminkan pada bidang x z. *[11.6 dtk]* **[jeda 0.7 dtk]**

`27:11.3` `multtable-04` Titik x y z menjadi minus x minus y z, lalu menjadi minus x y z. Itu persis efek **sigma v aksen,** pencerminan pada bidang y z. *[12.2 dtk]* **[jeda 0.7 dtk]**

`27:24.2` `multtable-05` Dengan cara yang sama, seluruh tabel terisi. Perhatikan dua hal: setiap operasi muncul **tepat sekali** di setiap baris dan setiap kolom, seperti sudoku. *[11.2 dtk]* **[jeda 0.7 dtk]**

`27:36.1` `multtable-06` Dan tabelnya simetris terhadap diagonal: urutan tidak berpengaruh. Grup seperti ini disebut **abelian,** atau komutatif. *[9.4 dtk]* **[jeda 1.0 dtk]**

## 27:48 — Bab 19 · Grup yang tidak komutatif

*(buka dengan hening 1.2 dtk)*

`27:49.3` `c3v-00` Tidak semua grup seramah itu. Amonia, grup C tiga v, adalah contoh grup yang **urutannya penting.** *[7.6 dtk]* **[jeda 0.7 dtk]**

`27:57.6` `c3v-01` **Beri nomor** pada ketiga hidrogen agar perpindahannya terlihat: satu, dua, tiga. *[6.2 dtk]* **[jeda 0.7 dtk]**

`28:04.6` `c3v-02` Pertama, lakukan **C tiga dulu,** lalu sigma v yang memuat hidrogen satu. Catat di mana setiap nomor berakhir. *[8.8 dtk]* **[jeda 0.7 dtk]**

`28:14.1` `c3v-03` Kedua, balik urutannya: sigma v dulu, baru C tiga. **Hasil akhirnya berbeda.** Yang pertama setara dengan satu bidang cermin, yang kedua setara dengan bidang cermin lain. *[13.2 dtk]* **[jeda 0.8 dtk]**

`28:28.1` `c3v-04` Jadi sigma v kali C tiga tidak sama dengan C tiga kali sigma v. C tiga v adalah **grup tidak komutatif.** *[10.1 dtk]* **[jeda 0.7 dtk]**

`28:38.8` `c3v-05` Ini bukan sekadar keanehan matematika. Ketidakkomutatifan inilah yang kelak memaksa sebagian tingkat energi amonia menjadi **berdegenerasi dua.** *[10.2 dtk]* **[jeda 1.0 dtk]**

## 28:51 — Bab 20 · Subgrup dan kelas

*(buka dengan hening 1.2 dtk)*

`28:52.8` `classes-00` Dua gagasan lagi dari struktur grup, karena keduanya akan muncul langsung di tabel karakter: **subgrup dan kelas.** *[7.6 dtk]* **[jeda 0.7 dtk]**

`29:01.1` `classes-01` **Subgrup** adalah bagian dari grup yang sudah merupakan grup sendiri. Pada C tiga v, himpunan E, C tiga, dan C tiga kuadrat adalah subgrup C tiga. *[11.8 dtk]* **[jeda 0.7 dtk]**

`29:13.5` `classes-02` **Teorema Lagrange** mengatakan: orde subgrup selalu membagi habis orde grup. C tiga v berorde enam bisa punya subgrup berorde satu, dua, tiga, atau enam, tetapi tidak empat atau lima. *[15.5 dtk]* **[jeda 0.8 dtk]**

`29:29.9` `classes-03` Inilah yang terjadi saat **simetri turun:** mengganti satu hidrogen metana dengan klor menurunkan T d menjadi C tiga v, sebuah subgrup. Substitusi hanya bisa menghapus operasi, tidak menambah. *[14.5 dtk]* **[jeda 0.7 dtk]**

`29:45.0` `classes-04` Kelas lebih halus. **Dua operasi A dan B sekelas** bila ada operasi X dalam grup sehingga B sama dengan X invers kali A kali X. *[11.0 dtk]* **[jeda 0.7 dtk]**

`29:56.7` `classes-05` Artinya intuitif: B adalah operasi A yang sama, hanya **dilihat dari sudut pandang** yang sudah diputar atau dicerminkan oleh X. *[9.6 dtk]* **[jeda 0.7 dtk]**

`30:07.0` `classes-06` Pada C tiga v, ketiga bidang cermin sekelas, karena C tiga membawa bidang yang satu ke bidang yang lain. C tiga dan C tiga kuadrat juga sekelas. Jadi enam operasi terbagi menjadi **tiga kelas:** E, dua C tiga, dan tiga sigma v. *[19.0 dtk]* **[jeda 1.0 dtk]**

## 30:28 — Bab 21 · Representasi matriks

*(buka dengan hening 1.2 dtk)*

`30:29.7` `rep-00` Sekarang langkah besar: membuat grup **bertindak** pada sesuatu yang bisa kita hitung. *[5.8 dtk]* **[jeda 0.7 dtk]**

`30:36.2` `rep-01` Pilih **sebuah basis,** misalnya tiga koordinat x, y, z. Setiap operasi grup mengubah basis itu, dan perubahannya bisa ditulis sebagai matriks. *[11.3 dtk]* **[jeda 0.7 dtk]**

`30:48.2` `rep-02` Untuk C dua v: E adalah matriks identitas. **C dua membalik tanda x dan y.** Sigma v pada bidang x z membalik y. Sigma v aksen membalik x. *[14.3 dtk]* **[jeda 0.7 dtk]**

`31:03.2` `rep-03` Yang menakjubkan: matriks-matriks ini dikalikan persis **mengikuti tabel perkalian** grup. Matriks C dua dikali matriks sigma v menghasilkan matriks sigma v aksen. *[12.6 dtk]* **[jeda 0.7 dtk]**

`31:16.6` `rep-04` Himpunan matriks yang mengikuti tabel perkalian seperti ini disebut **representasi grup.** Basis yang berbeda menghasilkan representasi yang berbeda. *[10.1 dtk]* **[jeda 0.8 dtk]**

`31:27.4` `rep-05` Kita juga bisa memakai fungsi sebagai basis. Orbital **p z** oksigen air tidak berubah oleh keempat operasi: representasinya cukup angka satu, satu, satu, satu. *[12.8 dtk]* **[jeda 0.7 dtk]**

`31:40.9` `rep-06` Orbital **p x** berganti tanda oleh C dua dan oleh sigma v aksen: satu, minus satu, satu, minus satu. Orbital **p y:** satu, minus satu, minus satu, satu. *[15.0 dtk]* **[jeda 1.0 dtk]**

## 31:58 — Bab 22 · Tereduksi dan tak tereduksi

*(buka dengan hening 1.2 dtk)*

`31:59.7` `reducible-00` Perhatikan matriks koordinat x y z pada C dua v tadi. Semuanya diagonal. Artinya x, y, dan z **tidak pernah tercampur:** masing-masing berubah sendiri. *[11.9 dtk]* **[jeda 0.7 dtk]**

`32:12.3` `reducible-01` Representasi tiga dimensi itu sebenarnya tiga representasi satu dimensi yang ditumpuk. Representasi seperti ini disebut **tereduksi.** *[9.9 dtk]* **[jeda 0.7 dtk]**

`32:22.9` `reducible-02` Pada amonia, ceritanya berbeda. Pakai **tiga orbital satu s hidrogen** sebagai basis. Operasi C tiga memindahkan hidrogen satu ke dua, dua ke tiga, tiga ke satu. *[12.8 dtk]* **[jeda 0.7 dtk]**

`32:36.4` `reducible-03` Matriksnya penuh dengan nol dan satu yang berpindah-pindah. Tetapi dengan memilih kombinasi orbital yang tepat, matriks itu bisa dipecah menjadi **blok satu kali satu dan blok dua kali dua.** *[12.7 dtk]* **[jeda 0.8 dtk]**

`32:49.9` `reducible-04` Blok satu kali satu berasal dari jumlah ketiga orbital. Blok dua kali dua **tidak bisa dipecah lagi** dengan pilihan basis apa pun: dua fungsi di dalamnya selalu tercampur oleh C tiga. *[13.4 dtk]* **[jeda 0.7 dtk]**

`33:04.0` `reducible-05` Representasi yang tidak bisa dipecah lagi disebut **representasi tak tereduksi,** disingkat irep. Irep adalah batu bata dasar: setiap representasi bisa dipecah menjadi irep. *[13.4 dtk]* **[jeda 0.8 dtk]**

`33:18.2` `reducible-06` Dan dimensi irep inilah yang **menentukan degenerasi.** Fungsi dalam irep berdimensi dua harus punya energi yang sama, dipaksa oleh simetri. *[10.2 dtk]* **[jeda 1.0 dtk]**

## 33:30 — Bab 23 · Karakter sebagai sidik jari

*(buka dengan hening 1.2 dtk)*

`33:32.1` `character-00` Matriks representasi bergantung pada pilihan basis, dan itu merepotkan. Untungnya ada satu angka yang tidak bergantung: **teras matriks,** jumlah unsur diagonalnya. *[12.0 dtk]* **[jeda 0.7 dtk]**

`33:44.8` `character-01` Teras matriks representasi disebut **karakter, dilambangkan chi.** Bila basis diganti, matriksnya berubah, tetapi karakternya tetap. *[9.9 dtk]* **[jeda 0.7 dtk]**

`33:55.4` `character-02` Ada akibat yang lebih kuat lagi. Operasi yang **sekelas selalu punya karakter yang sama,** karena mereka hanyalah operasi yang sama dilihat dari sudut lain. *[10.7 dtk]* **[jeda 0.7 dtk]**

`34:06.9` `character-03` Jadi untuk menggambarkan sebuah representasi, kita tidak perlu menyimpan semua matriksnya. Cukup **satu angka per kelas.** *[8.2 dtk]* **[jeda 0.7 dtk]**

`34:15.8` `character-04` Untuk orbital **satu** s hidrogen amonia: E tidak memindahkan apa pun, karakternya **tiga.** C tiga memindahkan semua, karakternya **nol.** Sigma v membiarkan satu hidrogen, karakternya satu. *[15.8 dtk]* **[jeda 0.8 dtk]**

`34:32.4` `character-05` **Aturan praktisnya:** hitung berapa fungsi basis yang tetap di tempatnya. Fungsi yang pindah tidak menyumbang apa-apa ke diagonal. *[9.2 dtk]* **[jeda 0.7 dtk]**

`34:42.3` `character-06` Deretan angka tiga, nol, satu adalah **sidik jari** representasi itu. Tabel karakter adalah daftar sidik jari semua irep. *[9.6 dtk]* **[jeda 1.0 dtk]**

## 34:54 — Bab 24 · Membaca tabel karakter

*(buka dengan hening 1.2 dtk)*

`34:55.6` `table-00` Inilah **tabel karakter C dua v.** Mari baca bagian demi bagian. *[5.3 dtk]* **[jeda 0.7 dtk]**

`35:01.6` `table-01` Baris paling atas berisi **kelas operasi:** E, C dua, sigma v x z, sigma v aksen y z. Pojok kiri atas berisi nama grup. *[12.8 dtk]* **[jeda 0.7 dtk]**

`35:15.1` `table-02` Setiap baris di bawahnya adalah **satu irep:** A satu, A dua, B satu, B dua. Angkanya adalah karakter irep itu untuk setiap operasi. *[11.4 dtk]* **[jeda 0.7 dtk]**

`35:27.2` `table-03` Satu berarti **simetris** terhadap operasi itu: tidak berubah. Minus satu berarti **antisimetris:** berganti tanda. *[8.7 dtk]* **[jeda 0.7 dtk]**

`35:36.6` `table-04` **Kolom kanan** berisi fungsi yang bertransformasi menurut irep itu. Z ada di A satu, x di B satu, y di B dua. R z, putaran terhadap sumbu z, ada di A dua. *[13.8 dtk]* **[jeda 0.7 dtk]**

`35:51.1` `table-05` Kolom paling kanan berisi **fungsi kuadrat** seperti x kuadrat, x y, dan y z. Kolom ini kelak menentukan aktivitas Raman, dan juga simetri orbital d. *[11.8 dtk]* **[jeda 0.7 dtk]**

`36:03.6` `table-06` Sekarang cocokkan dengan hasil kita tadi: p z punya karakter satu, satu, satu, satu, yaitu A satu. P x, satu, minus satu, satu, minus satu: B satu. P y: B dua. Tabel ini **sudah kita bangun sendiri.** *[18.5 dtk]* **[jeda 1.0 dtk]**

## 36:24 — Bab 25 · Lambang Mulliken

*(buka dengan hening 1.2 dtk)*

`36:25.9` `mulliken-00` Nama-nama irep itu bukan sembarang huruf. **Lambang Mulliken** punya aturan yang bisa dibaca. *[6.0 dtk]* **[jeda 0.7 dtk]**

`36:32.6` `mulliken-01` **Huruf besar menunjukkan dimensi.** A dan B berdimensi satu, E berdimensi dua, T berdimensi tiga. Grup ikosahedral bahkan punya G dan H, berdimensi empat dan lima. *[14.8 dtk]* **[jeda 0.7 dtk]**

`36:48.1` `mulliken-02` **Jangan tertukar:** E sebagai nama irep berdimensi dua berbeda dengan E sebagai operasi identitas. Konteks yang membedakannya. *[10.1 dtk]* **[jeda 0.7 dtk]**

`36:58.9` `mulliken-03` **A atau B** ditentukan oleh sumbu utama. A simetris terhadap putaran C n, karakternya plus satu. B antisimetris, karakternya minus satu. *[12.2 dtk]* **[jeda 0.7 dtk]**

`37:11.8` `mulliken-04` **Angka indeks** satu atau dua menunjukkan perilaku terhadap C dua yang tegak lurus, atau terhadap sigma v bila tidak ada C dua itu. Satu simetris, dua antisimetris. *[13.3 dtk]* **[jeda 0.7 dtk]**

`37:25.8` `mulliken-05` **Indeks g dan u,** genap dan ganjil, muncul hanya pada grup yang punya pusat inversi, dan menunjukkan perilaku terhadap i. *[9.4 dtk]* **[jeda 0.7 dtk]**

`37:35.9` `mulliken-06` Tanda aksen tunggal dan ganda menunjukkan perilaku terhadap sigma h. **Huruf kecil,** seperti a satu atau t dua g, dipakai untuk orbital. Huruf besar untuk keadaan dan getaran. *[14.6 dtk]* **[jeda 1.0 dtk]**

## 37:53 — Bab 26 · Tabel C tiga v dan irep E

*(buka dengan hening 1.2 dtk)*

`37:54.3` `c3vtable-00` Mari lihat tabel yang lebih kaya: C tiga v. Kolomnya **tiga kelas:** E, dua C tiga, dan tiga sigma v. Angka di depan menunjukkan banyaknya operasi dalam kelas. *[13.6 dtk]* **[jeda 0.7 dtk]**

`38:08.6` `c3vtable-01` **A satu:** satu, satu, satu, simetris terhadap semuanya. Fungsi z ada di sini. **A dua:** satu, satu, minus satu, antisimetris terhadap cermin. R z ada di sini. *[14.9 dtk]* **[jeda 0.7 dtk]**

`38:24.2` `c3vtable-02` Baris ketiga, E: **dua, minus satu, nol.** Ini irep berdimensi dua. Pasangan x dan y bertransformasi bersama di sini. *[10.3 dtk]* **[jeda 0.7 dtk]**

`38:35.2` `c3vtable-03` Kenapa karakter C tiga untuk E sama dengan **minus satu?** Putar vektor x y sebesar seratus dua puluh derajat. Teras matriks putarannya dua kali cos seratus dua puluh, yaitu minus satu. *[14.1 dtk]* **[jeda 0.8 dtk]**

`38:50.1` `c3vtable-04` Kenapa karakter sigma v **nol?** Cerminkan pasangan x y pada bidang x z: x tetap, y berganti tanda. Satu ditambah minus satu, nol. *[11.9 dtk]* **[jeda 0.7 dtk]**

`39:02.7` `c3vtable-05` Inilah degenerasi yang kita janjikan tadi. Orbital p x dan p y nitrogen pada amonia terkunci dalam irep E, sehingga **energinya pasti sama.** Simetri yang memaksanya, bukan kebetulan. *[14.1 dtk]* **[jeda 1.0 dtk]**

## 39:19 — Bab 27 · Sifat-sifat irep

*(buka dengan hening 1.2 dtk)*

`39:20.5` `rules-00` Tabel karakter tidak bisa diisi sembarangan. Ada **aturan ketat,** dan aturan-aturan ini sangat berguna untuk memeriksa pekerjaan kita. *[9.2 dtk]* **[jeda 0.7 dtk]**

`39:30.4` `rules-01` Aturan satu: **banyaknya irep sama dengan banyaknya kelas.** C dua v punya empat kelas, empat irep. C tiga v punya tiga kelas, tiga irep. Tabel karakter selalu persegi. *[14.7 dtk]* **[jeda 0.7 dtk]**

`39:45.9` `rules-02` Aturan dua: **jumlah kuadrat dimensi** irep sama dengan orde grup. C tiga v: satu kuadrat plus satu kuadrat plus dua kuadrat, sama dengan enam. Cocok. *[13.0 dtk]* **[jeda 0.7 dtk]**

`39:59.5` `rules-03` Dari aturan ini saja kita tahu: molekul tetrahedral bisa punya degenerasi dua atau tiga, tetapi **tidak pernah empat.** Degenerasi empat dan lima hanya dimungkinkan grup ikosahedral. *[13.6 dtk]* **[jeda 0.7 dtk]**

`40:13.8` `rules-04` Aturan tiga: baris-baris tabel **saling ortogonal.** Kalikan karakter dua irep berbeda untuk setiap operasi, jumlahkan, dan hasilnya selalu nol. *[11.4 dtk]* **[jeda 0.7 dtk]**

`40:26.0` `rules-05` Coba A satu dan A dua di C tiga v: satu kali satu, ditambah dua kali satu kali satu, ditambah tiga kali satu kali minus satu. Satu plus dua minus tiga, **nol.** *[15.2 dtk]* **[jeda 0.7 dtk]**

`40:41.9` `rules-06` Dan bila sebuah irep dikalikan dengan dirinya sendiri, hasilnya sama dengan orde grup. Sifat ortogonal inilah yang akan kita ubah menjadi **alat hitung.** *[10.2 dtk]* **[jeda 1.0 dtk]**

## 40:54 — Bab 28 · Rumus reduksi

*(buka dengan hening 1.2 dtk)*

`40:55.9` `reduce-00` Inilah alat hitung paling penting dalam teori grup: **rumus reduksi.** *[4.6 dtk]* **[jeda 0.7 dtk]**

`41:01.3` `reduce-01` Pertanyaannya: diberikan sebuah representasi tereduksi, **berapa kali** setiap irep terkandung di dalamnya? *[7.5 dtk]* **[jeda 0.7 dtk]**

`41:09.5` `reduce-02` Caranya mirip mencari komponen sebuah vektor: **proyeksikan** ke setiap irep. Karena irep saling ortogonal, proyeksi itu langsung memberi jawabannya. *[10.2 dtk]* **[jeda 0.7 dtk]**

`41:20.3` `reduce-03` Rumusnya: banyaknya irep i sama dengan **satu per orde grup,** dikali jumlah, untuk setiap kelas, dari banyaknya operasi dalam kelas, dikali karakter representasi, dikali karakter irep. *[14.2 dtk]* **[jeda 0.8 dtk]**

`41:35.3` `reduce-04` Mari pakai pada orbital satu s hidrogen amonia, yang karakternya **tiga, nol, satu.** *[7.0 dtk]* **[jeda 0.7 dtk]**

`41:43.0` `reduce-05` **Untuk A satu:** satu per enam, dikali tiga kali satu, ditambah dua kali nol, ditambah tiga kali satu kali satu. Enam per enam, satu. *[12.6 dtk]* **[jeda 0.7 dtk]**

`41:56.3` `reduce-06` **Untuk A dua:** satu per enam, dikali tiga, ditambah nol, dikurangi tiga. Nol. **Untuk E:** satu per enam, dikali dua kali tiga, ditambah nol, ditambah nol. Satu. *[15.0 dtk]* **[jeda 0.7 dtk]**

`42:12.0` `reduce-07` Hasilnya, gamma sama dengan **A satu plus E.** Periksa dimensinya: satu ditambah dua, sama dengan tiga orbital. Cocok, dan inilah blok satu kali satu dan dua kali dua yang kita lihat tadi. *[15.0 dtk]* **[jeda 1.0 dtk]**

## 42:29 — Bab 29 · Latihan reduksi: air

*(buka dengan hening 1.2 dtk)*

`42:30.8` `reduce2-00` Sekali lagi, kali ini untuk air, **supaya polanya melekat.** Basisnya dua orbital satu s hidrogen. *[7.6 dtk]* **[jeda 0.7 dtk]**

`42:39.1` `reduce2-01` Hitung yang tetap di tempat. E: keduanya tetap, **dua.** C dua: keduanya bertukar, **nol.** Sigma v x z: bertukar, nol. Sigma v aksen y z, bidang molekul: keduanya tetap, dua. *[17.4 dtk]* **[jeda 0.8 dtk]**

`42:57.3` `reduce2-02` Gamma sama dengan **dua, nol, nol, dua.** Orde grup empat, setiap kelas berisi satu operasi. *[8.1 dtk]* **[jeda 0.7 dtk]**

`43:06.1` `reduce2-03` **A satu:** seperempat kali dua ditambah dua, satu. A dua: seperempat kali dua dikurangi dua, nol. B satu: juga nol. **B dua:** seperempat kali dua ditambah dua, satu. *[16.0 dtk]* **[jeda 0.7 dtk]**

`43:22.8` `reduce2-04` Jadi kedua orbital hidrogen air terbagi menjadi **A satu dan B dua.** Kombinasi mana persisnya, akan kita temukan di bagian lima. *[10.2 dtk]* **[jeda 0.7 dtk]**

`43:33.7` `reduce2-05` Satu kebiasaan baik: selalu **cek jumlah dimensinya.** Bila tidak sama dengan banyaknya fungsi basis, pasti ada salah hitung. *[9.0 dtk]* **[jeda 1.0 dtk]**

## 43:45 — Bab 30 · Hasil kali langsung

*(buka dengan hening 1.2 dtk)*

`43:46.6` `product-00` Alat berikutnya: **hasil kali langsung.** Kita sering perlu tahu simetri hasil kali dua fungsi, misalnya dua orbital, atau orbital dikali operator. *[11.2 dtk]* **[jeda 0.7 dtk]**

`43:58.5` `product-01` Aturannya sederhana: karakter hasil kali sama dengan **hasil kali karakternya,** operasi demi operasi. *[7.5 dtk]* **[jeda 0.7 dtk]**

`44:06.7` `product-02` Di C dua v, A dua dikali B satu: satu kali satu, satu kali minus satu, minus satu kali satu, minus satu kali minus satu. Hasilnya satu, minus satu, minus satu, satu. **Itulah B dua.** *[16.4 dtk]* **[jeda 0.8 dtk]**

`44:23.9` `product-03` Di grup abelian, hasil kali dua irep berdimensi satu selalu irep lagi. Dan setiap irep dikali dirinya sendiri **menghasilkan A satu.** *[9.8 dtk]* **[jeda 0.7 dtk]**

`44:34.4` `product-04` Untuk irep berdimensi dua, hasilnya biasanya tereduksi. Di C tiga v, E dikali E punya karakter empat, satu, nol. Dengan rumus reduksi, itu **A satu plus A dua plus E.** *[14.5 dtk]* **[jeda 1.0 dtk]**

## 44:51 — Bab 31 · Teorema integral lenyap

*(buka dengan hening 1.2 dtk)*

`44:52.7` `vanish-00` Sekarang kita sampai pada hasil paling kuat dari seluruh teori ini: **teorema integral lenyap.** *[6.7 dtk]* **[jeda 0.7 dtk]**

`45:00.1` `vanish-01` Integral sebuah fungsi di seluruh ruang adalah angka. Angka tidak boleh berubah oleh operasi simetri. Jadi integral hanya bisa tidak nol bila fungsinya **simetris total,** yaitu termasuk A satu. *[14.6 dtk]* **[jeda 0.8 dtk]**

`45:15.6` `vanish-02` Bayangkan fungsi yang berganti tanda oleh sebuah cermin. Setiap bagian positif di satu sisi punya pasangan negatif di sisi lain. Jumlahnya **pasti nol.** *[11.0 dtk]* **[jeda 0.7 dtk]**

`45:27.3` `vanish-03` Untuk integral hasil kali dua fungsi, misalnya tumpang tindih dua orbital: integral itu bisa tidak nol hanya bila hasil kali langsungnya **memuat A satu.** *[11.8 dtk]* **[jeda 0.7 dtk]**

`45:39.8` `vanish-04` Dan hasil kali langsung memuat A satu hanya bila kedua fungsi termasuk **irep yang sama.** Orbital yang simetrinya berbeda tidak bertumpang tindih sama sekali. *[10.9 dtk]* **[jeda 0.7 dtk]**

`45:51.4` `vanish-05` Untuk tiga fungsi, misalnya keadaan awal, operator dipol, dan keadaan akhir, berlaku hal yang sama: hasil kali ketiganya **harus memuat A satu.** *[11.5 dtk]* **[jeda 0.7 dtk]**

`46:03.6` `vanish-06` Satu teorema ini akan menjawab **tiga pertanyaan besar** berikutnya: orbital mana yang bergabung, getaran mana yang terlihat, dan transisi mana yang diizinkan. *[11.1 dtk]* **[jeda 1.0 dtk]**

## 46:17 — Bab 32 · Kombinasi teradaptasi simetri

*(buka dengan hening 1.2 dtk)*

`46:18.5` `salc-00` Rumus reduksi memberi tahu bahwa dua orbital hidrogen air terdiri atas A satu dan B dua. Tetapi **kombinasi mana persisnya?** *[9.4 dtk]* **[jeda 0.7 dtk]**

`46:28.6` `salc-01` Kombinasi orbital yang bertransformasi persis seperti satu irep disebut kombinasi linear teradaptasi simetri, disingkat **SALC.** *[9.6 dtk]* **[jeda 0.7 dtk]**

`46:38.9` `salc-02` Untuk menemukannya, kita pakai **operator proyeksi.** Ambil satu fungsi, kenakan setiap operasi grup padanya, kalikan hasilnya dengan karakter irep, lalu jumlahkan. *[12.2 dtk]* **[jeda 0.8 dtk]**

`46:51.9` `salc-03` Mari coba pada orbital hidrogen satu, **phi satu.** E membiarkannya: phi satu. C dua menukarnya: **phi dua.** Sigma v x z: phi dua. Sigma v aksen: phi satu. *[14.9 dtk]* **[jeda 0.7 dtk]**

`47:07.5` `salc-04` Untuk A satu, karakternya semua satu. Jumlahnya dua phi satu ditambah dua phi dua. Setelah dinormalisasi: **phi satu ditambah phi dua.** *[11.6 dtk]* **[jeda 0.7 dtk]**

`47:19.8` `salc-05` Untuk B dua, karakternya satu, minus satu, minus satu, satu. Jumlahnya dua phi satu dikurangi dua phi dua: **phi satu dikurangi phi dua.** *[12.3 dtk]* **[jeda 0.7 dtk]**

`47:32.8` `salc-06` Hasilnya masuk akal. **Kombinasi jumlah** tidak berubah oleh operasi apa pun. **Kombinasi selisih** berganti tanda saat kedua hidrogen ditukar. Dan untuk A dua serta B satu, proyeksinya nol, sesuai rumus reduksi. *[15.8 dtk]* **[jeda 1.0 dtk]**

## 47:51 — Bab 33 · SALC amonia

*(buka dengan hening 1.2 dtk)*

`47:52.4` `salcnh3-00` Pada amonia, operator proyeksi memberi hasil yang **lebih kaya.** *[4.3 dtk]* **[jeda 0.7 dtk]**

`47:57.4` `salcnh3-01` Untuk **A satu:** phi satu ditambah phi dua ditambah phi tiga. Ketiga orbital sefase, seperti cincin yang berdenyut bersama. *[9.8 dtk]* **[jeda 0.7 dtk]**

`48:08.0` `salcnh3-02` Untuk E: **dua phi satu dikurangi phi dua dikurangi phi tiga.** Satu orbital besar sefase, dua yang lain berlawanan fase dengan bobot setengah. *[11.4 dtk]* **[jeda 0.7 dtk]**

`48:20.0` `salcnh3-03` Tetapi E berdimensi dua, jadi kita butuh satu fungsi lagi. Proyeksikan phi dua, dan kurangkan kombinasi tadi: hasilnya **phi dua dikurangi phi tiga,** dengan simpul melewati hidrogen satu. *[14.1 dtk]* **[jeda 0.8 dtk]**

`48:34.9` `salcnh3-04` Kedua fungsi E itu tampak berbeda, tetapi keduanya punya **energi yang sama.** Bentuknya mirip orbital p x dan p y yang diletakkan di atas segitiga hidrogen. *[11.4 dtk]* **[jeda 0.7 dtk]**

`48:47.1` `salcnh3-05` Dan memang, keduanya akan bergabung tepat dengan p x dan p y nitrogen, yang juga termasuk E. Simetri sudah **menjodohkan** mereka. *[9.7 dtk]* **[jeda 1.0 dtk]**

## 48:59 — Bab 34 · Hanya yang sesimetri bercampur

*(buka dengan hening 1.2 dtk)*

`49:00.5` `mo-00` Sekarang kita susun orbital molekul. Orbital molekul adalah kombinasi linear orbital atom, dan koefisiennya diperoleh dari **persamaan sekuler.** *[10.2 dtk]* **[jeda 0.7 dtk]**

`49:11.4` `mo-01` Bila basisnya adalah orbital atom pusat dan SALC ligan, masing-masing berlabel irep, teorema integral lenyap menjamin unsur matriks antara irep berbeda **sama dengan nol.** *[11.8 dtk]* **[jeda 0.7 dtk]**

`49:23.9` `mo-02` Akibatnya, matriks besar terpecah menjadi **blok-blok kecil,** satu blok untuk setiap irep. Setiap blok diselesaikan sendiri. *[9.1 dtk]* **[jeda 0.7 dtk]**

`49:33.8` `mo-03` Untuk air, basisnya enam fungsi: dua s, dua p x, dua p y, dua p z oksigen, ditambah dua SALC hidrogen. Dari dua puluh satu unsur matriks, **sebelas dinyatakan nol** oleh simetri tanpa dihitung. *[17.2 dtk]* **[jeda 0.8 dtk]**

`49:51.8` `mo-04` Diagonalisasi enam kali enam diganti tiga kali tiga, dua kali dua, dan satu kali satu. Untuk molekul besar bersimetri tinggi, **penghematannya luar biasa.** *[12.0 dtk]* **[jeda 1.0 dtk]**

## 50:06 — Bab 35 · Orbital molekul air

*(buka dengan hening 1.2 dtk)*

`50:07.6` `water-00` Mari bangun diagram orbital molekul air. Di kiri, orbital valensi oksigen dengan labelnya: dua s dan dua p z termasuk **a satu,** dua p x **b satu,** dua p y **b dua.** *[13.7 dtk]* **[jeda 0.7 dtk]**

`50:22.0` `water-01` Di kanan, SALC hidrogen: **a satu dan b dua.** *[4.4 dtk]* **[jeda 0.7 dtk]**

`50:27.1` `water-02` **Blok a satu** berisi tiga fungsi, menghasilkan tiga orbital molekul. **Blok b dua** berisi dua fungsi: satu ikatan, satu antiikatan. *[10.8 dtk]* **[jeda 0.7 dtk]**

`50:38.6` `water-03` Blok b satu hanya berisi satu fungsi: dua p x oksigen, yang tegak lurus bidang molekul. Tidak ada pasangannya, jadi ia **tetap tak mengikat.** *[11.0 dtk]* **[jeda 0.7 dtk]**

`50:50.2` `water-04` Delapan elektron valensi mengisi dua a satu, satu b dua, tiga a satu, dan satu b satu. Simetri meramalkan **empat tingkat terisi** yang berbeda. *[11.7 dtk]* **[jeda 0.7 dtk]**

`51:02.6` `water-05` Spektrum fotoelektron air memperlihatkan **tepat empat pita valensi:** dua belas koma enam, empat belas koma tujuh, delapan belas koma lima, dan tiga puluh dua koma dua elektronvolt. *[12.7 dtk]* **[jeda 0.8 dtk]**

`51:16.1` `water-06` Perhatikan dua pasangan elektron bebas air. Gambar telinga kelinci di kimia dasar membuatnya setara. Diagram simetri justru memberi **dua orbital berbeda,** satu b satu dan tiga a satu, terpisah dua koma satu elektronvolt. *[17.2 dtk]* **[jeda 0.8 dtk]**

`51:34.1` `water-07` Keduanya sebenarnya tidak bertentangan: campuran dua orbital itu menghasilkan telinga kelinci. Tetapi untuk spektroskopi, **orbital berlabel simetrilah** yang cocok dengan pengukuran. *[12.2 dtk]* **[jeda 1.0 dtk]**

## 51:49 — Bab 36 · Amonia dan metana

*(buka dengan hening 1.2 dtk)*

`51:50.1` `nh3ch4-00` Cara yang sama untuk amonia. Orbital valensi nitrogen: dua s dan dua p z termasuk a satu, pasangan dua p x dan dua p y termasuk e. SALC hidrogen: **a satu ditambah e.** *[15.0 dtk]* **[jeda 0.7 dtk]**

`52:05.9` `nh3ch4-01` Konfigurasinya dua a satu kuadrat, satu e pangkat empat, tiga a satu kuadrat. Orbital tiga a satu, yang terutama berasal dari dua p z nitrogen, adalah **pasangan elektron bebas** amonia. *[15.2 dtk]* **[jeda 0.7 dtk]**

`52:21.8` `nh3ch4-02` Ramalannya: **tiga pita fotoelektron,** yang tengah berdegenerasi dua. Teramati sekitar sepuluh koma sembilan, enam belas, dan dua puluh tujuh elektronvolt. *[12.0 dtk]* **[jeda 0.8 dtk]**

`52:34.6` `nh3ch4-03` Metana lebih mengejutkan. Di T d, dua s karbon termasuk a satu, dan ketiga orbital dua p karbon termasuk t dua. SALC empat hidrogen ternyata juga **a satu ditambah t dua.** *[14.1 dtk]* **[jeda 0.7 dtk]**

`52:49.4` `nh3ch4-04` Jadi delapan elektron valensi metana mengisi **dua tingkat energi, bukan satu:** satu tingkat a satu dan satu tingkat t dua berdegenerasi tiga. *[10.7 dtk]* **[jeda 0.7 dtk]**

`53:00.8` `nh3ch4-05` Padahal kita sering membayangkan empat ikatan C H yang identik, yang mestinya memberi satu pita. Spektrum fotoelektron metana menjawab: **dua pita,** sekitar empat belas dan dua puluh tiga elektronvolt, dengan perbandingan intensitas kira-kira tiga banding satu. *[18.3 dtk]* **[jeda 0.8 dtk]**

`53:19.9` `nh3ch4-06` Inilah bukti eksperimen paling langsung bahwa orbital molekul dengan label simetrinya **bukan sekadar alat hitung.** *[7.5 dtk]* **[jeda 1.0 dtk]**

## 53:30 — Bab 37 · Dari tiga N koordinat ke mode normal

*(buka dengan hening 1.2 dtk)*

`53:31.2` `modes-00` Sekarang kita kembali ke teka-teki pembuka: getaran. Molekul dengan N atom punya **tiga N koordinat,** tiga untuk setiap atom. *[9.6 dtk]* **[jeda 0.7 dtk]**

`53:41.5` `modes-01` Tiga di antaranya adalah translasi seluruh molekul. Tiga lagi adalah rotasi, atau dua untuk molekul linear. Sisanya, **tiga N dikurangi enam,** adalah getaran. *[13.0 dtk]* **[jeda 0.7 dtk]**

`53:55.3` `modes-02` Air punya tiga atom, sembilan koordinat, dan **tiga mode getaran:** regangan simetris, tekukan, dan regangan asimetris. *[9.3 dtk]* **[jeda 0.7 dtk]**

`54:05.2` `modes-03` Setiap mode normal adalah gerakan di mana semua atom bergetar dengan frekuensi yang sama dan fase yang terkunci. Dan **setiap mode termasuk satu irep** grup titik. *[12.0 dtk]* **[jeda 0.8 dtk]**

`54:18.0` `modes-04` Regangan simetris dan tekukan tidak berubah oleh operasi apa pun di C dua v: keduanya **a satu.** Regangan asimetris berganti tanda saat kedua hidrogen ditukar: **b dua.** *[13.5 dtk]* **[jeda 0.7 dtk]**

`54:32.3` `modes-05` Untuk molekul kecil, kita bisa menebak seperti ini. Untuk molekul besar, kita butuh **cara sistematis.** Dan cara itu adalah rumus reduksi pada basis tiga N koordinat. *[12.5 dtk]* **[jeda 1.0 dtk]**

## 54:47 — Bab 38 · Karakter gamma tiga N

*(buka dengan hening 1.2 dtk)*

`54:48.5` `gamma3n-00` Pasang **tiga panah x, y, z** pada setiap atom. Itulah basis tiga N kita. Sekarang hitung karakternya untuk setiap operasi. *[9.8 dtk]* **[jeda 0.7 dtk]**

`54:59.0` `gamma3n-01` Kuncinya: atom yang berpindah tempat tidak menyumbang apa-apa ke teras. **Hanya atom yang tetap** di tempat yang menyumbang. *[8.4 dtk]* **[jeda 0.7 dtk]**

`55:08.1` `gamma3n-02` Dan setiap atom yang tetap menyumbang teras matriks tiga kali tiga dari operasi itu. Masih ingat? **Satu plus dua cos theta** untuk putaran. *[9.9 dtk]* **[jeda 0.7 dtk]**

`55:18.7` `gamma3n-03` Jadi **sumbangan per atom:** E tiga, C dua minus satu, C tiga nol, sigma satu, i minus tiga, S empat minus satu. Rumusnya: karakter sama dengan banyaknya atom tetap dikali sumbangan per atom. *[17.0 dtk]* **[jeda 0.8 dtk]**

`55:36.6` `gamma3n-04` Untuk air: E membiarkan tiga atom, karakternya tiga kali tiga, **sembilan.** C dua membiarkan oksigen saja, satu kali **minus satu,** minus satu. *[11.8 dtk]* **[jeda 0.7 dtk]**

`55:49.0` `gamma3n-05` Sigma v x z juga hanya oksigen: satu. Sigma v aksen y z, bidang molekul, membiarkan ketiga atom: tiga. Gamma tiga N sama dengan **sembilan, minus satu, satu, tiga.** *[15.2 dtk]* **[jeda 0.7 dtk]**

`56:04.9` `gamma3n-06` Reduksi memberi **tiga A satu, satu A dua, dua B satu, dan tiga B dua.** Jumlah dimensinya sembilan, cocok. *[9.0 dtk]* **[jeda 0.7 dtk]**

`56:14.7` `gamma3n-07` Kurangkan translasi, yang mengikuti x, y, z: A satu, B satu, B dua. Kurangkan rotasi, yang mengikuti R x, R y, R z: B dua, B satu, A dua. Sisanya, gamma getaran sama dengan **dua A satu ditambah B dua.** Persis tebakan kita. *[21.6 dtk]* **[jeda 1.0 dtk]**

## 56:38 — Bab 39 · Aturan seleksi IR dan Raman

*(buka dengan hening 1.2 dtk)*

`56:40.1` `irraman-00` **Mode mana yang terlihat** di spektrum? Teorema integral lenyap menjawabnya. *[4.6 dtk]* **[jeda 0.7 dtk]**

`56:45.4` `irraman-01` Sebuah mode **aktif inframerah** bila getarannya mengubah momen dipol. Secara simetri: hasil kali keadaan dasar, operator dipol, dan keadaan tereksitasi harus memuat A satu. *[13.4 dtk]* **[jeda 0.7 dtk]**

`56:59.5` `irraman-02` Keadaan dasar getaran simetris total, dan operator dipol bertransformasi seperti x, y, atau z. Jadi aturannya ringkas: mode aktif IR bila irepnya sama dengan **irep x, y, atau z.** *[16.2 dtk]* **[jeda 0.8 dtk]**

`57:16.5` `irraman-03` Hamburan Raman bergantung pada perubahan polarisabilitas, yang bertransformasi seperti **fungsi kuadrat.** Mode aktif Raman bila irepnya sama dengan irep x kuadrat, x y, dan sejenisnya. *[13.8 dtk]* **[jeda 0.7 dtk]**

`57:31.0` `irraman-04` Itulah gunanya **dua kolom terakhir** tabel karakter. Cukup lihat kolomnya, dan kita tahu mode mana yang terlihat. *[7.5 dtk]* **[jeda 0.7 dtk]**

`57:39.2` `irraman-05` Untuk air, a satu berisi z dan x kuadrat, b dua berisi y dan y z. Ketiga mode **aktif IR sekaligus aktif Raman:** tiga pita di masing-masing spektrum. *[13.5 dtk]* **[jeda 1.0 dtk]**

## 57:55 — Bab 40 · Aturan saling meniadakan

*(buka dengan hening 1.2 dtk)*

`57:56.5` `exclusion-00` Karbon dioksida memberi pelajaran yang berbeda. Molekulnya linear dengan pusat inversi: **D tak hingga h.** *[8.1 dtk]* **[jeda 0.7 dtk]**

`58:05.3` `exclusion-01` **Empat mode getarannya:** regangan simetris, dua tekukan yang berdegenerasi, dan regangan asimetris. *[8.2 dtk]* **[jeda 0.7 dtk]**

`58:14.2` `exclusion-02` Regangan simetris tidak mengubah dipol, karena molekul tetap simetris. Tidak aktif IR. Tetapi ia mengubah polarisabilitas: **aktif Raman.** *[11.4 dtk]* **[jeda 0.7 dtk]**

`58:26.2` `exclusion-03` Tekukan dan regangan asimetris sebaliknya: keduanya mengubah dipol, **aktif IR,** di enam ratus enam puluh tujuh dan dua ribu tiga ratus empat puluh sembilan per sentimeter. Tetapi tidak aktif Raman. *[14.3 dtk]* **[jeda 0.8 dtk]**

`58:41.3` `exclusion-04` Ini bukan kebetulan. Pada molekul berpusat inversi, x, y, z semuanya **ganjil** terhadap inversi, sedangkan fungsi kuadrat semuanya **genap.** *[11.4 dtk]* **[jeda 0.7 dtk]**

`58:53.5` `exclusion-05` Jadi tidak ada mode yang bisa aktif IR sekaligus aktif Raman. Inilah **aturan saling meniadakan:** pada molekul sentrosimetris, mode aktif IR tidak aktif Raman, dan sebaliknya. *[13.8 dtk]* **[jeda 0.8 dtk]**

`59:08.1` `exclusion-06` Aturan ini berguna sebagai **uji bentuk:** bila sebuah molekul punya pita yang muncul di IR dan Raman sekaligus, molekul itu pasti tidak punya pusat inversi. *[11.2 dtk]* **[jeda 1.0 dtk]**

## 59:21 — Bab 41 · Jawaban teka-teki C enam puluh

*(buka dengan hening 1.2 dtk)*

`59:23.1` `c60-00` Kita siap menjawab teka-teki pembuka. Mulai dari metana sebagai **pemanasan.** *[5.3 dtk]* **[jeda 0.7 dtk]**

`59:29.1` `c60-01` Gamma tiga N metana direduksi menjadi A satu, E, T satu, dan tiga T dua. Setelah translasi dan rotasi dikurangi, getarannya **A satu ditambah E ditambah dua T dua:** sembilan mode. *[15.4 dtk]* **[jeda 0.8 dtk]**

`59:45.3` `c60-02` Di T d, x, y, z termasuk T dua. Jadi hanya **dua pita IR.** Fungsi kuadrat termasuk A satu, E, dan T dua: empat pita Raman. Sembilan mode, dua pita IR. *[15.6 dtk]* **[jeda 0.7 dtk]**

`60:01.6` `c60-03` Sekarang C enam puluh, grup I h berorde seratus dua puluh. Setiap operasi selain E dan bidang cermin memindahkan semua atom, sehingga karakternya **hampir semua nol.** Perhitungannya ternyata ringkas. *[15.2 dtk]* **[jeda 0.8 dtk]**

`60:17.6` `c60-04` Dari seratus tujuh puluh empat mode, empat termasuk **T satu u,** satu-satunya irep yang memuat x, y, z. Hanya empat itu yang aktif IR. *[10.8 dtk]* **[jeda 0.7 dtk]**

`60:29.1` `c60-05` Empat pita yang teramati di lima ratus dua puluh tujuh, lima ratus tujuh puluh tujuh, seribu seratus delapan puluh tiga, dan seribu empat ratus dua puluh sembilan per sentimeter, **cocok tepat dengan ramalan.** *[13.5 dtk]* **[jeda 0.8 dtk]**

`60:43.5` `c60-06` Spektrum Raman juga cocok: dua A g dan delapan H g, **sepuluh pita.** Kesesuaian ini menjadi salah satu bukti terkuat bahwa C enam puluh benar-benar berbentuk bola sepak, tanpa satu pun tetapan gaya. *[15.5 dtk]* **[jeda 1.0 dtk]**

## 61:01 — Bab 42 · Aturan seleksi elektronik

*(buka dengan hening 1.2 dtk)*

`61:02.8` `electronic-00` Teorema yang sama berlaku untuk **transisi elektronik,** yang menentukan warna dan spektrum ultraviolet tampak. *[7.3 dtk]* **[jeda 0.7 dtk]**

`61:10.8` `electronic-01` Transisi dari keadaan awal ke keadaan akhir diizinkan bila hasil kali irep keadaan awal, irep x, y, atau z, dan irep keadaan akhir **memuat A satu.** *[12.4 dtk]* **[jeda 0.7 dtk]**

`61:23.9` `electronic-02` Lebih dari itu, simetri juga memberi tahu **arah polarisasinya.** Bila hanya z yang memenuhi syarat, transisi hanya menyerap cahaya yang terpolarisasi sepanjang z. *[11.4 dtk]* **[jeda 0.7 dtk]**

`61:36.0` `electronic-03` Pada molekul sentrosimetris, ada versi sederhana yang terkenal: **aturan Laporte.** Operator dipol bersifat u, jadi transisi hanya diizinkan antara keadaan g dan u. Transisi g ke g atau u ke u terlarang. *[16.9 dtk]* **[jeda 0.8 dtk]**

`61:53.7` `electronic-04` Orbital d bersifat g. Pada kompleks oktahedral yang punya pusat inversi, transisi d ke d terlarang Laporte. Larutan heksaakuokobalt dua plus berwarna **merah muda pucat,** koefisien ekstingsinya hanya sekitar lima. *[16.8 dtk]* **[jeda 0.8 dtk]**

`62:11.3` `electronic-05` Tetraklorokobaltat, yang tetrahedral, tidak punya pusat inversi. Orbital d bisa bercampur dengan orbital p, transisinya sebagian diizinkan, dan larutannya **biru pekat,** sekitar seratus dua puluh kali lebih intens. *[16.5 dtk]* **[jeda 0.8 dtk]**

`62:28.6` `electronic-06` Lalu mengapa kompleks oktahedral tetap sedikit berwarna? Karena molekul bergetar. Getaran bersimetri u sesaat merusak pusat inversi, dan meminjamkan sedikit intensitas. Ini disebut **kopling vibronik.** *[15.3 dtk]* **[jeda 1.0 dtk]**

## 62:46 — Bab 43 · Syarat simetri kiralitas

*(buka dengan hening 1.2 dtk)*

`62:47.6` `chiral-00` Bagian terakhir kita: kiralitas. Molekul kiral adalah molekul yang **tidak bisa ditumpuk** tepat di atas bayangan cerminnya, seperti tangan kiri dan tangan kanan. *[11.2 dtk]* **[jeda 0.7 dtk]**

`62:59.5` `chiral-01` Dalam bahasa simetri, syaratnya bisa dinyatakan dengan tepat: molekul kiral bila dan hanya bila ia **tidak punya putaran tak wajar** S n sama sekali. *[11.4 dtk]* **[jeda 0.8 dtk]**

`63:11.7` `chiral-02` Ingat, bidang cermin adalah **S satu** dan pusat inversi adalah **S dua.** Jadi molekul kiral tidak punya bidang cermin, tidak punya pusat inversi, dan tidak punya S n lain. *[13.4 dtk]* **[jeda 0.7 dtk]**

`63:25.8` `chiral-03` Mengapa? Operasi tak wajar mengubah molekul menjadi **bayangan cerminnya.** Bila operasi tak wajar itu juga operasi simetri, bayangan cermin tidak bisa dibedakan dari aslinya. *[12.4 dtk]* **[jeda 0.7 dtk]**

`63:38.9` `chiral-04` Akibatnya, hanya grup **C n dan D n,** termasuk C satu, yang kiral. Grup yang lain semuanya memuat operasi tak wajar. *[9.8 dtk]* **[jeda 0.7 dtk]**

`63:49.4` `chiral-05` **Kesalahan umum:** menganggap kiralitas selalu butuh atom karbon asimetris. Metana yang terdistorsi tetap akiral karena sumbu S empatnya, dan alena tersubstitusi bisa kiral tanpa satu pun karbon asimetris. *[15.6 dtk]* **[jeda 0.8 dtk]**

`64:05.8` `chiral-06` Kompleks trisetilenadiamina kobalt, grup D tiga, juga kiral: bentuknya seperti **baling-baling** yang berputar ke kiri atau ke kanan. *[9.4 dtk]* **[jeda 1.0 dtk]**

## 64:17 — Bab 44 · Dua bayangan cermin

*(buka dengan hening 1.2 dtk)*

`64:19.0` `carvone-00` Contoh yang paling akrab di hidung kita: **karvon.** *[3.2 dtk]* **[jeda 0.7 dtk]**

`64:22.9` `carvone-01` Kedua bentuk karvon tersusun dari atom yang sama dengan ikatan yang sama persis. Keduanya **bayangan cermin** satu sama lain. *[8.6 dtk]* **[jeda 0.7 dtk]**

`64:32.2` `carvone-02` Bentuk R berbau **daun mint.** Bentuk S berbau **jintan.** Sifat fisis keduanya, seperti titik didih, persis sama. *[9.7 dtk]* **[jeda 0.7 dtk]**

`64:42.6` `carvone-03` Hidung kita membedakannya karena reseptor penciuman tersusun dari protein, dan **protein juga kiral.** Interaksi dua benda kiral bergantung pada pasangan tangannya. *[11.7 dtk]* **[jeda 0.7 dtk]**

`64:55.0` `carvone-04` Satu-satunya sifat fisis yang membedakan kedua bentuk itu tanpa bantuan benda kiral lain adalah interaksinya dengan **cahaya terpolarisasi.** *[9.6 dtk]* **[jeda 1.0 dtk]**

## 65:07 — Bab 45 · Aktivitas optik

*(buka dengan hening 1.2 dtk)*

`65:08.4` `optical-00` Cahaya terpolarisasi linear bisa dipandang sebagai jumlah **dua gelombang terpolarisasi melingkar,** putar kiri dan putar kanan, dengan amplitudo sama. *[10.2 dtk]* **[jeda 0.7 dtk]**

`65:19.3` `optical-01` Molekul kiral berinteraksi berbeda dengan keduanya. **Indeks biasnya berbeda,** sehingga kedua komponen merambat dengan laju berbeda. *[9.4 dtk]* **[jeda 0.7 dtk]**

`65:29.5` `optical-02` Akibatnya, setelah melewati larutan, salah satu komponen tertinggal sedikit, dan bidang polarisasi resultannya berputar. Inilah **rotasi optik.** *[11.0 dtk]* **[jeda 0.7 dtk]**

`65:41.1` `optical-03` Molekul akiral **tidak bisa melakukannya.** Operasi tak wajar menukar putar kiri dengan putar kanan, jadi molekul yang memilikinya harus memperlakukan keduanya sama. *[11.8 dtk]* **[jeda 0.7 dtk]**

`65:53.7` `optical-04` Kedua enantiomer memutar bidang polarisasi dengan sudut yang sama besar tetapi arah berlawanan. Campuran sama banyak, yang disebut **rasemat,** tidak memutar sama sekali. *[12.2 dtk]* **[jeda 0.7 dtk]**

`66:06.6` `optical-05` Besarnya putaran dinormalisasi menjadi **rotasi jenis:** sudut terukur dibagi panjang sel dan konsentrasi. Rotasi jenis adalah ciri khas setiap senyawa kiral. *[12.0 dtk]* **[jeda 0.7 dtk]**

`66:19.3` `optical-06` Dari situ kita bisa menghitung **kelebihan enantiomer:** rotasi jenis sampel dibagi rotasi jenis enantiomer murni, dikali seratus persen. Sampel yang memutar setengah dari nilai murni punya kelebihan enantiomer lima puluh persen. *[16.3 dtk]* **[jeda 1.0 dtk]**

## 66:38 — Bab 46 · Merangkai semuanya

*(buka dengan hening 1.0 dtk)*

`66:39.2` `recap-00` Mari tarik **benang merah** seluruh perjalanan ini. *[3.0 dtk]* **[jeda 0.7 dtk]**

`66:42.9` `recap-01` Kita mulai dari **lima operasi simetri,** dan belajar menuliskannya sebagai matriks dengan determinan dan teras. *[8.2 dtk]* **[jeda 0.7 dtk]**

`66:51.7` `recap-02` Himpunan operasi itu membentuk **grup titik,** yang bisa ditentukan dengan diagram alir, dan langsung meramal kepolaran. *[8.2 dtk]* **[jeda 0.7 dtk]**

`67:00.7` `recap-03` Grup bertindak pada orbital melalui representasi. Representasi dipecah menjadi irep dengan **rumus reduksi,** memakai tabel karakter. *[10.0 dtk]* **[jeda 0.7 dtk]**

`67:11.4` `recap-04` **Teorema integral lenyap** mengubah label irep menjadi ramalan: orbital mana yang bergabung, mode mana yang aktif IR dan Raman, transisi mana yang diizinkan. *[11.2 dtk]* **[jeda 0.7 dtk]**

`67:23.3` `recap-05` Dan ketiadaan operasi tak wajar menentukan **kiralitas** serta aktivitas optik. *[5.4 dtk]* **[jeda 0.7 dtk]**

`67:29.4` `recap-06` **Rantai penalarannya selalu sama:** bentuk molekul, lalu grup titik, lalu tabel karakter, lalu label, lalu sifat yang bisa diukur. Semuanya sebelum persamaan Schrödinger diselesaikan. *[13.8 dtk]* **[jeda 0.8 dtk]**

`67:44.1` `recap-07` Di pertemuan berikutnya, label-label simetri ini akan menjadi bahasa sehari-hari kita untuk membaca **spektroskopi molekul.** *[8.2 dtk]* **[jeda 1.0 dtk]**

## 67:55 — Penutup

*(tanpa narasi · 15.0 dtk · musik saja)*
