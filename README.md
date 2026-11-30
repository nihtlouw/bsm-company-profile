# PT Berjaya Sukses Makmur — Company Profile Website (Edisi 2026)

Website profil korporat resmi **PT Berjaya Sukses Makmur** (*General Contractor & Supplier* — Mekanikal, Elektrikal, Sipil, Fabrikasi & Pengadaan Industri/Migas sejak 2014), berkantor di **Palembang** (Kantor Pusat) dan **Karawang** (Kantor Cabang).

Dibangun dan diperbarui berdasarkan dokumen resmi **Company Profile PT Berjaya Sukses Makmur Edisi 2026 (45 Slide)** dengan arah desain **Opsi A — Modern Industrial EPC & Engineering**.

---

## Fitur Utama

- **Arsitektur Full-Stack TanStack Start + PostgreSQL (Neon / PGLite)**:
  - Skema dan data awal terpusat di `migrations/0001_company_profile.sql` mencakup 8 tabel: `company_info`, `services`, `portfolio`, `gallery`, `testimonials`, `team`, `contacts`, dan `faqs`.
  - Menggunakan **Neon PostgreSQL** (`pg`) secara otomatis saat `DATABASE_URL` tersedia di produksi (Vercel), dan beralih otomatis ke **PGLite** in-memory saat pengembangan lokal tanpa konfigurasi tambahan.
- **22 Halaman Publik Terindeks & Terhubung**:
  - `/` — Beranda Industrial EPC, metrik korporat, 5 pilar layanan, keunggulan K3 (`e-CHSEMS` & Trio ISO), sorotan proyek, galeri, alur kerja tender, FAQ, dan kontak 2 kantor.
  - `/profil-perusahaan` — Sejarah sejak 15 September 2014, kemitraan pemasaran, Visi & Misi, budaya kerja AKHLAK + Profesionalitas & Disiplin, NIB `0220104260475`, 21 KBLI, 6 sertifikasi utama, divisi kompetensi tim, dan unduhan PDF ringkasan.
  - `/layanan` & `/layanan/$slug` — 5 pilar layanan utama + 2 layanan spesialis beserta katalog **16 produk fabrikasi logam & karoseri**.
  - `/portofolio` & `/proyek/$id` — 8 studi klaster dokumentasi lapangan **serta tabel interaktif 34 Daftar Pengalaman Kerja (2017–2026)** dengan fitur pencarian instan, filter kategori, dan filter tahun.
  - `/galeri` — 24 foto dokumentasi proyek, FAT, dan fabrikasi yang telah ditingkatkan kualitasnya (`<picture>` WebP + fallback JPG `< 500 KB`) lengkap dengan filter kategori dan *lightbox* aksesibel.
  - `/kontak` & `/kampanye-instalasi-listrik` — Komposer brief RFQ/tender langsung ke WhatsApp resmi (`0812-1265-9303`) atau email korporat (`ptbsm.inc@gmail.com` / `ptbsmjakarta.inc@gmail.com`) tanpa menyimpan data pribadi pengunjung di tabel publik.

---

## Tech Stack

- **Frontend & SSR**: TanStack Start, TanStack Router, React 19, TypeScript 5.7
- **Styling**: Tailwind CSS v4 (`src/styles.css`), Lucide Icons, font lokal *Oswald* & *Plus Jakarta Sans*
- **Database**: PostgreSQL (`pg` untuk Neon / `@electric-sql/pglite` untuk pengembangan lokal)
- **Server & Deployment**: Vite 8 + Nitro (`vercel` preset, Node.js `22.x`)

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js 22.x** dan `npm`.

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan (http://localhost:8080)
#    Otomatis menjalankan PGLite & menerapkan migrations/0001_company_profile.sql
npm run dev
```

---

## Perintah Pengujian, Kualitas Kode & Build

```bash
# Pemeriksaan tipe TypeScript
npm run typecheck

# Pemeriksaan ESLint
npm run lint

# Menjalankan seluruh unit & publication-safety tests (261 tes)
npm test

# Memastikan kesesuaian konfigurasi auth antara dev server aktif & build
npm run check:auth

# Build produksi (.vercel/output) + migrasi database (bila DATABASE_URL tersedia)
npm run build
```

---

## Pipeline Peningkatan Kualitas Foto Dokumentasi

File foto asli dari ekstraksi materi sumber disimpan terpisah di `assets/private-source/originals/` (tidak dilacak Git), sedangkan versi publik yang telah ditingkatkan disimpan di `public/images/enhanced/`.

Untuk menjalankan ulang pipeline pemrosesan gambar:

```bash
python3 -m venv .venv
.venv/bin/pip install Pillow opencv-python-headless numpy
.venv/bin/python scripts/enhance-documentation-photos.py
```

Rincian lengkap metrik *before–after* tersedia di [`docs/tahap-3-media-before-after-2026.md`](docs/tahap-3-media-before-after-2026.md).

---

## Deployment ke Vercel & Neon Database

1. Di **Vercel Dashboard → Project Settings → Environment Variables**, tambahkan:
   - `DATABASE_URL`: URL koneksi PostgreSQL dari **Neon** (`?sslmode=require`).
2. Perintah build standar (`npm run build`) secara otomatis membangun bundle `.vercel/output` dan menjalankan `npm run db:migrate` untuk membuat skema serta melakukan *seed* idempoten ke database Neon.
3. Panduan lengkap QA dan deployment dapat dibaca di [`docs/tahap-4-5-qa-deploy-2026.md`](docs/tahap-4-5-qa-deploy-2026.md).

---

## Dokumentasi Proyek

- [`docs/analisis-company-profile-2026.md`](docs/analisis-company-profile-2026.md) — Laporan Ekstraksi & Analisis Company Profile (Tahap 1)
- [`docs/tahap-2-audit-rancangan-website-2026.md`](docs/tahap-2-audit-rancangan-website-2026.md) — Audit Website Eksisting & Rancangan UI/UX (Tahap 2)
- [`docs/tahap-3-media-before-after-2026.md`](docs/tahap-3-media-before-after-2026.md) — Laporan Pemrosesan & Optimasi Foto Dokumentasi (Tahap 3)
- [`docs/tahap-4-5-qa-deploy-2026.md`](docs/tahap-4-5-qa-deploy-2026.md) — Dokumentasi Arsitektur Full-Stack, QA Checklist, SEO & Panduan Deploy (Tahap 4 & 5)
