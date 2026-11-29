# Konteks repo (untuk asisten AI)

- Video **"Bahasa Simetri" — Kimia Kuantum: Simetri Molekul & Grup Titik** (S1 Kimia UNESA, RPS pertemuan 12–13) milik **Yayan** (Septian Anugrah). Mesin disalin dari `video-orbital-poliatomik` (vbC: molekul 3D berputar; moA–D/poA–D: diagram MO). Sebelumnya: MO poliatomik & Hückel. Berikutnya: spektroskopi molekul. Aturan umum & pelajaran teknis: repo `septiananugrah-ship-it/science-intro` → `CLAUDE.md`.
- Gaya seri kuantum Yayan: panggung gelap, aksen **emas–sian**, font Outfit + Source Serif 4 + JetBrains Mono, subtitle kata-per-kata. Tanpa nama di video (aturan video kuantum).
- **Versi lengkap (rombak Nov 2026)**: pengguna minta *full materi* dari dasar sampai pendalaman, tiap subbab dibahas mendalam & tidak tergesa, tanpa selingan "dunia nyata", durasi ±1 jam, tanpa glitch. Kerangka = buku Kimia Kuantum Bab 10 (repo Buku, `kimia-kuantum/bab10`), subbab 10.1–10.11. 50 adegan, 7 bagian (`PARTS` di ChapterHeading): 1 operasi simetri · 2 grup titik · 3 struktur grup & representasi · 4 tabel karakter · 5 SALC & OM · 6 getaran & transisi · 7 kiralitas.
- Benang merah: **teka-teki C₆₀** (174 mode, hanya 4 pita IR) di pembuka → dijawab di adegan `c60` (4 T₁u, Raman 2A_g + 8H_g). Karvon mint/jintan muncul di bagian 7 (`carvone`).
- Gaya mengajar: setiap baris narasi punya perubahan visual yang menyertainya (langkah hitung muncul bertahap, angka dicocokkan dengan sumbernya, molekul 3D berputar pelan dan operasi dianimasikan sungguhan). Contoh dihitung sampai selesai di layar (tabel, reduksi, matriks).
- **Kode warna**: sumbu putar Cₙ = emas `C.gold` (panah putar), bidang cermin σ = sian `C.cyan` transparan, pusat inversi i = merah muda `C.pink` (titik + garis putus melalui pusat), putaran tak wajar Sₙ = ungu `C.violet`, karakter +1 = mint `C.mint`, −1 = merah `C.red`, 0 = abu `C.muted`; matriks/representasi = biru `C.blue`; irep hasil reduksi = kapsul mint; fase orbital + emas / − ungu; OM ikatan sian, antiikatan merah, tak mengikat abu; aktif IR = jingga `C.amber`, aktif Raman = sian, terlarang = merah; atom CPK (O merah, N biru, C abu, H putih, F hijau, B merah muda, S kuning). Molekul selalu 3D berputar pelan; operasi simetri dianimasikan sungguhan (atom berpindah lalu tampak sama, dengan atom diberi nomor kecil agar perpindahan terlihat).
- Diagram MO: dua kolom orbital atom di kiri/kanan, MO di tengah, garis putus-putus penghubung, elektron sebagai panah ↑↓ yang diisi bergiliran (Aufbau, Pauli, Hund); energi kualitatif (tidak berskala).
- **Semua adegan harus terus bergerak** (elektron di kotak orbital, vektor L/S berpresesi, tabel mikrostatus yang terkelupas, garis spektrum menyala).
- **Claude tidak menjalankan workflow GitHub Actions.** Setelah merge ke `main`, minta pengguna menekan *Run workflow*.
- Narasi menyusul. Selalu sediakan versi tanpa narasi.

## Aturan konten & tata letak
- Rumus/simbol term utama ≥ 56 px (`Formula`), satu kartu per momen; zona subtitle (bawah 180 px) bebas; margin ≥ 80 px. Komponen HTML di luar `<Stage>`.
- Rumus kimia & hibrida ditulis dengan subskrip/superskrip benar (H₂, sp³; `Sup`/`Sub` di HTML, `tspan baselineShift` di SVG). Orbital 3D digambar dengan proyeksi sederhana dan rotasi pelan. Angka dicek di `naskah/AUDIT.md`.
- Teks TTS terpisah dari subtitle (`tts:` per baris; huruf tunggal dieja di `src/tts.ts`).
- Kemulusan: `EASE` lembut, fade keluar `EASE_IN_OUT`; tanpa ganti berdasarkan ambang (silang-pudar); tanpa CSS blur; tanpa filter pada garis lurus.

## QA
- `CHROME_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node scripts/qa-lines.mjs out/x <adegan...>` lalu `python3 scripts/contact.py out/x out/x-s 9`.
- `npm run check` (cek kata `wordOf`), uji kemulusan `node scripts/qa-film.mjs out/a.mp4 0 99999 0.25` lalu `python3 scripts/qa-glitch.py out/a.mp4 0`.
