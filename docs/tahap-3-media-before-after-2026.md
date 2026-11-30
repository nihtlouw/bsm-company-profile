# Tahap 3 — Laporan Pemrosesan & Peningkatan Kualitas Foto Dokumentasi (Before–After Report)

Dokumen ini mencatat pelaksanaan pipeline pemrosesan foto dokumentasi asli dari **Company Profile PT Berjaya Sukses Makmur Edisi 2026** (`Company_Profile_BSM_2025_ONWJ Revisi.pptx`, 45 slide).

---

## 1. Prinsip Keamanan & Pelestarian File Asli

1. **File Asli 100% Utuh & Terpisah**: Seluruh 31 gambar sumber yang diekstrak dari PPTX disimpan tanpa modifikasi di direktori `assets/private-source/originals/` (diabaikan oleh Git melalui `.gitignore`) lengkap dengan verifikasi hash SHA-256 pada laporan metrik.
2. **Privasi & Kepatuhan Publikasi**: Pemindaian dokumen yang memuat nomor identitas sensitif (`s15-p01.png` yang memuat NPWP mentah perusahaan serta pindaian SKTTK individu pada Slide 14) **tidak dipublikasikan** ke `public/images/enhanced/`. Fakta sertifikasi disajikan dalam bentuk kartu kredensial terstruktur.
3. **Standar Optimasi Web**:
   - Seluruh aset publik disimpan berpasangan dalam format **`.webp`** (utama) dan **`.jpg`** (fallback `<picture>`) di `public/images/enhanced/`.
   - Penamaan deskriptif sesuai konvensi: `kategori-nama-foto-enhanced.webp` & `.jpg`.
   - Seluruh file berukuran **di bawah 500 KB** (rentang WebP: `34,3 KB – 344,0 KB`; rentang JPG: `71,0 KB – 474,8 KB`).

---

## 2. Tahapan Pipeline Pemrosesan (`scripts/enhance-documentation-photos.py`)

1. **Pemangkasan Frame Slide Presisi (Frame & Collage Cropping)**:
   - Memangkas bingkai dekoratif slide pada `s21-p01.png`, serta memisahkan foto dokumentasi individual dari kolase slide (`s26-p01.png` dan `s39-p01.png`).
2. **Generative Outpainting Rasio 4:3 (Tanpa Mengubah Subjek Asli)**:
   - Diterapkan pada 4 foto berorientasi vertikal/sempit (`s23-p04`, `s22-p02`, `s32-p02`, `s36-p05`) untuk memperluas latar ruang gardu, bengkel, atau langit kawasan sehingga proporsional pada grid kartu `4:3` / `16:10` tanpa memotong peralatan utama.
3. **Color, Exposure & Contrast Correction**:
   - Penyeimbangan *white balance* otomatis ringan di ruang warna LAB + peningkatan *local contrast* (`CLAHE` pada kanal luminansi `L`) agar detail kubikel, kabel, dan perpipaan di ruang redup lebih jelas tanpa terlihat artifisial.
4. **Upscaling ≥2×, Denoising & Detail Sharpening**:
   - *Edge-preserving luminance denoising* (`fastNlMeansDenoisingColored`) untuk meredam artefak kompresi JPEG bawaan slide PowerPoint.
   - Upscaling **LANCZOS4** minimal **2× dimensi kerja** (`>= 1920 px` untuk foto Hero/Featured hingga `3200×1802`, dan `>= 1280 px` untuk foto Galeri/Produk) diikuti *unsharp masking* terkontrol.

---

## 3. Tabel Ringkasan Before–After (24 Aset Publik)

