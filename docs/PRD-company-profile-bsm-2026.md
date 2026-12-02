# Product Requirements Document (PRD)
## Website & Buku Digital Company Profile PT Berjaya Sukses Makmur (Edisi 2026)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Nama Produk** | Portal Resmi & Buku Eksekutif Digital PT Berjaya Sukses Makmur (`berjaya-company-profile.vercel.app`) |
| **Versi Dokumen** | v2.0 — Selaras Penuh 10 Bab `DAFTAR ISI` Buku Company Profile 2026 |
| **Sumber Kebenaran Utama** | Google Drive: `Company_Profile_BSM_2025_ONWJ Revisi.pptx` (45 Slide, Sampul Edisi 2026) |
| **Bidang Usaha Inti** | General Contractor & Supplier — Mekanikal, Elektrikal, Sipil, Fabrikasi/Karoseri & Trading |
| **Wilayah Operasional** | Kantor Pusat Palembang (Sumatera Selatan) & Kantor Cabang Karawang (Jawa Barat) |
| **Status** | Disetujui & Diimplementasikan ke Production |

---

## 1. Latar Belakang & Tujuan Produk (*Executive Summary & Goals*)

**PT Berjaya Sukses Makmur (BSM)** berdiri sejak **15 September 2014** di Palembang dan telah menangani **34+ paket kontrak konstruksi teknik serta pengadaan** pada sektor hulu migas (Pertamina EP berbagai Field, PHR Zona 1 Jambi), kawasan industri manufaktur (Karawang, Cikarang, Deltamas, GIIC), instansi pemerintah, rumah sakit, hingga kawasan hunian.

Sebelumnya, penyajian Company Profile digital memiliki kesenjangan antara isi asli buku presentasi 45 slide dengan apa yang dilihat pengunjung di Halaman Utama (`/`) maupun di berkas PDF unduhan (`company-profile-public-2026.pdf`), di mana beberapa bab krusial dalam **Daftar Isi (Slide 02)**—seperti **Kata Pengantar, Visi & Misi, Nilai Perusahaan, kelengkapan Data Badan Hukum/SPPKP, katalog mandiri *Our Product*, serta dokumentasi Transmisi RIG Ramba Field**—belum tampil utuh dari pintu depan maupun di dokumen unduhan.

### Sasaran Utama Produk (*Product Objectives*)
1. **Keselarasan 100% dengan 10 Bab `DAFTAR ISI` Buku Resmi (Slide 02):** Baik pengunjung yang membaca **Beranda (`/`)**, menelusuri **Halaman Detail**, maupun mengunduh **Buku PDF (`BSM_Profil_Publik_2026.pdf`)** langsung menemukan seluruh 10 bab resmi secara runtut dan utuh.
2. **Kesiapan Prakualifikasi Vendor & Tender B2B (*Tender-Ready*):** Menyediakan seluruh data administratif dan teknis yang dicari panitia pengadaan (NIB, SK Kemenkumham/AHU, Akta, SPPKP, 21 KBLI, e-CHSEMS Pertamina EP Risiko Sedang & Tinggi, ISO 9001/14001/45001, SIUJPTL/IUJPTL, SKTTK APEI, serta Tabel 34 Pengalaman Kerja).
3. **Konversi Cepat RFQ & Undangan Tender:** Memudahkan calon pemberi kerja di Sumatera maupun Jawa mengirimkan spesifikasi kebutuhan (*Request for Quotation* / BoQ / jadwal survei) langsung ke **WhatsApp Proyek resmi** atau **Email Kantor Palembang / Karawang** tanpa hambatan registrasi akun.
4. **Kepatuhan Privasi Data Personel (UU PDP):** Menampilkan seluruh nomor legalitas badan usaha secara transparan sambil melindungi dokumen mentah yang memuat data pribadi individu (NIK, foto wajah/tanda tangan personel pada sertifikat kompetensi) agar hanya diserahkan dalam paket prakualifikasi resmi.

---

## 2. Target Pengguna (*User Personas*)

