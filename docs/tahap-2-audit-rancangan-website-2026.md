# Tahap 2 — Audit website & usulan rancangan BSM 2026

> **Catatan kelanjutan, 28 November 2026:** pengguna kemudian menyetujui arah umum dan meminta implementasi. A — Dokumentasi lapangan diterapkan pada branch `arena/cd86174e-bsm-company-profile`; batas kontak/aset/legalitas di bawah tetap berlaku. Catatan awal “menunggu persetujuan” adalah riwayat audit, bukan status implementasi terbaru. Baca [laporan media](./tahap-3-media-before-after-2026.md) dan [QA/deploy](./tahap-4-5-qa-deploy-2026.md) untuk status aktual.

**Status saat laporan awal ditulis:** audit dan rancangan **untuk persetujuan**, bukan desain yang telah disetujui atau situs yang sudah ter-deploy. Pemeriksaan: 28 November 2026. Nomor WhatsApp `6281212659303` dikonfirmasi pengguna; nomor telepon cabang, email aktif, izin aset, dan status dokumen hukum masih menunggu jawaban.

## 1. Dasar pemeriksaan dan batas bukti

| Sumber | Yang diperiksa | Konsekuensi |
|---|---|---|
| [Company Profile BSM, sampul 2026](https://docs.google.com/presentation/d/1BqyAjeX02C5PaqUnuTFmkJKzgavSa8Nu/edit) | 45 slide; hasil ekstraksi dan OCR terdokumentasi dalam [analisis Tahap 1](./analisis-company-profile-2026.md) dan [inventaris 166 objek visual](./inventaris-visual-company-profile-2026.md). | Rujukan utama untuk fakta baru. Nama berkas mengandung 2025, tetapi sampul 2026; tabel pengalaman sampai Februari 2026. Presentasi bukan bukti izin publikasi foto, logo pihak ketiga, atau validitas sertifikat saat ini. |
| [Website Vercel yang diberikan](https://berjaya-company-profile.vercel.app/) | Beranda (dua bagian), `/profil-perusahaan`, `/layanan/instalasi`, `/proyek/rspad`, `/proyek/hospital-electrical`, `/kampanye-instalasi-listrik`, `robots.txt`, dan `sitemap.xml` dibaca pada tanggal audit. | **Yang tampil publik adalah versi lama**, berbeda dari checkout repo. Unduhan PDF live belum berhasil diperiksa statusnya melalui pembaca halaman; jangan menyatakan pasti 404 maupun berhasil. |
| Checkout Git pada branch aktif, basis `11ef2f6` | Routes, `site-data.ts`, halaman situs, CSS, JSON-LD, formulir, migrasi, konfigurasi build/Vercel, aset lokal. | Ini adalah rancangan **di repo**, bukan bukti bahwa Vercel sudah menayangkannya. File `docs/site-audit.md` merupakan audit historis dan beberapa rekomendasinya bertentangan dengan bukti 2026; tidak digunakan sebagai sumber kebenaran. |
| Pemeriksaan lokal | `npm ci` semula gagal karena lockfile kurang entri opsional `lru-cache`; lockfile diselaraskan dan `npm ci` berhasil. `npm run typecheck` serta `npm run build` berhasil tanpa `DATABASE_URL`. | Build lokal **tidak membuktikan deploy berhasil** atau Neon terhubung. Status Vercel pada PR #8 dan merge commit `11ef2f6` = gagal; log kegagalan Vercel belum tersedia di sini. |

**Pemisahan tegas:** `live` = situs publik yang terbaca saat audit; `repo` = kode yang akan diuji/deploy; `usulan` = rancangan yang **belum diimplementasikan**. Jangan memindahkan klaim dari live/repo ke materi 2026 tanpa pencocokan.

## 2. Audit live, repo, dan risiko (diurutkan menurut prioritas)

| Prioritas | Temuan teramati | Lokasi / bukti | Tindakan yang diusulkan, belum diasumsikan tayang |
|---|---|---|---|
| **P0 — publikasi** | Situs live masih menulis **“SEJAK 2010”**, “105+ proyek selesai”, “86% serah terima tepat waktu”; halaman kampanye menyebut “120+ proyek”, survey gratis, SLA 1×24 jam. PPTX mendukung akta **2014** tetapi bukan jumlah proyek unik, persentase, promo, atau SLA. | Live `/`, `/kampanye-instalasi-listrik`; Tahap 1 slide 7 dan tabel 17–18 (34 **entri pengadaan/jasa**, bukan 34 proyek unik). | Hentikan klaim tak bersumber; gunakan tahun akta 2014 dengan redaksi tepat, bukan masa operasi yang dikarang. Audit materi PDF dan cache sebelum rilis koreksi. |
| **P0 — publikasi** | Live menampilkan proyek bernama **RSPAD Gatot Soebroto** dengan tahun, lokasi dan hasil “lolos uji beban penuh”, serta dua testimoni dengan nama individu. PPTX tidak menyertakan bukti proyek, keaslian kutipan, atau izin dari orang yang diatribusikan. | Live `/proyek/rspad`, `/kampanye-instalasi-listrik`, `/`. | Jangan tayangkan sebagai fakta sampai bukti dan izin tersedia; pertahankan fungsi detail proyek dengan judul pekerjaan dokumenter yang dapat dibuktikan, tanpa mengarang hasil. |
| **P0 — kontak** | Live mengarah ke `wa.me/6281234567890` dan menampilkan telepon `+62 812-3456-7890` serta email `info@berjayasuksesmakmur.co.id`; semuanya bukan kontak yang dikonfirmasi dari sumber 2026. | Live semua halaman yang diperiksa. | Nomor WhatsApp **telah** dikonfirmasi `6281212659303` dan diperbaiki **di branch ini saja**; nomor telepon pusat dari slide 5/7/45 `0821-8396-5979` dipisahkan dari WA. Tidak ada perubahan live sampai deploy Vercel sukses. |
| **P0 — deploy** | Live menampilkan struktur/aset/teks lama meskipun repo basisnya memiliki konten yang lebih baru; URL `/proyek/hospital-electrical` di live menampilkan “Proyek tidak ditemukan” padahal ID itu ada di repo. Status Vercel pada merge utama gagal. | Live vs `src/lib/site-data.ts`, `src/routes/proyek.$id.tsx`, GitHub status Vercel pada `11ef2f6`. | Telusuri log proyek/deployment Vercel yang benar, root directory, environment, branch produksi, install/build command, dan domain alias; lakukan smoke test pada URL produksi setelah deploy. **Jangan mengklaim penyebabnya sudah diketahui.** |
| **P1 — legalitas** | Live menyebut SBU Konstruksi, SIUJK, SMK3 sebagai kelengkapan. PPTX 2026 menampilkan NIB, ISO, SIUJPTL/IUJPTL/rekomendasi, kompetensi perorangan, e-CHSEMS; **bukan** bukti tiga dokumen yang disebut live. Repo masih menyebut **KBLI 43211** dari brosur turunan 2025 meskipun tidak tercantum pada daftar teks slide 7 PPTX 2026. | Live `/`, `/profil-perusahaan`; repo `CERTIFICATIONS`, `ABOUT_FACTS`, `CAMPAIGN_CHECKS`, `FAQ`, SEO/PDF. | Tahan klaim izin/status aktif/KBLI spesifik sampai izin resmi dan masa berlaku diverifikasi. NIB tercantum di PPTX; bukan alasan otomatis mempublikasikan pindai dokumen pribadi/pajak. |
| **P1 — klaim repo** | Repo menghindari klaim 2010/angka proyek/testimoni lama, tetapi masih menulis “dikerjakan tim sendiri/bukan disubkontrakkan”, respons hari kerja berikutnya, e-CHSEMS “aktif”, dan narasi hasil/standar kerja tertentu yang belum seluruhnya dibuktikan PPTX. `CLIENTS` dipromosikan sebagai “Dipercaya oleh” meski logo “Our Customers” bukan bukti izin/relasi kontraktual. | `src/components/site/home-page.tsx`, `src/lib/site-data.ts`, `src/components/site/profile-page.tsx`, `src/lib/seo.ts`. | Bedakan fakta dokumen, komitmen, dan bukti operasional; tunda carousel nama/logo hingga ada persetujuan. Tidak ada testimoni publik jika belum ada kutipan berizin. |
| **P1 — kontak repo** | Sebelum patch ini `COMPANY.waNumber` = `6285697295500` dan `phoneDisplay` = nomor cabang lama; `tel:`/JSON-LD mengarah ke WA. Alamat email repo (`pt.berjayasuksesmakmur@gmail.com`, `bsmkrw.inc@gmail.com`) berbeda dari PPTX 2026 (`ptbsm.inc@gmail.com`, `ptbsmjakarta.inc@gmail.com`). Nomor cabang di slide 5 dan 45 **bertentangan**. | `src/lib/site-data.ts`, `utils.ts`, `chrome.tsx`, `home-page.tsx`, `profile-page.tsx`, `seo.ts`; Tahap 1 §5. | Patch kontak branch: WA dan `tel:` dipisah; nomor telepon cabang disembunyikan dari kartu sampai pengguna memutuskan. Email yang sudah ada belum diganti sepihak: **jangan rilis final** sebelum alamat aktif dikonfirmasi dan PDF/tautan `mailto:` diselaraskan. |
| **P1 — prospek & privasi** | Form beranda/kampanye hanya menyimpan data di **`localStorage` browser pengunjung** dan menyiapkan URL WhatsApp; tidak ada pengiriman otomatis ke inbox atau Neon. Pengguna masih harus menekan tautan kirim WA. | `src/lib/web-leads.ts`, `home-page.tsx`, `campaign-page.tsx`; `migrations/` hanya memuat skema auth opsional, belum ada skema pemasaran. | Pertahankan alur WA yang jujur di UI. Jika ingin lead tersimpan di Neon, desain endpoint server dengan persetujuan privasi, validasi/rate limit, pembatasan akses admin dan retensi; jangan menyimpan PII di tabel publik/tanpa autentikasi. |
| **P2 — media & PDF** | Foto repo `documented-work` berasal dari brosur lama dan beresolusi rendah; hero `project-rspad.jpg` adalah ilustrasi, bukan bukti proyek RSPAD. `PROFILE_PDF` lokal menunjuk brosur turunan **2025** delapan halaman, bukan PPTX utama 2026; generator PDF lama memuat nomor/email versi lama. | `public/images`, `public/company-profile-public-safe-2025.pdf`, `scripts/build-company-profile.py`, `PROFILE_PDF`, `PROFILE_PAGES`. | Jangan beri label “profil 2026” pada PDF 2025. Kelola foto sumber 2026 terpisah dengan izin, masking, QA resolusi, dan laporan before–after sebelum digunakan. |
| **P2 — SEO & aksesibilitas** | Live `robots.txt`/sitemap mengarah ke `berjayasuksesmakmur.co.id`, sedangkan repo menunjuk Vercel; kepemilikan/domain kanonis belum disepakati. HTML repo sudah `lang=id`, skip link, focus outline, reduced-motion; masih perlu audit keyboard/kontras/alt teks dan 404 sungguhan. | Live `robots.txt`, `sitemap.xml`; repo `public/`, `src/routes/__root.tsx`, `src/styles.css`. | Tetapkan domain resmi, canonical satu sumber, sitemap hanya URL publik yang valid, `noindex` ERP, schema.org dari fakta terverifikasi, uji mobile & aksesibilitas. |
| **P2 — QA repo** | `npm run lint` saat audit gagal pada `src/lib/app-data/client.server.ts:281` (`no-empty`), dengan warning di `auth/use-current-user.ts`. Pada audit sebelum menambah tes kontak, `npm test` menjalankan 195 tes skrip: **187 lulus, 8 gagal** di `scripts/grok-pwa-plugin.test.mjs` (judul/OG branding dari `.grok/site.json`), sehingga bagian tes TypeScript tidak dieksekusi oleh perintah itu. Kemudian 3 tes kontak baru dan 55 tes TypeScript **lulus saat dijalankan terpisah**. File plugin yang gagal tidak diubah pada patch ini. | Perintah QA lokal tanggal audit. | Masukkan perbaikan/perincian baseline ke tahap QA terpisah; jangan sebut semua tes hijau. `npm ci`, typecheck, build lokal **lulus setelah lockfile diselaraskan**. |

**Keputusan cepat yang sudah dibuat tanpa mengubah desain:** pada branch ini nomor WA di `site-data.ts` menjadi `6281212659303`; helper tautan WA mewajibkan nomor eksplisit; tautan `tel:` dan JSON-LD `telephone` memakai nomor pusat **berbeda** sesuai slide 5/7/45; kartu Karawang **tidak memilih** salah satu dari dua nomor yang bertentangan. Ini **belum ter-deploy**. Email aktif/nomor cabang/PDF 2025 tetap merupakan pekerjaan tersisa.

**Smoke test lokal:** 11 route pemasaran merender HTTP 200; HTML server berisi tujuan `wa.me/6281212659303` dan `tel:+6282183965979`, tanpa nomor cabang yang bertentangan. Pengujian browser visual/submit dinamis **belum** bisa diselesaikan di sandbox ini: paket Playwright tersedia tetapi binary Chromium tidak tersedia; inspeksi respons HTTP **bukan** pengganti uji lintas browser dan perangkat.

## 3. Sitemap usulan — pertahankan URL dan fitur

```text
/                                   Beranda (identitas, pekerjaan, layanan, cara kerja, kontak)
├── /profil-perusahaan              Profil + ringkasan vendor + PDF publik yang disetujui
├── /layanan/:slug                  Empat slug existing: instalasi, panel, grounding, commissioning
├── /proyek/:id                     Empat ID existing: hospital-electrical, mv-network,
│                                   residential-electrical, transformer-panels
├── /kampanye-instalasi-listrik     Landing page permintaan survey/penawaran + WhatsApp
└── /erp/*                          Internal; tetap dipertahankan, noindex, tidak masuk nav publik

Opsional setelah persetujuan: /pengalaman atau /galeri, bukan syarat tahap awal.
Redirect 301 dari URL proyek live lama (mis. /proyek/rspad) ke halaman yang benar
HANYA jika ada pemetaan proyek yang sah; selain itu tampilkan 404 jelas, jangan
mengarahkan klaim RSPAD tanpa bukti.
```

Navigasi header yang disarankan: **Pekerjaan · Layanan · Proses · Tentang · Kontak**, tombol utama **Kirim kebutuhan**; di mobile tetap menu dan CTA WA/brief. Halaman profil/tender menjadi tujuan PDF/dokumen tanpa mengulang semua konten beranda; slug detail, lightbox, FAQ, formulir, dan placeholder ERP **tidak dihapus**. Jangan menambah tautan galeri/klien kosong hanya untuk mengisi menu.

## 4. Alur pengguna yang harus dijaga

| Peran / masuk dari | Alur sukses | Risiko sekarang / rancangan penanganan |
|---|---|---|
| Pemilik fasilitas / calon proyek (pencarian atau iklan) | `layanan/:slug` atau beranda → lihat contoh **jenis pekerjaan** terdokumentasi → cek lingkup dan wilayah → CTA WA `6281212659303` atau formulir kampanye → pengguna menekan **kirim di WhatsApp**. | Jangan menjanjikan promo, SLA, uji, atau hasil yang tak terverifikasi. Validasi form; tampilkan bahwa form **menyiapkan** pesan, belum mengirim otomatis. |
| Tim pengadaan / vendor | Beranda → `/profil-perusahaan` → profil publik dan ringkasan NIB yang dapat ditelusuri → minta salinan resmi melalui kanal kontak aktif → cek PDF yang benar versinya. | Tidak menaruh pindai NPWP, identitas tenaga, AHU beresolusi rendah, atau sertifikat belum diverifikasi pada halaman publik. Label jelas bila PDF masih edisi turunan 2025. |
| Pengunjung mobile | Menu hamburger → section/halaman tanpa anchor mati → CTA singkat, tombol telepon pusat dan WA yang **berbeda** → dapat kembali ke beranda. | Area sentuh ≥44 px, keyboard & focus terlihat, tidak ada scroll horizontal; sticky CTA tidak menutup form/WhatsApp. |
| Admin internal (nanti, bukan pengunjung publik) | `/erp/*` tetap tersedia di repo → akses terbatas jika diaktifkan → baca prospek tersimpan aman dan data operasional. | ERP masih placeholder publik; jangan menganggap data form localStorage pengunjung sudah tersimpan di Neon/ERP. Diperlukan autentikasi/otorisasi sebelum PII dipakai bersama. |

## 5. Pilihan arah visual — menunggu persetujuan

### A. **Dokumentasi lapangan** (direkomendasikan)

Evolusi visual existing: pertahankan identitas BSM **navy–merah**, Oswald untuk judul dan Plus Jakarta Sans untuk isi, blueprint tipis, layout editorial berirama. Hero **tipografis + logo** sampai ada foto dokumentasi berizin; setelah izin, gunakan satu foto pekerjaan dengan caption spesifik, bukan foto ilustrasi yang diklaim sebagai proyek. Utamakan bukti pekerjaan, lalu cakupan, proses, identitas, dokumen, kontak. Kartu klien/testimoni hanya muncul bila ada izin/bukti. Perubahan struktur moderat, seluruh URL/fitur dipertahankan.

### B. **Profil teknis editorial** (alternatif)

Warna/merek tetap sama, tetapi permukaan terang dan garis teknis lebih dominan; judul ringkas, tabel pengalaman tersaring dan detail spesifikasi lebih menonjol, foto sebagai lembar dokumentasi dengan nomor sumber, bukan latar hero. Cocok untuk pengadaan; lebih banyak kerja restrukturisasi beranda/detail dan pemilihan data tabel sebelum dapat ditayangkan. **Tidak** boleh menampilkan seluruh 34 entri mentah atau nomor kontrak/detail pihak ketiga tanpa izin.

**Batas pilihan:** keduanya **tidak** mengubah stack, basis Neon yang ada, route internal ERP, atau hak cipta aset. Memilih A/B **bukan** persetujuan otomatis untuk menerbitkan logo klien, identitas pekerja, klaim sertifikasi, atau email yang belum dikonfirmasi. Jika tidak memilih, implementasi desain ditahan.

### Sistem desain kandidat A (memanfaatkan token existing)

| Elemen | Spesifikasi rancangan | Pemeriksaan |
|---|---|---|
| Warna | Navy `#0D1040`, navy dalam `#080A2B`, merah aksi `#E01B22`, kertas `#FFFFFF`, latar hangat `#FAF9F5`, teks `#101528`, sekunder `#626B82`. WA hijau hanya untuk aksi WA. | Rasio terhitung: putih/merah 4,83:1; putih/navy 18,02:1; muted/latar hangat 5,05:1. Uji ulang pada elemen nyata, termasuk overlay foto. |
| Huruf | `Oswald` display 600, `Plus Jakarta Sans` body 400–700 (dua font yang sudah ada di repo), bahasa Indonesia. H1 responsif ±42–80 px; H2 ±30–46 px; body 16–18 px, line-height 1,5–1,6. | Hindari teks kecil di atas foto. Batas baris paragraf ±55–65 karakter pada desktop. |
| Grid & ritme | Kontainer maksimum ±1152 px; 12 kolom desktop, 2 kolom tablet, 1 kolom mobile 390 px; jarak 8/16/24/32/48/64 px. Foto unggulan 4:3, dokumentasi boleh 3:2 jika komposisinya mendukung. | Tidak memotong wajah, bukti teknis, papan identitas, atau label keselamatan tanpa review. |
| Komponen | Header sticky, tombol aksi utama, link sekunder, kartu pekerjaan ber-caption, daftar layanan, timeline proses, FAQ, blok alamat/telepon/WA yang terpisah, form dengan error/sukses, PDF berlabel edisi. | Kontras WCAG AA, fokus terlihat, alt akurat, urutan tab logis, status `aria-live`, keyboard operable. |
| Gerak | Transisi ringan ±150–250 ms; animasi dekoratif opsional. | `prefers-reduced-motion: reduce` harus menonaktifkan animasi dekoratif/marquee. Tidak mengandalkan motion untuk memahami isi. |

## 6. Wireframe konseptual (bukan implementasi)

**Beranda desktop (A)**

```text
┌ LOGO BSM ─ Pekerjaan · Layanan · Proses · Tentang · Kontak ─ [Kirim kebutuhan] ┐
│ HERO tipografi: "Kontraktor elektrikal & sipil" [Lihat pekerjaan] [Hubungi WA] │
│ deskripsi berbasis slide 4–6; foto hanya jika izin & sumber jelas               │
├ Pekerjaan terdokumentasi ─ foto utama ber-caption + daftar 3 pekerjaan ────────┤
├ Lingkup layanan ─ Elektrikal | Mekanikal | Pengadaan | Sipil (jika terkonfirmasi)┤
├ Cara kerja ─ brief → peninjauan → pelaksanaan → serah terima (tanpa SLA palsu) ─┤
├ Perusahaan ─ 2014/visi-nilai (versi disetujui) + dua alamat kantor ────────────┤
├ Dokumen vendor ─ ringkasan yang terverifikasi + tautan profil PDF berlabel ─────┤
├ FAQ ringkas ──────────────────────────── kontak (telepon pusat | WA | form) ────┤
└ footer: privasi, alamat, edisi sumber, navigasi ────────────────────────────────┘
```

**Mobile 390 px (A)**

```text
┌ LOGO ─ [Menu] ┐
│ H1 3–5 baris  │
│ ringkasan      │
│ [Hubungi WA]   │
│ [Lihat kerja]  │
│ foto ber-caption (opsional, izin dulu) │
│ pekerjaan: satu kartu per baris        │
│ layanan: daftar bernomor               │
│ proses → profil → dokumen → FAQ        │
│ kontak: Telepon pusat / WhatsApp / form│
└ CTA sticky aman-saluran, tidak tutup form ┘
```

**Profil/detail dan kampanye:** `/profil-perusahaan` menempatkan ringkasan badan usaha → alamat/visi & nilai yang dipilih → daftar pekerjaan berfoto/tautan detail → dokumen **berstatus** (hanya nomor/judul terverifikasi publik) → PDF **dengan tahun yang benar** → ajakan menghubungi. `/layanan/:slug` memuat lingkup yang benar-benar tercatat dan kaitan foto; `/proyek/:id` memuat judul pekerjaan, foto ber-caption, sumber slide, rincian **hanya jika disediakan**. Kampanye mempertahankan form → validasi → ringkasan pesan → tombol eksplisit “Kirim melalui WhatsApp”; tidak memakai label “berhasil dikirim” sebelum pengiriman benar-benar terjadi.

## 7. Peta konten 2026 → halaman (bukti, status, dan aset)

| Slot / halaman | Sumber PPTX atau konfirmasi | Isi yang boleh disusun setelah review | Status/gate sebelum publikasi |
|---|---|---|---|
| Hero beranda + SEO umum | Slide 2, 4–6 | PT Berjaya Sukses Makmur, general contractor & supplier; fokus yang dinyatakan saat ini elektrikal dan sipil. CTA WA terkonfirmasi. | **Siap sebagai rancangan copy**; jangan tambah “tim sendiri”, jumlah proyek, gratis, SLA, atau daftar klien sebagai headline. |
| Tentang, sejarah, visi/nilai | Slide 3–7; akta 15 Sep 2014 disebut slide 7 | Akta tahun 2014, narasi perusahaan berkembang, nilai Amanah/Kompeten/Harmonis/Loyal/Adaptif/Kolaboratif + Profesionalitas/Disiplin sesuai slide 6. | Pilih **satu** redaksi visi/misi final dengan pengguna; jangan menyebut pengalaman sejak 2010. |
| Elektrikal (`/layanan/instalasi`, `/panel`, `/grounding`, `/commissioning`) | Slide 5, 17–18, 20–25, 28–30, 38–41 | Instalasi rumah sakit, jaringan perumahan dan 6/13,8/20 kV, panel MV/LV, trafo, FAT yang tercantum. | Audit per klaim: dokumen tidak membuktikan semua metode kerja rutin, PUIL/SNI sebagai sertifikasi perusahaan, semua lingkup “dikerjakan sendiri”, atau hasil commissioning. Slug existing dipertahankan. |
| Mekanikal / pipa / hidrants / supply (slot layanan tambahan jika disetujui) | Slide 5, 17–18, 26, 31–32, 38, 42–44 | Pekerjaan yang didokumentasikan: pipa injeksi/kompresor, hydrant, valve, komponen migas. | Pisahkan **pengadaan vs jasa**; jangan langsung membuat halaman layanan baru untuk satu foto tanpa konfirmasi layanan aktif. |
| Sipil / produk karoseri / event organizer | Slide 1, 5, 33–37 | Materi menunjukkan label produk/karoseri; EO hanya muncul di sampul. | **Tahan** rincian layanan/toko/klaim fabrikasi sampai perusahaan menegaskan hubungan dan hak gambar. |
| Kartu pekerjaan 1: fasilitas kesehatan | Slide 20–21; calon aset `s20-p03`, `s20-p06`, `s21-p01` | “Dokumentasi instalasi elektrikal fasilitas kesehatan”; caption objektif dari foto. | Izin foto/lokasi & pencocokan dengan pekerjaan perlu disetujui; **bukan** studi kasus RSPAD. Foto interior lebih luas `s21-p01` 1632×757, namun bukan bukti lokasi/proyek tertentu. |
| Kartu pekerjaan 2: jaringan tegangan menengah | Slide 23–25, 28–30; calon `s23-p03`, `s25-p04`, `s29-p03` | Dokumentasi panel MV, kubikel, pengangkatan trafo, jalur 20 kV. | Beberapa foto memuat pekerja; pilih/crop tanpa menyesatkan atau minta izin dan masking. Judul/kapasitas mengikuti sumber slide, bukan asumsi foto. |
| Kartu pekerjaan 3: perumahan | Slide 22; calon `s22-p01` atau `s22-p08` | Dokumentasi kabinet/penerangan lingkungan. | Sumber ±320 px, pakai ukuran kecil atau minta asli; jangan mengklaim detail proyek yang tidak ada. |
| Dokumen vendor | Slide 7, 11–15 | Nomor NIB `0220104260475` tercantum; ringkasan jenis dokumen yang ada dapat disiapkan setelah verifikasi. | **Perlu dokumen asli** untuk AHU, lampiran KBLI, SIUJPTL/IUJPTL, ISO dan e-CHSEMS; jangan publikasi scan NPWP/identitas individu, jangan tulis “aktif” tanpa cek. `KBLI 43211` hanya brosur turunan 2025, tidak ada di daftar teks slide 7. |
| Klien, mitra, testimoni, tim | Slide 5, 9–10, 14, 17–18, 45 | Tabel pengalaman menyebut pihak/lokasi; PT Triguna Mandala disebut mitra pemasaran pada slide 5. | Peta “Market Share”/logo bukan bukti izin atau klien kontraktual; blok klien/testimoni disembunyikan hingga ada izin, kutipan valid dan peran tim. |
| Alamat dan kontak | Slide 5, 7, 45; WhatsApp dari pengguna | Pusat: Komplek Kedamaian Permai Blok II No. 1, Bukit Sangkal, Kalidoni, Palembang 30114; telepon pusat `0821-8396-5979`; cabang: Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Karawang 41360; WA **`6281212659303`**. | **[PERLU DILENGKAPI USER]** nomor telepon cabang (slide 5 `0856-9729-5500` vs slide 45 `0856-9629-5500`); email pusat/cabang dari PPTX **belum dikonfirmasi aktif**; peta/jam kerja tidak ditemukan. Jangan jadikan WA sebagai `tel:` kecuali pengguna juga menyatakan itu nomor telepon. |
| PDF dan galeri | PPTX 2026 slide 20–44; brosur repo `public/company-profile-public-safe-2025.pdf` | Bila disetujui, terbitkan **turunan publik baru** 2026 tanpa scan sensitif, dengan daftar foto asli/enhanced dan ringkasan temuan. | Jangan ubah label PDF 2025 menjadi 2026 tanpa regenerasi/review. Original tertutup terpisah dari WebP/JPG publik; hak pakai, resolusi, dan before–after wajib dipastikan. |

## 8. Titik keputusan dan kelanjutan

1. **Persetujuan desain:** pilih **A (rekomendasi)**, B, atau arah lain; approve IA/wireframe sebelum perubahan layout/konten besar.
2. **Kontak:** konfirmasi nomor telepon cabang atau izinkan disembunyikan; tentukan email aktif untuk pusat/cabang. Nomor WA sudah final dari pengguna dan **tidak** menyelesaikan dua pertanyaan itu.
3. **Materi publik:** berikan izin penggunaan logo BSM, foto proyek (terutama orang/merek), dan nama/logo pihak ketiga secara terpisah; tentukan foto/studi kasus yang benar-benar boleh tayang dan versi visi/misi.
4. **Legal & deploy:** berikan salinan dokumen resolusi cukup/verifikasi masa berlaku, domain kanonis, serta akses/log Vercel untuk error deployment. Jangan keluarkan sertifikat status aktif, scan pajak, atau dokumentasi individu tanpa review.
5. **Setelah izin:** Tahap 3 enhancement foto dengan arsip asli + WebP/JPG + daftar before–after; Tahap 4 peningkatan kode dan migrasi/seed Neon **hanya dengan data terverifikasi**, tanpa mengganti stack/menghapus fitur; Tahap 5 QA, SEO, README, dan panduan Vercel. Commits di branch aktif sesi, bukan membuat branch baru.

**Batas implementasi saat dokumen ini dibuat:** hanya patch kontak faktual dan lockfile build di branch; rancangan A/B, pengolahan foto, perubahan skema Neon dan publikasi belum dikerjakan. Situs live belum diperbarui dan status deploy tetap perlu ditangani.
