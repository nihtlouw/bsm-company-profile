# Tahap 4 & Tahap 5 — Implementasi Full-Stack, QA Checklist, SEO & Panduan Deploy Vercel + Neon

Dokumen ini merangkum arsitektur implementasi **Opsi A (*Modern Industrial EPC & Engineering*)**, skema database PostgreSQL (Neon / PGLite), hasil verifikasi Quality Assurance (QA), audit SEO, serta panduan deployment produksi ke **Vercel**.

---

## 1. Ringkasan Implementasi Full-Stack (Tahap 4)

### 1.1 Tech Stack Eksisting yang Dipertahankan & Diperkuat
- **Framework**: TanStack Start (`@tanstack/react-start`) + React 19 + TypeScript 5.7
- **Build & Runtime**: Vite 8 + Nitro (`vercel` preset, Node.js `22.x`)
- **Styling**: Tailwind CSS v4 (`src/styles.css`) dengan font lokal `Oswald` (display) & `Plus Jakarta Sans` (body)
- **Database**: PostgreSQL via `pg` (`DATABASE_URL` untuk **Neon Serverless Postgres** di produksi) dan `@electric-sql/pglite` otomatis saat pengembangan lokal (`src/lib/db.ts`).

### 1.2 Skema & Seed Database (`migrations/0001_company_profile.sql`)
Delapan tabel PostgreSQL dibuat secara idempoten (`CREATE TABLE IF NOT EXISTS` + `ON CONFLICT DO UPDATE`):
1. `company_info` — Identitas perusahaan, sejarah sejak 2014, kemitraan PT Triguna Mandala, Visi-Misi, 8 nilai kerja AKHLAK + Profesionalitas & Disiplin, 4 keunggulan utama, NIB `0220104260475`, 21 kode KBLI, 6 sertifikasi utama (termasuk e-CHSEMS `9179/PEP/2026` & ISO 9001/14001/45001), serta daftar klien/mitra.
2. `services` — 5 pilar layanan utama + 2 layanan spesialis (`instalasi`, `panel`, `mekanikal-perpipaan`, `general-supplier`, `fabrikasi-karoseri` lengkap dengan 16 item fabrikasi/karoseri, `commissioning`, `grounding`).
3. `portfolio` — 8 klaster dokumentasi proyek utama (mempertahankan 4 ID lama + 4 klaster baru) **dan** seluruh **34 entri Daftar Pengalaman Kerja (2017–2026)** (`exp-01` s.d. `exp-34`).
4. `gallery` — 24 foto dokumentasi proyek, FAT, dan produk fabrikasi yang telah ditingkatkan kualitasnya.
5. `testimonials` — Disediakan untuk testimoni masa depan (`0` baris awal sesuai aturan anti-halusinasi karena sumber PPTX tidak memuat kutipan testimoni).
6. `team` — 3 divisi kompetensi teknis & K3 (tanpa mengekspos NIK/nomor sertifikat pribadi ke publik).
7. `contacts` — Kantor Pusat Palembang (Telepon `0821-8396-5979`, WhatsApp `0812-1265-9303`, `ptbsm.inc@gmail.com`) & Kantor Cabang Karawang (WhatsApp `0812-1265-9303`, `ptbsmjakarta.inc@gmail.com`).
8. `faqs` — 6 tanya-jawab seputar prakualifikasi vendor, e-CHSEMS, upgrade daya/SLO, dan cakupan wilayah kerja.

### 1.3 Server Function & Ketahanan Produksi (`src/lib/company-profile-data.ts`)
- `getCompanyProfileBundle` menggunakan `createServerFn({ method: "GET" })` tanpa `authMiddleware` sehingga aman diakses pengunjung publik pada deployment produksi.
- Apabila koneksi database mengalami gangguan sementara, loader otomatis beralih secara mulus ke `DEFAULT_SITE_BUNDLE` (`src/lib/site-data.ts`) sehingga halaman publik tidak pernah mengalami kegagalan render.

---

## 2. Daftar Periksa Quality Assurance / QA Checklist (Tahap 5)

| Kategori Pemeriksaan | Detail Verifikasi | Status |
|---|---|---|
| **TypeScript (`npm run typecheck`)** | `tsc --noEmit` pada seluruh route, komponen, dan server function | **LULUS (0 error)** |
| **Linter (`npm run lint`)** | `eslint .` pada seluruh repositori | **LULUS (0 error)** |
| **Automated Test Suite (`npm test`)** | 261 unit & safety tests (`publication-safety`, `contact-links`, `migration-plan`, `grok-pwa`, `brand-check`, `auth`) | **LULUS (261/261 pass)** |
| **Auth Invariant (`npm run check:auth`)** | Konsistensi `VITE_AUTH_ENABLED` antara server preview (`8080`) dan build produksi | **LULUS (`sign-in off`)** |
| **Production Build (`npm run build`)** | Build client + SSR + Nitro Vercel `.vercel/output` + pengecekan `db:migrate` | **LULUS** |
| **22 Route Publik + 1 Route Portal `/erp`** | Seluruh URL mengembalikan `HTTP 200 OK`, termasuk seluruh URL lama (tanpa broken link) | **LULUS (23/23 HTTP 200)** |
| **Optimasi Gambar & `<picture>`** | 24 pasang `.webp` + `.jpg` di `public/images/enhanced/` terverifikasi `< 500 KB`, memiliki atribut `alt`, `width`, `height`, dan `loading` | **LULUS (54 aset unik HTTP 200)** |
| **Anti-Halusinasi & Privasi** | Tidak ada email/nomor fiktif, nomor cabang Karawang yang berbeda 1 digit tetap ditahan (`null`), dan pindaian NPWP/SKTTK pribadi tidak dipublikasikan | **LULUS** |
| **Aksesibilitas & Responsivitas** | Skip-link `#konten-utama`, 1 `<h1>` per halaman, navigasi mobile `aria-expanded` + tombol `Escape`, lightbox galeri berdukungan keyboard (`ArrowLeft`/`ArrowRight`/`Escape`), tabel pengalaman kerja responsif | **LULUS** |