| No | Source ID | Slide | Nama File Publik (`public/images/enhanced/`) | Dimensi Asli | Outpaint 4:3 | Dimensi Akhir | Ukuran WebP | Ukuran JPG |
|---:|---|---:|---|---|---|---:|---:|---:|
| 01 | `s23-p03` | 23 | `proyek-panel-kubikel-mv-enhanced` | `485×320` | Tidak | `1920×1266` | 92,0 KB | 186,4 KB |
| 02 | `s24-p02` | 24 | `proyek-gardu-13kv-pendopo-enhanced` | `616×347` | Tidak | `1920×1080` | 270,4 KB | 354,5 KB |
| 03 | `s21-p01` | 21 | `proyek-instalasi-rs-lobi-enhanced` | `1632×757` *(crop `1568×693`)* | Tidak | `3136×1386` | 100,7 KB | 236,7 KB |
| 04 | `s43-p01` | 43 | `proyek-inspeksi-heater-treater-enhanced` | `1600×901` | Tidak | `3200×1802` | 344,0 KB | 474,8 KB |
| 05 | `s42-p03` | 42 | `proyek-fabrikasi-fire-tube-enhanced` | `1600×901` | Tidak | `3200×1802` | 272,1 KB | 448,3 KB |
| 06 | `s20-p01` | 20 | `proyek-jalur-kabel-rs-enhanced` | `556×447` | Tidak | `1280×1028` | 61,7 KB | 113,9 KB |
| 07 | `s20-p04` | 20 | `proyek-instalasi-rs-ruang-rawat-enhanced` | `540×354` | Tidak | `1280×839` | 46,6 KB | 88,7 KB |
| 08 | `s29-p03` | 29 | `proyek-pengangkatan-trafo-daya-enhanced` | `540×399` | Tidak | `1280×945` | 284,9 KB | 310,3 KB |
| 09 | `s30-p02` | 30 | `proyek-terminasi-kabel-mv-enhanced` | `492×388` | Tidak | `1280×1011` | 89,5 KB | 154,2 KB |
| 10 | `s28-p06` | 28 | `proyek-cable-tray-elektrikal-enhanced` | `481×409` | Tidak | `1280×1087` | 177,8 KB | 246,7 KB |
| 11 | `s23-p04` | 23 | `proyek-instalasi-trafo-distribusi-enhanced` | `484×646` | **Ya** | `1280×956` | 71,7 KB | 123,8 KB |
| 12 | `s22-p02` | 22 | `proyek-distribusi-listrik-perumahan-enhanced` | `324×352` | **Ya** | `1280×956` | 87,1 KB | 134,9 KB |
| 13 | `s26-p01` | 26 | `proyek-perpipaan-injeksi-migas-enhanced` | `553×727` *(crop `296×189`)* | Tidak | `1280×816` | 70,5 KB | 127,1 KB |
| 14 | `s39-p01` | 39 | `proyek-fat-panel-mv-pendopo-enhanced` | `732×711` *(crop `408×323`)* | Tidak | `1280×1013` | 101,6 KB | 175,4 KB |
| 15 | `s31-p03` | 31 | `proyek-pompa-hydrant-pemadam-enhanced` | `511×315` | Tidak | `1280×789` | 34,3 KB | 71,0 KB |
| 16 | `s31-p05` | 31 | `proyek-panel-alarm-kebakaran-enhanced` | `507×315` | Tidak | `1280×795` | 43,4 KB | 90,4 KB |
| 17 | `s32-p02` | 32 | `proyek-instalasi-pipa-kompresor-enhanced` | `523×673` | **Ya** | `1280×956` | 44,0 KB | 89,6 KB |
| 18 | `s36-p02` | 36 | `produk-tangki-gandeng-industri-enhanced` | `1082×632` | Tidak | `2164×1264` | 272,8 KB | 394,9 KB |
| 19 | `s34-p02` | 34 | `produk-karoseri-tangki-truk-enhanced` | `864×772` | Tidak | `1728×1544` | 226,1 KB | 339,9 KB |
| 20 | `s35-p03` | 35 | `produk-body-screw-conveyor-enhanced` | `720×662` | Tidak | `1440×1324` | 263,4 KB | 348,3 KB |
| 21 | `s36-p05` | 36 | `produk-id-fan-blower-enhanced` | `672×690` | **Ya** | `1344×1004` | 203,1 KB | 267,3 KB |
| 22 | `s37-p02` | 37 | `produk-shell-cyclone-fabrikasi-enhanced` | `795×492` | Tidak | `1590×984` | 108,3 KB | 185,0 KB |
| 23 | `s37-p04` | 37 | `produk-cetakan-uditch-sipil-enhanced` | `720×652` | Tidak | `1440×1304` | 84,5 KB | 174,1 KB |
| 24 | `s33-p06` | 33 | `produk-bucket-alat-berat-enhanced` | `864×638` | Tidak | `1728×1277` | 161,6 KB | 259,1 KB |

---

## 4. Cara Menjalankan Ulang Script Enhancement

Apabila di masa mendatang terdapat pembaruan foto sumber di `assets/private-source/originals/`:

```bash
python3 -m venv .venv
.venv/bin/pip install Pillow opencv-python-headless numpy
.venv/bin/python scripts/enhance-documentation-photos.py
```

Script secara otomatis menghasilkan:
- Pasangan `.webp` dan `.jpg` (`< 500 KB`) di `public/images/enhanced/`
- Kartu komparasi berdampingan (*side-by-side review*) di `assets/enhanced-review/comparisons/`
- Laporan metrik JSON di `assets/enhanced-review/before-after-report.json`
