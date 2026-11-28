# PT Berjaya Sukses Makmur — profil publik

Website existing berbasis **TanStack Start + React 19 + Vite 8 + Tailwind CSS 4**. Peningkatan 2026 menggunakan arah **A — Dokumentasi lapangan**: identitas navy/merah, hero tipografis, pekerjaan ber-rujukan slide, dan kontak yang dibedakan menurut sumbernya. Ini **bukan** penggantian stack, penghapusan route, atau klaim bahwa situs live sudah ter-deploy.

## Jalankan lokal

```bash
# Node 22.x, npm 10.x
npm ci --no-audit --no-fund
npm run dev                 # http://localhost:8080, bind 0.0.0.0
npm run typecheck
npm run lint
npm test
npm run build               # mencakup db:migrate; tanpa DATABASE_URL migrasi dilewati
```

Route pemasaran tetap `/`, `/profil-perusahaan`, `/kampanye-instalasi-listrik`, `/layanan/{instalasi,panel,grounding,commissioning}`, dan `/proyek/{hospital-electrical,mv-network,residential-electrical,transformer-panels}`. `/erp` tetap placeholder internal dengan `noindex`; data ERP contoh **bukan** portofolio nyata atau seed produksi.

## Sumber dan kebijakan publikasi

- Sumber utama: [presentasi Google Drive bersampul 2026](https://docs.google.com/presentation/d/1BqyAjeX02C5PaqUnuTFmkJKzgavSa8Nu/edit), 45 slide, nama berkas mengandung 2025. [Analisis lengkap](docs/analisis-company-profile-2026.md), [inventaris 166 gambar](docs/inventaris-visual-company-profile-2026.md), dan [audit/rancangan A](docs/tahap-2-audit-rancangan-website-2026.md).
- WhatsApp **`6281212659303`** dikonfirmasi pengguna. `tel:+6282183965979` adalah **telepon pusat yang tercantum pada slide**, bukan WhatsApp. Nomor cabang bertentangan antara slide 5 dan 45, sehingga tidak dipilih. Email lama dan email PPTX belum dikonfirmasi aktif, sehingga tautan `mailto:` publik tidak ditampilkan. Mohon konfirmasi sebelum menambahkannya.
- NIB `0220104260475` dan tahun akta 2014 **tertulis dalam presentasi**, bukan bukti status aktif. KBLI spesifik, e-CHSEMS/ISO, identitas klien, proyek RSPAD, hasil uji, jumlah proyek, testimoni, survei gratis, serta SLA **tidak** diklaim sebagai fakta terverifikasi.
- Foto sumber berada di `assets/private-source/` (diabaikan Git) dan tidak diterbitkan tanpa izin. SVG pada kartu/galeri berlabel **ilustrasi**; galeri/lightbox dan URL detail tetap ada. [Laporan Tahap 3 & panduan foto](docs/tahap-3-media-before-after-2026.md) menjelaskan arsip asli dan gerbang izin. Jangan mengubah flag izin di manifest tanpa bukti persetujuan spesifik.
- Formulir hanya **menyiapkan tautan WhatsApp**. Pengguna harus mengirim pesan sendiri; data tidak dikirim otomatis ke Neon/email. Salinan brief disimpan di `localStorage` **hanya jika pengguna mencentang opsi**. Tidak ada endpoint prospek di server.

## Ringkasan PDF dan pratinjau

`public/company-profile-public-2026.pdf` adalah **dokumen turunan baru** lima halaman, tanpa foto proyek, pindai legal, atau logo pihak ketiga. Halaman `/profil-perusahaan` menggunakan `public/images/profile/p1.jpg`–`p5.jpg` yang dibuat dari PDF baru. URL lama `/company-profile-public-safe-2025.pdf` tetap dapat dibuka tetapi hanya berisi **pemberitahuan penarikan** dengan tautan ke ringkasan baru; versi 2025 asli disimpan di arsip privat sebelum diganti.

Untuk meregenerasi PDF, pratinjau dan OG card (bukan bagian dari build Vercel):

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements-media.txt
.venv/bin/python scripts/build-company-profile.py
.venv/bin/python scripts/build-og-card.py
# Hanya setelah izin foto spesifik: lihat docs/tahap-3-media-before-after-2026.md
.venv/bin/python scripts/enhance-approved-photos.py
```

Skrip PDF memakai font DejaVuSans dari `/usr/share/fonts/truetype/dejavu/` (Linux); jika tidak tersedia pada workstation lain, sediakan font tersebut sebelum menjalankan skrip. **Jangan** gunakan PDF/gambar versi 2025 atau unggah PPTX sumber ke `public/`.

## Neon / autentikasi

`DATABASE_URL` tidak tersedia saat implementasi ini; tidak dibuat migrasi/seeding tabel pemasaran dari informasi yang belum terverifikasi. `src/lib/db.ts`, migrasi auth yang sudah ada, dan `/erp` dibiarkan kompatibel. **Jangan** menyimpan PII formulir di tabel publik atau menyalin seed contoh ERP sebagai data nyata. Jika akan memakai Neon untuk prospek, desain endpoint server tervalidasi, persetujuan, pembatasan akses, retensi, dan autentikasi dahulu; pengaktifan auth mengikuti panduan proyek dan environment `VITE_AUTH_ENABLED` yang sesuai.

## Rilis ke Vercel

1. Periksa branch kerja dan PR serta status hak foto, kontak, dokumen, dan domain resmi. Node proyek **22.x**. `vercel.json` memasang dependensi deterministik dengan `npm ci --include=dev` lalu `npm run build`. Jangan menganggap build lokal sama dengan deploy sukses.
2. Di dashboard Vercel: pastikan **repository dan project** yang benar, Root Directory = root repo, Production Branch = `main`, Node 22, dan domain alias terpasang pada deployment sukses. Jika `DATABASE_URL` tidak diset, migrasi hanya dilewati; jika diset, verifikasi hak akses database dan jalankan review migrasi sebelum produksi. Jangan menambahkan nilai dummy. `VITE_AUTH_ENABLED` perlu ditinjau sebelum portal internal benar-benar dibuka.
3. Status Vercel pada **merge PR #9** tercatat gagal dan situs publik masih versi lama. Pemeriksaan GitHub menunjuk deployment `dpl_EAuGtHUGhQv1WYu55qHXwX8ZsTSZ`; percobaan `vercel inspect --logs` di sandbox berhenti dengan **`No existing credentials found`**, sehingga **penyebabnya belum diketahui**. Pemilik akses proyek perlu membaca log di dashboard Vercel atau CLI yang sudah terhubung; bagikan pesan error yang disunting dari rahasia, **bukan token**. Perbaiki berdasar log, bukan dugaan. Simpan bukti deployment `Ready` dan commit SHA yang sesuai.
4. Setelah deployment `Ready`, uji dari perangkat desktop dan mobile: halaman utama dan 11 URL pemasaran, ID lama yang tidak sah, unduhan PDF lama/baru, kontak `wa.me/6281212659303` vs `tel:+6282183965979`, form valid/invalid dan pilihan simpan, FAQ, lightbox/keyboard, menu, `robots.txt`, `sitemap.xml`, OG, serta noindex `/erp`. Cek domain kanonis **sebelum** menambah canonical; repo sementara memakai host Vercel yang diberikan pengguna, termasuk fallback gambar OG di `src/lib/og/site.json` (perbarui jika domain resmi berubah). Periksa cache/CDN PDF lama.

[Laporan QA dan panduan penerimaan lebih rinci](docs/tahap-4-5-qa-deploy-2026.md) membedakan hasil lokal, hambatan hak aset/Neon, dan verifikasi publik yang belum dilakukan.