---

## 3. Audit SEO Dasar

- **Meta Title & Meta Description Unik**: Diterapkan pada seluruh halaman (`/`, `/profil-perusahaan`, `/layanan`, `/layanan/$slug`, `/portofolio`, `/proyek/$id`, `/galeri`, `/kontak`, `/kampanye-instalasi-listrik`).
- **Open Graph & Social Card**: `public/og.jpg` (`1200×630`, `174 KB`) diperbarui dengan identitas visual Opsi A dan konfigurasi `src/lib/og/site.json`.
- **Structured Data (`JSON-LD`)**: 39 skema JSON-LD valid mencakup `GeneralContractor`, `FAQPage`, `AboutPage`, `Service`, `CreativeWork`, dan `BreadcrumbList`.
- **Sitemap & Robots**: `public/sitemap.xml` memuat seluruh 22 URL publik resmi dan mengecualikan `/erp`; `public/robots.txt` mengizinkan perayapan publik dan memblokir `/erp`.

---

## 4. Panduan Deployment ke Vercel + Neon PostgreSQL

Proyek Vercel produksi saat ini terhubung ke repositori `nihtlouw/bsm-company-profile` (di bawah akun/tim pemilik proyek `berjaya-company-profile`). Ikuti langkah berikut saat menggabungkan branch ke `main`:

### Langkah 1 — Konfigurasi Environment Variable di Vercel
1. Buka **Vercel Dashboard** → pilih proyek **`berjaya-company-profile`** → menu **Settings → Environment Variables**.
2. Pastikan variabel berikut tersedia untuk environment **Production** dan **Preview**:
   - `DATABASE_URL` = connection string PostgreSQL dari **Neon** (contoh format: `postgresql://<user>:<password>@<ep-host>.<region>.aws.neon.tech/<dbname>?sslmode=require`).
3. Jangan pernah menyimpan nilai `DATABASE_URL` di dalam kode sumber atau variabel berawalan `VITE_`.

### Langkah 2 — Build & Migrasi Otomatis pada Saat Deploy
Skrip `package.json` telah dikonfigurasi agar migrasi berjalan otomatis pada tahap build Vercel:
```json
"build": "node scripts/with-app-env.mjs vite build && npm run db:migrate"
```
- Ketika `DATABASE_URL` terpasang di Vercel, `npm run db:migrate` (`scripts/migrate.mjs`) otomatis membuat tabel `_migrations` dan mengeksekusi `migrations/0001_company_profile.sql` (membuat ke-8 tabel serta mengisi data awal secara idempoten).
- Output server dan aset statis dihasilkan langsung ke `.vercel/output` melalui preset Nitro `vercel` (`vercel.json`).
- **Kompatibilitas `Root Directory` Vercel (`exports/berjaya-company-profile`)**: Proyek Vercel lama memiliki pengaturan `Root Directory = exports/berjaya-company-profile`. Repositori ini kini menyertakan wrapper kompatibilitas di `exports/berjaya-company-profile/` (`vercel.json`, `package.json`, `vercel-build.sh`) yang mendelegasikan instalasi, build Nitro, dan migrasi database ke root repositori lalu menyalin `.vercel/output` secara utuh sehingga deployment tetap berhasil baik ketika `Root Directory` disetel ke `exports/berjaya-company-profile` maupun dikosongkan (`./`). Untuk membersihkan badge peringatan *Node.js Version Override* di dashboard Vercel secara opsional, buka **Project Settings → Build and Deployment** lalu kosongkan **Root Directory** dan pilih **Node.js Version `22.x`**.

### Langkah 3 — Merge Pull Request & Verifikasi Pasca-Deploy
1. Buka atau gabungkan Pull Request dari branch kerja ke `main`.
2. Tunggu proses build Vercel selesai, lalu periksa halaman utama:
   - `/` (Beranda)
   - `/profil-perusahaan` (Tentang Kami & Legalitas)
   - `/layanan` & `/layanan/fabrikasi-karoseri`
   - `/portofolio` (Klaster Proyek & 34 Tabel Pengalaman Kerja)
   - `/galeri` (24 Dokumentasi Foto & Lightbox)
   - `/kontak` (Formulir RFQ WhatsApp/Email & Kantor Palembang/Karawang)
   - `/sitemap.xml` & `/og.jpg`

---

## 5. Daftar Item Konfirmasi Opsional Pemilik Perusahaan (`[PERLU DILENGKAPI USER]`)

Seluruh fitur website telah berfungsi penuh tanpa menunggu data berikut, namun pemilik perusahaan dapat melengkapinya kapan saja melalui migrasi/update tabel `contacts` atau `testimonials`:
1. **Nomor Telepon Kantor Cabang Karawang**: Pada materi sumber terdapat perbedaan 1 digit antara Slide 5 (`0853-8133-9922`) dan Slide 45 (`0853-8133-9927`), sehingga saat ini sengaja dikosongkan (`NULL`) dan diarahkan ke WhatsApp resmi terkonfirmasi (`0812-1265-9303`) serta email cabang (`ptbsmjakarta.inc@gmail.com`).
2. **Testimoni Klien Resmi**: Tabel `testimonials` telah disiapkan dan akan otomatis tampil apabila kutipan resmi tertulis dari pemberi kerja ditambahkan.