| Persona | Peran di Sisi Klien | Kebutuhan Utama Saat Membuka Company Profile | Kriteria Keberhasilan UX |
| :--- | :--- | :--- | :--- |
| **P1 — Procurement / Panitia Tender (SCM)** | Staf/Manajer Pengadaan Migas, BUMN, Pabrik & Rumah Sakit | Memverifikasi badan hukum, kecocokan 21 kode KBLI dengan paket tender, status PKP/SPPKP, alamat kantor, daftar kontrak sejenis, & mengunduh PDF Company Profile untuk lampiran evaluasi vendor. | Menemukan tabel Data Perusahaan lengkap, grup 21 KBLI, filter 34 pengalaman kerja, dan mengunduh PDF 10 bab dalam < 60 detik. |
| **P2 — Evaluator HSE / CSMS** | Tim K3LL / HSSE Kontraktor Hulu Migas & Industri | Memastikan kelulusan **e-CHSEMS PT Pertamina EP** (`9179/PEP/2026` — Risiko Sedang & Tinggi), sertifikasi **ISO 45001:2018 & ISO 14001:2015**, komitmen K3 pada Kata Pengantar, & APD lapangan. | Melihat nomor & masa berlaku e-CHSEMS s.d. Des 2027, Trio ISO, dan bukti foto pelaksanaan ber-APD serta pengujian FAT. |
| **P3 — Project / M&E Engineer** | Insinyur Elektrikal, Mekanikal, Perpipaan & Utilitas Pabrik | Mengevaluasi kapabilitas teknis riil: gardu 13,8 kV, jaringan 6–20 kV SKTM/SUTM & SLO, RMU/trafo, pipa air injeksi, transmisi RIG, hydrant, kompresor, FAT, serta 16 item fabrikasi logam/karoseri. | Membaca cakupan teknis per pilar layanan, melihat katalog bergambar *Our Product*, dan membuka studi dokumentasi proyek/FAT. |
| **P4 — Pemilik Fasilitas & Prinsipal** | Direktur Operasi, Manajer Fasilitas, Mitra Distribusi | Memahami jati diri perusahaan (Kata Pengantar, Visi-Misi, Nilai AKHLAK), kemitraan strategis (PT Triguna Mandala), dan jalur komunikasi langsung pimpinan/kantor cabang. | Mendapatkan gambaran utuh BSM langsung di Beranda (`/`) dan menghubungi kantor Palembang/Karawang sekali klik. |

---

## 3. Pemetaan Penuh 10 Bab `DAFTAR ISI` ke Arsitektur Informasi

Berdasarkan **Slide 02 (`DAFTAR ISI`)** pada buku sumber `Company_Profile_BSM_2025_ONWJ Revisi.pptx`, berikut pemetaan wajib di seluruh kanal produk:

