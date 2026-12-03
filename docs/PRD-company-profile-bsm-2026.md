# Product Requirements Document (PRD)
## Website Marketing B2B PT Berjaya Sukses Makmur (v3.0 — Curated & Differentiated UX)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Nama Produk** | Portal Marketing & Akuisisi Klien B2B PT Berjaya Sukses Makmur (`berjaya-company-profile.vercel.app`) |
| **Versi Dokumen** | v3.0 — Kurasi Relevansi Marketing B2B & Diferensiasi UI/UX Antar-Halaman |
| **Tujuan Bisnis Utama** | Mengonversi calon klien korporasi, industri manufaktur, & migas menjadi permintaan penawaran (*RFQ / BoQ / Undangan Tender*) |
| **Sumber Data Dasar** | Materi terkurasi dari `Company_Profile_BSM_2025_ONWJ Revisi.pptx` (dipilah sesuai relevansi akuisisi klien) |

---

## 1. Filosofi Produk: Website Marketing vs. Buku Cetak

Buku presentasi Company Profile (45 slide PowerPoint) dirancang sebagai dokumen bacaan formal untuk lampiran administrasi, sehingga memuat halaman seperti *Daftar Isi*, *Kata Pengantar panjang*, hingga *rincian akta notaris*. Apabila seluruh isi buku dipindahkan mentah-mentah ke Halaman Utama (*Beranda*), pengunjung calon klien justru kewalahan membaca dinding teks kaku dan gagal menangkap nilai jual utama perusahaan.

Oleh karena itu, arsitektur v3.0 menerapkan dua prinsip tegas:
1. **Kurasi Ketat Berorientasi Calon Klien (*Relevance Filtering*):**
   - **Ditampilkan di Garis Depan (Beranda):** Hanya proposisi nilai bisnis, solusi berbasis masalah fasilitas klien, angka bukti kapasitas (`34+ kontrak`, `10,39 MVA`, `e-CHSEMS Risiko Tinggi`), 3 sorotan proyek strategis, dan jalur cepat RFQ wilayah Sumatera/Jawa.
   - **Dipadatkan ke Halaman Kredensial (`/profil-perusahaan`):** Data Akta/AHU/SPPKP, 21 KBLI (dalam *accordion* ringkas), sertifikasi ISO/SIUJPTL, serta ringkasan Visi-Misi & nilai kerja ditempatkan khusus bagi panitia prakualifikasi vendor yang memang membutuhkannya.
   - **Dihapus dari UI Website:** Label kaku ala buku cetak (*"Bab 01 Daftar Isi"*, *"Bab 02"*, dst.), pengulangan paragraf *Kata Pengantar* yang redundan, serta duplikasi kartu yang sama di banyak halaman. (Format buku lengkap tetap tersedia melalui unduhan **PDF 10 Halaman** untuk lampiran tender).
2. **Diferensiasi Tegas UI/UX & Aksi di Setiap Halaman (*Zero Page Cloning*):**
   - Setiap halaman dilarang menggunakan pola *Hero Kotak Foto + Grid Kartu 3 Kolom* yang seragam. Masing-masing halaman wajib memiliki **tujuan berbeda**, **pola tata letak berbeda**, dan **interaksi pengguna berbeda**.

---

## 2. Matriks Pembeda Antar-Halaman (*Page Differentiation Contract*)

