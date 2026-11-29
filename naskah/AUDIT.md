# Audit angka & istilah — *Bahasa Simetri* versi lengkap (Simetri Molekul & Teori Grup, RPS pertemuan 12–13)

Kerangka materi: buku *Kimia Kuantum* (repo Buku) Bab 10, subbab 10.1–10.11. Sumber pendukung: Atkins & de Paula; Cotton, *Chemical Applications of Group Theory*; Harris & Bertolucci, *Symmetry and Spectroscopy*; Housecroft & Sharpe; CRC Handbook (momen dipol); NIST CCCBDB (getaran); Krätschmer et al., *Nature* 347 (1990) 354.

Semua reduksi representasi di bawah dihitung ulang dengan Python (skrip `cek.py` di scratchpad sesi; hasil disalin di kolom Klaim).

| Adegan | Klaim | Dicek | Sumber |
|---|---|---|---|
| hook, c60 | C₆₀ (Krätschmer & Huffman 1990); 3·60 − 6 = 174 mode; IR hanya 4 pita: 527, 577, 1183, 1429 cm⁻¹ (4 T₁u); Raman 10 pita (2 A_g + 8 H_g) | ✓ | Krätschmer et al. 1990; buku Bab 10 Contoh 10.48 |
| why | [Ĥ, R̂] = 0 → fungsi eigen bersama → label simetri; 4 kegunaan (degenerasi, integral lenyap, aturan seleksi, blok) | ✓ | buku 10.1 |
| element | Operasi vs unsur; NH₃: satu sumbu C₃ → dua operasi (C₃, C₃²); 5 jenis operasi E, Cₙ, σ, i, Sₙ | ✓ | buku 10.1 |
| rotation | Cₙ = 360°/n; H₂O C₂, NH₃ C₃, benzena C₆; Cₙⁿ = E; C₆² = C₃, C₆³ = C₂; sumbu utama = z; putaran berlawanan jarum jam dari ujung +z | ✓ | buku 10.1 |
| mirror | σh ⊥ sumbu utama (BF₃ bidang molekul); σv memuat sumbu (H₂O dua σv, berbeda fisis); σd membagi sudut antara dua C₂ ⊥; σ² = E | ✓ | buku 10.1 |
| inversion | i: (x,y,z) → (−x,−y,−z); sentrosimetris: CO₂, benzena, etilena, SF₆; bukan: H₂O, NH₃, CH₄; i² = E; asal label g/u | ✓ | buku 10.1 |
| improper | Sₙ = Cₙ lalu σh; CH₄ di sudut kubus berselang-seling (1,1,1), (−1,−1,1), (1,−1,−1), (−1,1,−1): C₄(z) bukan, σh(xy) bukan, S₄ ya; S₁ = σ, S₂ = i | ✓ | buku Contoh 10.3 |
| powers | S₄² = C₂, S₄³ = S₄⁻¹, S₄⁴ = E; n genap: Sₙⁿ = E; n ganjil: Sₙⁿ = σh (Sₙ ganjil ⇒ Cₙ dan σh terpisah) | ✓ | buku Contoh 10.4 |
| matrix | x′ = x cosθ − y sinθ, y′ = x sinθ + y cosθ; σ(xy) = diag(1,1,−1); i = −I; det +1 sejati / −1 tak sejati; Tr C(θ) = 1 + 2cosθ, Tr S(θ) = −1 + 2cosθ | ✓ | buku pers. 10.2–10.3 |
| count | H₂O 4 operasi; NH₃ 6; CH₄ 1 + 8 + 3 + 6 + 6 = 24 (T_d); orde h | ✓ | buku Contoh 10.1–10.3 |
| pointgroup | C₁ (CHFClBr), C_s (HOCl), C_i, C_n (H₂O₂ C₂), C_nv (H₂O C₂v, NH₃ C₃v), C_nh (trans-N₂F₂ C₂h); lambang Schoenflies | ✓ | buku tabel 10.2 |
| families | D_n ([Co(en)₃]³⁺ D₃); D_nh (BF₃ D₃h, [PtCl₄]²⁻ D₄h, benzena D₆h); D_nd (alena D₂d, etana bersilang D₃d); D∞h (CO₂), C∞v (HCl); T_d 24 (CH₄), O_h 48 (SF₆), I_h 120 (C₆₀) | ✓ | buku tabel 10.2 |
| flowchart | Urutan: linear? → ≥ 2 Cₙ (n ≥ 3)? → ada Cₙ? → n C₂ ⊥? → σh / nσd / tanpa → D_nh / D_nd / D_n; tanpa C₂ ⊥: σh / nσv / S₂ₙ / tanpa → C_nh / C_nv / S₂ₙ / C_n | ✓ | buku 10.2 (diagram alir) |
| flowdemo | CH₂Cl₂ C₂v; CHCl₃ C₃v; PCl₅ D₃h; trans-N₂F₂ C₂h (i = σh·C₂); H₂O₂ C₂; cis-N₂F₂ C₂v | ✓ | buku Contoh 10.6 |
| geometry3d | H₂O₂ sudut dihedral ≈ 112° → C₂; sikloheksana kursi D₃d; alena D₂d (C₂ ⊥ pada 45°, 2σd, S₄ tersembunyi) | ✓ | buku Awas 10.2, Contoh 10.7 |
| dipole | μ pada setiap Cₙ dan σ; dua sumbu tak berimpit / σh / i → μ = 0; polar hanya C₁, C_s, C_n, C_nv | ✓ | buku 10.2 |
| polar | SF₄ C₂v polar (0,63 D); XeF₄ D₄h nonpolar; cis-C₂H₂Cl₂ C₂v 1,90 D; trans C₂h 0; PhCl 1,69 D; resultan 2μcos(φ/2): orto 2,93, meta 1,69, para 0 D; terukur 2,50 / 1,72 / 0 D; orto meleset ≈ 17 % | ✓ | buku Contoh 10.9–10.10; CRC |
| axioms | 4 syarat grup: tertutup, identitas, invers, asosiatif; komutatif tidak disyaratkan; AB = B dulu lalu A | ✓ | buku 10.3 |
| multtable | Tabel C₂v; σv(xz)·C₂ = σv′(yz) [(x,y,z) → (−x,−y,z) → (−x,y,z)]; tiap operasi tepat sekali per baris/kolom; abelian | ✓ | buku 10.3 |
| c3v | C₃v tidak komutatif: σv·C₃ ≠ C₃·σv (hasilnya dua σv berbeda) | ✓ | buku 10.3 |
| classes | Subgrup {E, C₃, C₃²}; Lagrange (orde subgrup membagi 6: 1, 2, 3, 6); T_d → C₃v saat substitusi; kelas B = X⁻¹AX; C₃v: {E}, {C₃, C₃²}, {3σv} | ✓ | buku 10.3 |
| rep | Basis (x,y,z) di C₂v: C₂ = diag(−1,−1,1), σv(xz) = diag(1,−1,1), σv′(yz) = diag(−1,1,1); matriks mengikuti tabel perkalian; p_z: 1,1,1,1; p_x: 1,−1,1,−1; p_y: 1,−1,−1,1 | ✓ | buku 10.4 |
| reducible | (x,y,z) C₂v diagonal → tereduksi; NH₃ 3 × H 1s → blok 1×1 + 2×2; irep; dimensi = degenerasi | ✓ | buku 10.4 |
| character | χ = teras, tak bergantung basis; sekelas → χ sama; NH₃ H 1s: χ = 3, 0, 1 | ✓ | buku 10.5 |
| table | Tabel C₂v (molekul di bidang yz): A₁ 1,1,1,1 (z; x², y², z²); A₂ 1,1,−1,−1 (R_z; xy); B₁ 1,−1,1,−1 (x, R_y; xz); B₂ 1,−1,−1,1 (y, R_x; yz) | ✓ | Cotton; buku 10.5 |
| mulliken | A/B (simetris/antisimetris thd Cₙ); E, T (dim 2, 3); G, H (dim 4, 5 di I_h); indeks 1/2 (C₂ ⊥ atau σv); g/u (i); ′/″ (σh); huruf kecil untuk orbital | ✓ | buku 10.5 |
| c3vtable | Tabel C₃v: A₁ 1,1,1 (z); A₂ 1,1,−1 (R_z); E 2,−1,0 ((x,y)); χ_E(C₃) = 2cos120° = −1; χ_E(σv) = 1 + (−1) = 0 | ✓ | Cotton |
| rules | #irep = #kelas; Σd² = h (C₃v: 1 + 1 + 4 = 6); T_d maks. degenerasi 3; degenerasi 4–5 hanya I_h; ortogonalitas baris (A₁·A₂ di C₃v: 1 + 2 − 3 = 0); Σχ² = h | ✓ | buku 10.5 |
| reduce | nᵢ = (1/h) Σ_kelas g χ(R) χᵢ(R); NH₃ H 1s (3,0,1) → A₁ + E | ✓ (Python) | buku 10.6 |
| reduce2 | H₂O H 1s: (2,0,0,2) → A₁ + B₂ | ✓ (Python) | buku 10.6 |
| product | χ(Γa×Γb) = χa·χb; C₂v A₂ × B₁ = B₂; Γ×Γ ⊃ A₁ (abelian: = A₁); C₃v E × E: (4,1,0) → A₁ + A₂ + E | ✓ (Python) | buku 10.6 |
| vanish | ∫f dτ ≠ 0 hanya bila f ⊃ A₁; ∫fg ≠ 0 hanya bila Γf = Γg; ∫ψᵢ μ ψf: Γᵢ×Γμ×Γf ⊃ A₁ | ✓ | buku 10.6 |
| salc | Operator proyeksi P^Γ φ = Σ χ^Γ(R) Rφ; H₂O: A₁ ∝ φ₁ + φ₂, B₂ ∝ φ₁ − φ₂; A₂, B₁ → 0 | ✓ | buku 10.7 |
| salcnh3 | NH₃: A₁ ∝ φ₁ + φ₂ + φ₃; E: 2φ₁ − φ₂ − φ₃ dan φ₂ − φ₃ | ✓ | buku Contoh 10.32 |
| mo | H_ab = S_ab = 0 antar-irep berbeda → blok; H₂O basis 6 fungsi: 21 unsur, 11 nol oleh simetri; 6×6 → 3×3 + 2×2 + 1×1 | ✓ | buku 10.8 |
| water | O: 2s, 2p_z a₁; 2p_x b₁; 2p_y b₂; SALC H a₁ + b₂; 1b₁ tak mengikat; (2a₁)²(1b₂)²(3a₁)²(1b₁)²; PES 12,6 (1b₁), 14,7 (3a₁), 18,5 (1b₂), 32,2 (2a₁) eV; selisih 1b₁–3a₁ = 2,1 eV | ✓ | buku 10.8 |
| nh3ch4 | NH₃ (2a₁)²(1e)⁴(3a₁)²; PES 10,9, ≈ 16, ≈ 27 eV; CH₄ C 2s a₁, 2p t₂; SALC 4H a₁ + t₂ (Python); (2a₁)²(1t₂)⁶; PES ≈ 14 (t₂) dan ≈ 23 (a₁) eV, intensitas ≈ 3 : 1 | ✓ | buku 10.8 |
| modes | 3N koordinat; 3 translasi, 3 rotasi (2 linear); 3N − 6 getaran; H₂O: ν₁, ν₂ a₁, ν₃ b₂ | ✓ | buku 10.9 |
| gamma3n | Sumbangan per atom tetap: E 3, C₂ −1, C₃ 0, σ 1, i −3, S₄ −1; H₂O Γ₃N = 9, −1, 1, 3 → 3A₁ + A₂ + 2B₁ + 3B₂; Γtrans = A₁ + B₁ + B₂, Γrot = A₂ + B₁ + B₂; Γvib = 2A₁ + B₂ | ✓ (Python) | buku 10.9 |
| irraman | IR: irep ∈ {x, y, z}; Raman: irep ∈ fungsi kuadrat; H₂O ketiga mode aktif IR & Raman | ✓ | buku 10.9 |
| exclusion | CO₂ D∞h: ν₁ (Σg⁺) hanya Raman; ν₂ (Πu) 667 cm⁻¹ & ν₃ (Σu⁺) 2349 cm⁻¹ hanya IR; aturan saling meniadakan | ✓ | NIST CCCBDB CO₂; buku 10.9 |
| c60 | CH₄ Γ₃N → A₁ + E + T₁ + 3T₂; Γvib = A₁ + E + 2T₂ (Python); IR 2 (T₂), Raman 4; C₆₀ I_h: IR 4 T₁u, Raman 2A_g + 8H_g | ✓ | buku Contoh 10.48 |
| electronic | Γᵢ×Γ(x,y,z)×Γf ⊃ A₁; polarisasi; Laporte g ↔ u; [Co(H₂O)₆]²⁺ O_h merah muda pucat ε ≈ 5 (≈ 510 nm); [CoCl₄]²⁻ T_d biru pekat ε ≈ 600 (≈ 690 nm), ≈ 120×; kopling vibronik | ✓ | buku Contoh 10.42 (f-elektronik) |
| chiral | Kiral ⇔ tanpa Sₙ (termasuk σ = S₁, i = S₂); grup kiral: C₁, C_n, D_n; alena tersubstitusi (ClHC=C=CHCl) kiral tanpa C asimetris; [Co(en)₃]³⁺ D₃ kiral | ✓ | buku 10.11 |
| carvone | (R)-(−)-karvon mint, (S)-(+)-karvon jintan (caraway); reseptor penciuman (protein) kiral; sifat fisis lain identik | ✓ | literatur kimia aroma |
| optical | Linear = L + R melingkar; n_L ≠ n_R → rotasi optik; molekul akiral tidak memutar; enantiomer sudut sama arah berlawanan; rasemat 0; [α] = α/(l·c); ee = [α]sampel/[α]murni × 100 % | ✓ | buku 10.11 |

Catatan: notasi Schoenflies; "≈" untuk perkiraan; koma desimal. Molekul air diletakkan di bidang yz (σv′(yz) = bidang molekul), mengikuti buku.