| Bab Daftar Isi | Sumber Slide | Cakupan Konten Wajib | Penempatan di Website | Penempatan di PDF Publik |
| :--- | :--- | :--- | :--- | :--- |
| **01. Daftar Isi** | Slide 02 | Indeks 10 bab resmi Company Profile untuk navigasi cepat pembaca. | Navigasi loncat bab (*Table of Contents*) pada `/profil-perusahaan` & struktur berurutan di `/`. | Halaman 2 (Daftar Isi & Kata Pengantar) |
| **02. Pengantar** | Slide 04 | 4 paragraf komitmen konstruksi BSM: perencanaan-pelaksanaan-pengendalian proyek efektif & efisien, kepatuhan standar K3 & lingkungan kerja, serta sinergi pemasok material, sub-kontraktor, perbankan, dan SDM kompeten. | Ringkasan di `/` + Seksi **Bab 02: Kata Pengantar** utuh di `/profil-perusahaan#pengantar`. | Halaman 2 |
| **03. Profil Perusahaan** | Slide 05 | Identitas BSM sebagai General Contractor & Supplier (Mekanikal, Elektrikal, Sipil, General Supplier & Trading), fokus elektrikal & sipil, kemitraan lokal dengan **PT Triguna Mandala** (Sumsel–Jambi) beserta dukungan jaringan workshop/prinsipal, serta alamat Palembang & Karawang. | Seksi Tentang BSM di `/` + **Bab 03: Profil Perusahaan** di `/profil-perusahaan#profil`. | Halaman 3 |
| **04. Visi dan Misi** | Slide 03 & 06 | **Visi Utama (Slide 03, ejaan diperbaiki):** *"Menjadi salah satu Perusahaan Nasional yang berkembang serta bermanfaat dan mengedepankan etika bisnis yang bisa dipertanggungjawabkan untuk memenuhi kebutuhan Dunia Migas dan Industri."*<br>**4 Misi Utama (Slide 03):** Bisnis sehat & peningkatan aset/omset; perluasan jaringan & pelayanan terbaik migas/industri; bekerja sebagai ibadah; peningkatan kesejahteraan tim. | Seksi **Visi, Misi & Nilai Inti** langsung di Beranda (`/`) + **Bab 04: Visi & Misi** di `/profil-perusahaan#visi-misi`. | Halaman 4 |
| **05. Nilai Perusahaan** | Slide 06 | Prinsip operasional *"Penggunaan Alat Teknologi Industri 4.5, Cepat, Tanggap dan Tanggung Jawab"* + **AKHLAK** (*Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif*) + **Profesionalitas** & **Disiplin**. | Cuplikan di Beranda (`/`) + **Bab 05: Nilai Perusahaan** lengkap di `/profil-perusahaan#nilai-perusahaan`. | Halaman 4 |
| **06. Data Perusahaan** | Slide 07–10 | Akta Pendirian No. 33 (15 Sep 2014, Notaris Juhaedi, SH), Akta Perubahan No. 24.- (09 Okt 2020, Notaris Bambang Ariawan, SH), **SK Badan Hukum `AHU-10.04738.PENDIRIAN-PT.2014`**, **NIB `0220104260475`**, **SPPKP `S-2743PKP/WPJ.03/KP.0203/2015`**, Status PKP & NPWP Terdaftar, **21 Kode KBLI** dalam 3 kelompok izin usaha, jangkauan area, & relasi pemberi kerja. | **Bab 06: Data Perusahaan & 21 KBLI** di `/profil-perusahaan#data-perusahaan` + ringkasan ekosistem klien di `/`. | Halaman 5 |
| **07. Dokumen Perusahaan** | Slide 11–15 | **e-CHSEMS PT Pertamina EP No. 9179/PEP/2026** (Risiko Sedang & Tinggi, berlaku s.d. 22 Des 2027), **ISO 9001:2015**, **ISO 14001:2015**, **ISO 45001:2018**, **SIUJPTL & Rekomendasi Teknis IUJPTL ESDM**, serta **4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan (SKTTK APEI)**. | Bar kredensial atas, kartu sertifikasi di `/profil-perusahaan#dokumen-perusahaan`, & sorotan K3 di `/`. | Halaman 6 |
| **08. Daftar Pengalaman** | Slide 17–18 *(+ 16, 19)* | Seluruh **34 kontrak kerja & pengadaan (2017 s.d. 20 Februari 2026)** dengan filter kata kunci, tahun, dan jenis pekerjaan; ditambah catatan dukungan fasilitas servis/prinsipal mitra. | Cuplikan kontrak terbaru di `/` + Tabel interaktif penuh di `/portofolio#daftar-pengalaman`. | Halaman 7 |
| **09. Our Product** | Slide 33–37 | Katalog **16 Produk Fabrikasi Logam, Tangki, Peralatan Pabrik, Karoseri & Cetakan Sipil** lengkap dengan showcase foto produk asli (Tangki 10.000 L, Tangki 7.000 L, Tangki Gandeng, Tangki CPO, Karoseri Tangki & Bak Mobil, Bak Dump, Body Conveyor, Thrusher Drum, ID Fan Blower, Shell Cyclone, Lori 2,75 Ton, Trailer UCB, Bucket SK 200, Bucket Chipping, Mal U-Ditch). | Seksi mandiri **Katalog *Our Product* (Fabrikasi & Karoseri)** di `/`, `/layanan#our-product`, dan `/layanan/fabrikasi-karoseri`. | Halaman 8 |
| **10. Dokumentasi Pekerjaan** | Slide 20–32 & 38–44 | **9 klaster studi dokumentasi lapangan** (Gardu 13,8 kV Pendopo, Jaringan MV 6–20 kV & SLO, Panel Switchgear/RMU/Trafo, Elektrikal RS, Pipa Air Injeksi Migas, **Transmisi RIG Pertamina EP Ramba Field**, Fire Tube & Heater Treater, Sistem Hydrant & Kompresor, Distribusi Listrik Perumahan) + **25 foto Galeri Lapangan & FAT**. | Klaster unggulan & galeri di `/`, seluruh 9 studi proyek di `/portofolio` & `/proyek/$id`, serta 25 foto + *lightbox* di `/galeri`. | Halaman 9 & 10 (beserta Kontak Resmi) |