| Halaman | Fungsi Utama bagi Calon Klien | Pola Visual & Interaksi Unik (Pembeda UI/UX) | Aksi Konversi Utama (CTA) |
| :--- | :--- | :--- | :--- |
| **Beranda (`/`)** | **Pitch Deck Akuisisi Klien (30 Detik)** — Meyakinkan pengunjung baru bahwa BSM adalah kontraktor yang tepat untuk kebutuhan fasilitas mereka. | • **Hero Pitch + Pita Klien Terbukti**<br>• **Interactive Sector Solution Switcher** (4 Tab Kebutuhan Klien: *Pabrik*, *Hulu Migas*, *Rumah Sakit/Kawasan*, *Fabrikasi*)<br>• **Asymmetric Bento 3 Proyek Unggulan** (1 kartu utama gelap + 2 kartu tumpuk)<br>• **Split Regional Dispatch** (Pilih Palembang atau Karawang). | Klik sektor → **Minta Estimasi Sektor Ini** (otomatis mengisi lingkup di `/kontak?scope=...`). |
| **Layanan & Produk (`/layanan`)** | **Eksplorasi Spesifikasi Teknis & Katalog Bengkel** — Tempat Engineer & Procurement memeriksa *scope* pekerjaan dan item fabrikasi. | • **Header Kompak Tanpa Foto Hero Klise**<br>• **Interactive Split Master-Detail Explorer**: Daftar 7 spesialisasi di kiri, *Live Technical Spec Sheet* (cakupan + tahapan uji FAT/SLO) di kanan<br>• **Filterable Workshop Catalog**: 6 kartu produk bergambar + filter kategori 16 item bengkel. | **Minta Penawaran / BoQ Layanan Ini** atau **Pesan Fabrikasi Custom**. |
| **Portofolio (`/portofolio`)** | **Bukti Kinerja, Studi Kasus & Audit Kontrak** — Tempat Panitia Tender memverifikasi rekam jejak proyek, kapasitas, klien, & tahun. | • **Track-Record KPI Dashboard Header** (*34 Kontrak*, *26 Migas*, *8 Industri*, *10,39 MVA*)<br>• **Horizontal Case-Study Strips** dengan matriks 3 kolom: *1. Kebutuhan Lapangan → 2. Pendekatan Teknis → 3. Hasil Terukur*<br>• **Ledger Pencarian & Filter 34 Kontrak**. | **Minta Lampiran Referensi Kontrak untuk Tender** (`/kontak?intent=...`). |
| **Galeri (`/galeri`)** | **Inspeksi Visual Tanpa Basa-basi Teks** — Melihat langsung kualitas pengerjaan ruang panel, gardu, perpipaan, APD, dan bengkel. | • **Langsung Dinding Foto di Atas Lipatan (*Above-the-Fold*, Tanpa Hero Besar!)**<br>• **Dark Asymmetric Bento Photo Wall** tanpa kotak teks putih berulang di bawah tiap foto (judul muncul via *overlay* bersih)<br>• **Fullscreen Lightbox Inspector** dengan navigasi keyboard. | **Perbesar & Inspeksi Foto Asli** → *Tanyakan Pekerjaan Serupa*. |
| **Tentang Kami (`/profil-perusahaan`)** | **Dossier Kredensial & Prakualifikasi Vendor** — Tempat tim legal/SCM memeriksa izin usaha, KBLI, K3, & mengunduh PDF. | • **Header Dossier + Anchor Jump Bar**<br>• **2 Paragraf Tajam Identitas + Kemitraan PT Triguna Mandala + Strip Ringkas Nilai Kerja**<br>• **Kartu Sertifikasi ISO/e-CHSEMS + Tabel Badan Hukum + Accordion 21 KBLI**<br>• **Rak Unduhan Buku PDF**. | **Unduh Buku PDF Resmi** atau **Minta Paket Dokumen Vendor (CIVD)**. |
| **Kontak (`/kontak`)** | **Komposer Brief RFQ Kontekstual** — Mengubah minat menjadi pesan RFQ terstruktur ke WhatsApp / Email cabang terkait. | • **Pre-filled Contextual Form**: Membaca parameter `?scope=`, `?intent=`, dan `?region=` dari halaman sebelumnya sehingga calon klien tidak perlu mengetik ulang pilihannya. | **Kirim Brief via WhatsApp Resmi** atau **Kirim Email Penawaran**. |

---

## 3. Aturan Tata Kelola Konten & Keamanan Publikasi
1. **Akurasi Kredensial Tanpa Klaim Berlebihan:** Menampilkan kemitraan regional bersama **PT Triguna Mandala** secara jujur, memisahkan klien kontrak tercatat (2017–2026) dari relasi buku profil, serta menghilangkan lini *Event Organizer* agar fokus B2B tajam.
2. **Kontak Terkonfirmasi:** Kantor Pusat Palembang (`0821-8396-5979`, `ptbsm.inc@gmail.com`) dan Kantor Cabang Karawang / WhatsApp Proyek (`+62 812-1265-9303`, `ptbsmjakarta.inc@gmail.com`).
3. **Perlindungan Privasi Personel:** Nomor badan hukum korporat (`NIB`, `AHU`, `SPPKP`, `e-CHSEMS`) ditampilkan transparan, sedangkan pindaian mentah yang memuat NIK/data pribadi individu tidak dipublikasikan di ruang terbuka.