---

## 4. Keputusan Bisnis & Kebijakan Konten (*Governance & Content Rules*)

1. **Penetapan Redaksi Visi & Misi:**
   - Menggunakan redaksi lengkap **Slide 03** (1 pernyataan Visi komprehensif + 4 poin Misi terukur) dengan perbaikan koreksi ejaan *"Indutri"* menjadi *"Industri"*, serta menempatkan rumusan padat **Slide 06** sebagai fokus sasaran operasional.
2. **Penanganan Materi *Workshop* (Slide 16) & *Turbo Generator / AVR* (Slide 19):**
   - Disajikan secara transparan sebagai **dukungan jaringan kemitraan teknis & prinsipal pemasaran (melalui kolaborasi dengan PT Triguna Mandala)** untuk kebutuhan servis peralatan berputar, elektrikal daya besar, dan suplai suku cadang—bukan diklaim sepihak sebagai pabrik milik sendiri tanpa atribusi.
3. **Fokus Lini Bisnis Kontraktor & Supplier (Tanpa *Event Organizer*):**
   - Frasa *"Event Organizer"* yang hanya muncul sekali di sampul tidak ditampilkan pada penawaran utama agar pemosisian merek BSM tajam dan kredibel di mata panitia tender teknik, migas, dan manufaktur.
4. **Kontak Resmi Kantor Pusat & Cabang:**
   - **Kantor Pusat Palembang:** Telepon kantor `0821-8396-5979`, Email `ptbsm.inc@gmail.com`.
   - **Kantor Cabang Karawang & Jalur Cepat Proyek:** WhatsApp Proyek terkonfirmasi `+62 812-1265-9303` (`0812-1265-9303`) dan Email `ptbsmjakarta.inc@gmail.com` (nomor cabang pada slide lama yang berbeda 1 digit tidak ditayangkan agar tidak terjadi salah sambung).
5. **Pemisahan Klien Kontrak Tercatat vs Relasi Industri:**
   - Pemberi kerja yang tercantum di Tabel Pengalaman 34 Kontrak dipisahkan secara jujur dari entitas industri/migas yang tercantum pada halaman relasi profil perusahaan.

---

## 5. Kebutuhan Fungsional & Non-Fungsional (*System Requirements*)

### 5.1 Kebutuhan Fungsional (*Functional Requirements*)
- **FR-01 (Beranda Komprehensif):** Halaman `/` wajib menampilkan alur eksekutif lengkap mencakup Hero Kredensial, Kata Pengantar & Profil Singkat, Visi-Misi & Nilai AKHLAK, 5 Pilar Layanan, Katalog Bergambar *Our Product*, Proyek & Kontrak Utama, Sertifikasi Legalitas, dan Kontak 2 Kantor.
- **FR-02 (Navigasi 10 Bab Daftar Isi di `/profil-perusahaan`):** Menyediakan daftar isi interaktif (*anchor navigation*) menuju Bab Pengantar, Profil, Visi-Misi, Nilai Perusahaan, Data Perusahaan (termasuk AHU & SPPKP), Dokumen Sertifikasi, Tim Kompetensi, dan Unduhan Buku PDF.
- **FR-03 (Katalog Mandiri *Our Product*):** Menampilkan kartu visual berfoto untuk produk unggulan fabrikasi & karoseri beserta daftar lengkap 16 item produksi bengkel dan tombol permintaan harga (*Request Quotation*).
- **FR-04 (Pencarian & Filter 34 Pengalaman Kerja):** Mendukung pencarian *real-time*, filter tahun (`2017`–`2026`), filter kategori jasa vs pengadaan, tampilan tabel 5 kolom di desktop, dan kartu kontrak bertumpuk di ponsel (`< 768px`).
- **FR-05 (Dokumentasi 9 Klaster Proyek & 25 Foto Galeri/FAT):** Mencakup klaster **Instalasi Transmisi RIG Pertamina EP Ramba Field** serta fitur *lightbox* beraksesibilitas keyboard (`Esc`, `←`, `→`) dengan penguncian *body scroll*.
- **FR-06 (Generator Brief RFQ Palembang/Karawang):** Menyusun format pesan RFQ terstruktur di sisi klien (*client-side*, tanpa menyimpan data sensitif di server publik) menuju WhatsApp resmi atau `mailto:` kantor tujuan.
- **FR-07 (Buku PDF Company Profile 2026 — 10 Halaman):** Berkas `/company-profile-public-2026.pdf` memuat 10 halaman A4 profesional yang merepresentasikan ke-10 bab Daftar Isi lengkap beserta pratinjau halaman di `/profil-perusahaan`.

### 5.2 Kebutuhan Non-Fungsional (*Non-Functional Requirements*)
- **NFR-01 (Database & Ketahanan Data):** Seluruh data dimuat melalui PostgreSQL skema terisolasi `bsm_profile.*` (Neon PostgreSQL di Production & PGLite di lingkungan lokal) dengan *fallback* otomatis bebas gagal ke `DEFAULT_SITE_BUNDLE`.
- **NFR-02 (Performa & Anggaran Media):** Setiap aset foto dokumentasi tersedia dalam pasangan `.webp` + `.jpg` teroptimasi dengan ukuran berkas `<= 500 KB` per aset.
- **NFR-03 (Aksesibilitas & Responsivitas):** Rasio kontras minimal WCAG AA (`>= 4.5:1`), `.skip-link` khusus navigasi keyboard, hierarki `z-index` terstandar (`.z-nav`, `.z-cta`, `.z-toast`, `.z-modal`), dan bebas *horizontal overflow* mulai lebar layar `360px`.
- **NFR-04 (SEO & Struktur Data):** Menyertakan `sitemap.xml` seluruh rute publik, `robots.txt` (memblokir `/erp`), *Open Graph card* (`/og.jpg`), serta skema JSON-LD (`Organization`, `Service`, `CreativeWork/Project`, `BreadcrumbList`).

---

## 6. Roadmap Pengayaan Data Berikutnya (*Phase 2 Enhancements*)
Untuk semakin memperkuat daya saing BSM pada tender korporasi skala besar di masa mendatang, materi berikut disiapkan slotnya apabila dokumen sumber tambahan tersedia dari manajemen:
1. **Bagan Struktur Organisasi & Profil Personel Kunci** *(Direktur, Manajer Teknik, Ahli K3 Umum/Migas, Penanggung Jawab Teknik Kelistrikan)*.
2. **Daftar Inventaris Peralatan Konstruksi & Alat Uji** *(mesin las, crane/rigging, alat uji tahanan isolasi/pembumian, kapasitas mesin workshop)*.
3. **Lembar Kebijakan K3LL (*Signed HSE Policy*) & Statistik Jam Kerja Aman (*Safe Man-Hours*)**.
4. **Surat Referensi / Berita Acara Serah Terima (BAST) Pilihan** yang telah mendapat persetujuan publikasi dari pemberi kerja.
