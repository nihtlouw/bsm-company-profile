# Tahap 1 — Analisis Company Profile PT Berjaya Sukses Makmur

> **Arsip Tahap 1.** Status “belum membuat desain/mengubah website” pada laporan ini menggambarkan tahap analisis saat ditulis. Implementasi arah A dimulai kemudian; lihat [laporan media](./tahap-3-media-before-after-2026.md) dan [QA/deploy](./tahap-4-5-qa-deploy-2026.md). Temuan sumber tetap digunakan, tanpa menganggap izin foto atau sertifikat telah diverifikasi.

**Status:** teks PPTX, tabel pengalaman, dan inventaris gambar telah dianalisis; **transkripsi lengkap tabel pada scan lampiran NIB dan detail kecil sertifikat belum dapat dipastikan karena resolusi sumber**, sehingga Tahap 1 masih bersyarat untuk bagian legal tersebut. Verifikasi dokumen, hak pakai aset, dan kontak tetap diperlukan sebelum publikasi. **Belum** membuat desain, mengubah website, memproses foto, atau melakukan seeding database.

| Aspek sumber | Temuan |
|---|---|
| Materi yang diberikan | [Google Drive — `Company_Profile_BSM_2025_ONWJ Revisi.pptx`](https://docs.google.com/presentation/d/1BqyAjeX02C5PaqUnuTFmkJKzgavSa8Nu/edit); **PowerPoint**, bukan PDF. |
| Edisi | Sampul bertuliskan **2026** meskipun nama berkas memuat `2025`. Ada tabel pekerjaan sampai **20 Februari 2026**. |
| Cakupan | 45 slide; teks PPTX dan objek gambar, termasuk di dalam *group*, diperiksa. Tabel pengalaman berupa gambar dipindai/OCR dan diperiksa secara visual. Dokumen legal dipindai sebagian, tetapi beberapa karakter terlalu kecil untuk transkripsi yang dapat diandalkan. |
| Inventaris gambar | **166 penempatan objek gambar**, **159 berkas unik**: termasuk **112 objek yang memuat foto** (109 berkas unik), pindai legalitas, logo, peta, grafis, dan tangkapan layar tabel. Satu objek komposit dapat berisi beberapa foto. [Lihat inventaris 166 objek](./inventaris-visual-company-profile-2026.md). |
| Dokumen lain di repo | `public/company-profile-public-safe-2025.pdf` adalah **brosur turunan 8 halaman**, bukan file sumber yang diberikan. Isinya, termasuk email dan kontak, tidak dipakai untuk mengisi kekosongan atau menimpa PPTX 2026. |

> **Cara membaca laporan:** `slide N` merujuk ke nomor slide PPTX (mulai dari 1). `sNN-pNN` adalah ID objek gambar dalam [inventaris visual](./inventaris-visual-company-profile-2026.md). *Tercantum di bahan* tidak berarti sudah terverifikasi secara eksternal, menjadi klien kontraktual, dapat dipublikasikan, atau mencerminkan kondisi perusahaan saat ini. Salah eja yang ada di sumber dipertahankan pada transkripsi tabel, bukan dipakai sebagai copy website.

## 1. Informasi perusahaan dan riwayat

| Elemen | Hasil ekstraksi | Sumber / batasan |
|---|---|---|
| Nama | **PT Berjaya Sukses Makmur**; singkatan visual **BSM**. | Slide 2, 5, 7, 45. |
| Logo | Lambang lengkung **merah** dan huruf **BSM biru tua**; muncul sebagai `s01-p04`, `s45-p07`, `s45-p10`. Logo `public/logo-bsm.png` di repo tampak serupa secara visual, tetapi file sumber/logo master dan izin penggunaan tetap perlu dikonfirmasi. | Slide 1, 45. |
| Deskriptor/tagline yang tercetak | “general contractor & supplier”; sampul: “Mechanical – Electrical – Contractor – General Supplier – Civil - Trading & Event Organizer”. Footer sering memakai “Mekanikal – Elekrikal – Kontraktor – General Supplier – Civil & Trading”. | Slide 1–3 dan footer berbagai slide. “Event Organizer” hanya tampil pada sampul, **belum ada rincian layanan**. |
| Tahun berdiri | **2014** tercantum sebagai tahun pada akta pendirian (**15 September 2014**), juga sebagai “Tahun Berdiri” pada scan e-CHSEMS. | Slide 7 dan gambar `s15-p01`. Jangan menyebut jumlah tahun operasional atau tanggal mulai operasi yang tidak ada. |
| Perubahan badan hukum | Akta perubahan no. **24.-**, notaris **Bambang Ariawan, SH.**, tanggal **09 Oktober 2020**. | Slide 7; nomor perlu dicocokkan dengan salinan akta. |
| Bidang usaha menurut profil | Mekanikal, elektrikal, kontraktor, general supplier, sipil, trading. Teks profil menyatakan fokus saat ini **elektrikal dan sipil**, serta melayani kebutuhan mitra lain. | Slide 4–6. |
| Segmen yang disebut | Perusahaan kecil, menengah dan besar, sektor swasta dan pemerintah; visi menyebut migas dan industri. | Slide 3, 5–6. |
| Kerja sama yang dinyatakan | BSM menyebut kerja sama dengan **PT Triguna Mandala** (Jakarta) sebagai *local partner* pemasaran di **Sumatera Selatan sampai Jambi**. | Slide 5. Rincian merek/kontrak/masa berlaku kerja sama tidak dicantumkan. |
| Sejarah naratif | Profil menggambarkan BSM sebagai perusahaan berkembang yang belajar dari pengalaman tahun ke tahun; pengantar menekankan perencanaan, pelaksanaan, pengendalian konstruksi, manajemen efektif/efisien, K3 dan lingkungan kerja, serta dukungan pemasok, subkontraktor, perbankan dan SDM. | Slide 4–5. Tidak ada kronologi tahun demi tahun, pendiri bernama, atau jumlah proyek terverifikasi. |

### Visi dan misi — ada dua redaksi dalam buku

| Materi | Redaksi dalam sumber | Rujukan |
|---|---|---|
| Visi versi panjang | “Menjadi salah satu Perusahaan Nasional yang berkembang serta bermanfaat dan mengedepankan etika bisnis yang bisa dipertanggung jawabkan untuk memenuhi kebutuhan Dunia Migas, dan Indutri.” | Slide 3. “Indutri” adalah ejaan di sumber. |
| Visi versi ringkas | “Menjadi Perusahaan Yang Berkembang dan Bermanfaat untuk Memenuhi Kebutuhan Migas dan dunia Industri.” | Slide 6. |
| Misi versi panjang | “Membangun bisnis yang sehat. Meningkatkan Aset dan Omset Perusahaan.”; “Meluaskan jaringan serta memberikan pelayanan yang baik di Bidang Migas dan Indutri”; “Bekerja serta beribadah”; “Memberikan dan meningkatkan kesejahteraan tim Perusahaan.” | Slide 3. |
| Misi versi ringkas | “Membangun Bisnis dan Aset Produk Pelayanan yang Luas Kepada dunia Industri.” | Slide 6; kalimat sumber tidak jelas secara tata bahasa, perlu persetujuan redaksi sebelum tayang. |

| Nilai yang tertulis | Penjelasan ringkas sesuai buku | Sumber |
|---|---|---|
| Amanah | Memegang teguh kepercayaan yang diberikan. | Slide 6. |
| Kompeten | Terus mengembangkan kapasitas. | Slide 6. |
| Harmonis | Saling peduli dan menghargai perbedaan. | Slide 6. |
| Loyal | Berdedikasi dan mengutamakan kepentingan bersama. | Slide 6. |
| Adaptif | Berinovasi dan antusias menghadapi perubahan. | Slide 6. |
| Kolaboratif | Membangun kerja sama yang sinergis. | Slide 6. |
| Profesionalitas; Disiplin | Keduanya disebut; disiplin dijelaskan sebagai “melakukan proses pekerjaan dengan tepat waktu”. | Slide 6. |

Slide 6 juga memuat frasa **“Penggunaan Alat Teknologi Industri 4.5, Cepat, Tanggap Dan Tanggung jawab.”** Angka `4.5` dipertahankan sesuai sumber, **jangan otomatis diubah menjadi 4.0** tanpa konfirmasi.

## 2. Layanan, produk, dan keunggulan yang *benar-benar disebut*

| Kelompok | Isi yang didukung sumber | Slide | Batasan klaim |
|---|---|---:|---|
| Kontraktor elektrikal / distribusi | Instalasi listrik rumah sakit; jaringan perumahan; jaringan 6 kV, 13,8 kV dan 20 kV SKTM–SUTM; jaringan Pertamina EP Pendopo Field 13,8 kV; pekerjaan gardu, RMU, panel LV/MV, trafo dan kabel dalam tabel pengalaman. | 5, 17–18, 20–25, 28–30, 38–41 | Tidak ada metode, volume, nilai kontrak, atau outcome terukur untuk masing-masing foto. |
| Mekanikal dan perpipaan | Instalasi perpipaan air injeksi, sistem hydrant/pemadam kebakaran, jaringan pipa kompresor, fire tube, serta perbaikan heater treater yang diberi judul dalam dokumentasi. | 26, 31–32, 38, 42–44 | Jangan menganggap semua foto menunjukkan layanan rutin yang tersedia saat ini. |
| General supplier / trading | Tabel pengalaman menyebut pengadaan suku cadang, *valve*, instrumentasi, material kabel, dan komponen produksi migas. | 5, 17–18 | Tabel memuat pembelian dan pengadaan; **34 baris bukan 34 proyek konstruksi unik**. |
| Sipil / karoseri / produk fabrikasi | Foto produk/peralatan dan karoseri dengan 16 kelompok label di slide 33–37 (rinci di bawah). | 33–37 | Belum jelas apakah BSM menjual, memproduksi, memperbaiki, atau hanya mendokumentasikannya; ada merek pihak ketiga pada foto. |
| FAT / pengujian | Caption menyebut FAT valve, panel MV, *battery charger*, fire tube dan heater treater. | 38–44 | Bukti visual aktivitas tersedia; prosedur/hasil uji formal tidak disertakan. |
| Event organizer | Hanya muncul pada baris layanan sampul. | 1 | **[PERLU DILENGKAPI USER]** contoh layanan, cakupan, dan persetujuan untuk ditayangkan. |
| Workshop dan turbo generator | Ada grafis “Our Services Workshop”, klaim 3 workshop, serta grafis turbo generator >30 MW dan “More than 100 Installed Base in Indonesia”. | 16, 19 | **Belum ada atribusi yang mengikatnya ke BSM**; kemungkinan materi pemasok/mitra. Jangan menjadikannya keunggulan/angka BSM sebelum ada bukti. |

**Seluruh label produk/peralatan pada slide 33–37:**

| Slide | Label yang tercetak |
|---:|---|
| 33 | Tangki 10.000 liter; lori 2,75 ton; trailer gandeng UCB; bucket SK 200 Kobelco. |
| 34 | Karoseri perbaikan tangki mobil. |
| 35 | Karoseri perbaikan bak mobil; body conveyor; tangki 7.000 liter. |
| 36 | Tangki gandeng; thrusher drum; ID fan blower; bucket chipping; tangki mobil untuk CPO. |
| 37 | Sheel cyclone; U-ditch / mal gorong-gorong; bak dump mobil. |

**Materi gambar yang bukan teks biasa, namun terbaca:** slide 16 menyatakan workshop memiliki *test bench*, *overhead crane* dan CCTV; menyebut Jakarta, Balikpapan dan Surabaya, masing-masing sekitar **400 m²**, serta akses akhir pekan sesuai permintaan. Slide 19 menyebut **“Turbo Generator > 30MW”**, generator 2/4 kutub, *“Prismic Excitation System (AVR) for Static and Brushless Generator”*, **“More than 100 Installed Base in Indonesia”**, dan dukungan teknisi servis. Semua itu **klaim yang tercetak pada grafis**, bukan fakta BSM yang aman dipublikasikan tanpa atribusi/konfirmasi.

| Keunggulan/nilai jual yang memang dinyatakan | Sumber | Cara aman memakainya |
|---|---:|---|
| Mengutamakan mutu, kepercayaan, profesionalitas dan integritas. | 5–6 | Sebagai komitmen perusahaan, bukan skor kepuasan atau klaim sertifikasi tambahan. |
| Perencanaan, pelaksanaan dan pengendalian proyek dengan perhatian pada K3 dan lingkungan kerja. | 4 | Sebagai pendekatan kerja; bukan klaim “zero accident” atau standar teknis yang tidak disebut. |
| Dukungan mitra pemasok, subkontraktor, perbankan dan SDM. | 4 | Tanpa mengarang jumlah personel/mitra. |
| Fokus elektrikal dan sipil; kerja sama pemasaran dengan PT Triguna Mandala. | 5 | Butuh konfirmasi terbaru untuk menyebut kemitraan aktif. |

## 3. Portofolio, klien, dan visual pekerjaan

### Kumpulan dokumentasi berdasarkan judul slide

| Slide | Judul / segmen yang tertulis | Isi visual yang terlihat | Jumlah objek gambar |
|---:|---|---|---:|
| 20–21 | Instalasi electrical rumah sakit | Plafon/jalur kabel, area perawatan, koridor dan lobi. | 9 |
| 22 | Instalasi jaringan electrical perumahan | Kabinet distribusi, kawasan rumah dan penerangan jalan. | 9 |
| 23 | Jaringan electrical 6 kV, 13,8 kV, 20 kV SKTM–SUTM | Panel/kubikel, gudang perlengkapan, transformator. | 5 |
| 24–25 | Instalasi jaringan electrical Pertamina EP Pendopo Field 13,8 kV | Bangunan gardu, panel MV dan pekerja ber-APD. | 8 |
| 26 | Instalasi perpipaan air injeksi Pertamina EP Prabumulih Field | Satu komposit berisi **5 subfoto** pipa/pekerja. | 1 |
| 27 | Instalasi transmisi RIG Pertamina EP Ramba Field | Satu komposit berisi **5 subfoto** peralatan/rig. | 1 |
| 28–30 | Instalasi jaringan electrical 20 kV SKTM–SUTM | Tiang/jaringan, kabel, pengangkatan trafo, terminasi dan pengujian. | 18 |
| 31 | Instalasi jaringan sistem hydrant/pemadam kebakaran | Hydrant, pompa, selang, panel alarm kebakaran. | 7 |
| 32 | Instalasi jaringan pipa kompresor | Tangki, kompresor, katup, manometer dan pipa. | 4 |
| 38 | FAT valve — pipa air injeksi Pertamina EP Zona 4 Prabumulih Field | Satu komposit berisi 3 subfoto. | 1 |
| 39 | FAT panel MV — upgrading gardu Pendopo Field | Satu komposit berisi 4 subfoto. | 1 |
| 40 | FAT battery charger/panel MV — Pendopo Field | Satu komposit berisi 3 subfoto. | 1 |
| 41 | FAT jaringan electrical — upgrading gardu Pendopo Field | Satu komposit berisi 5 subfoto. | 1 |
| 42–44 | Fire tube dan perbaikan heater treater — Ramba Field/SP Tanjung Laban | 12 objek; **ketiga foto slide 44 identik dengan slide 42**. Beberapa foto FAT bertanda lokasi/tanggal workshop, bukan otomatis lokasi proyek akhir. | 12 |

**Tabel pengalaman:** 34 entri pada slide 17–18 (`s17-p02`, duplikat `s18-p02`, dan `s18-p03`). Gambar tabel dibaca dengan OCR lalu dicocokkan secara visual. Kolom “Lokasi” kadang berisi **nama perusahaan**, bukan lokasi geografis. Tanggal di sumber bercampur `M/D/YYYY` dan `D/M/YYYY`; **tidak dinormalisasi** agar tidak menebak hari/bulan. Baris 33–34 menggambarkan material dan jasa pada uraian serupa, jadi jangan menghitungnya sebagai dua proyek terpisah tanpa konfirmasi.

| No. | Tanggal sesuai gambar | Pekerjaan sesuai gambar (ejaan sumber) | “Lokasi” sesuai gambar |
|---:|---|---|---|
| 1 | 1/8/2017 | UPGRADING FASILITAS PRODUKSI BOSSTER STATION NIRU C/W, MATERIAL VALVE, PLANK DAN FITHING, LIMAU FILED ASET 2 PT. PERTAMINA EP | PT. PERTAMINA LIMAU FIELD |
| 2 | 8/10/2018 | PENGADAAN GAS COLLER UNTUK KEBUTUHAN RELOKASI COMPRESSOR SKG LEMBAK KE SP OGAN (POFD OGAN PHASE 2) | PT PERTAMINA JAMBI FIELD |
| 3 | 9/20/2019 | JASA PENAMBAHAN PANEL LOW VOLTAGE SWITCH GEAR DI SKG XI LEMBAK PT. PERTAMINA EP ASET 2 PRABUMULIH FIELD | PT PERTAMINA PRABUMULIH FIELD |
| 4 | 2/6/2020 | PENGGANTIAN SPARE PART ELMOT POMPA IDP DAN PEMASANGAN KABEL LEADER DI SP6 TALANG JIMAR PRABUMULIH FIELD ASET 2 PT. PERTAMINA EP | PT PERTAMINA PRABUMULIH FIELD |
| 5 | 12/31/2020 | PENGADAAN DAN INSTALASI AUTO RECLOUSER UNTUK SEGMENTASI PROTEKSI JARINGAN LISTRIK TEGANGAN MENENGAH DI AREA RAMBA CAMP PT. PERTAMINA EP FIELD RAMBA | PT. PERTAMINA RAMBA FIELD |
| 6 | 3/10/2022 | PENGADAAN SPARE PART POMPA CHEMICAL SERIES 5000 | PT PERTAMINA PRABUMULIH FIELD |
| 7 | 14/03/2022 | PENYEDIAAN SPARE PARTS LIQUID LEVEL CONTROLLER DAN PRESSURE CONTROLLER | PT PERTAMINA PRABUMULIH FIELD |
| 8 | 4/4/2022 | PEMELIHARAAN PERALATAN INSTRUMENTASI DI SP LEMBAK, SP I GNK & SPK II GNK | PT PERTAMINA PRABUMULIH FIELD |
| 9 | 15/06/2022 | PENGADAAN MATERIAL BIGJOE, CONNECTOR, FITTING, VALVE & TUBE | PT PERTAMINA PRABUMULIH FIELD |
| 10 | 18/08/2022 | PENGADAAN MATERIAL SCRAPER DISC HEAVY DUTY 28 IN PT PERTAMINA PENDOPO FIELD | PT PERTAMINA PENDOPO FIELD |
| 11 | 11/18/2022 | PENGGANTIAN PANEL DISTRIBUSI LOW VOLTAGE SP PBM, SKG PBM, PPP, PERKANTORAN PRABUMULIH ASET 2 PT. PERTAMINA EP | PT PERTAMINA PRABUMULIH FIELD |
| 12 | 24/11/2022 | PENGADAAN CONNECTOR, FITTING, VALVE & TUBE INSTRUMENT | PT PERTAMINA PRABUMULIH FIELD |
| 13 | 28/11/2022 | PENGADAAN BIGJOE FISHER 630 SIZE 2" | PT PERTAMINA PRABUMULIH FIELD |
| 14 | 30/01/2023 | PENGADAAN SPARE PART FLOW RECORDER | PT PERTAMINA PRABUMULIH FIELD |
| 15 | 13/02/2023 | PENGADAAN SPARE PART CONTROL VALVE | PT PERTAMINA PRABUMULIH FIELD |
| 16 | 5/19/2023 | BIAYA JASA PEKERJAAN PENYISIPAN PIPA TRUNKLINE BAJUBANG - TEMPINO | PT PERTAMINA JAMBI FIELD |
| 17 | 6/3/2023 | PEMBELIAN MATERIAL TUBING SWAB CUP SIZE 3.1/2 IN DAN SWAB CUP 2.7/8" UNTUK KEBUTUHAN OPERASIONAL FUNGSI WOWS PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 18 | 8/5/2023 | PEMBELIAN PEN CHART RECORDER, COLOUR BLUE DAN COLOUR RED UNTUK KEBUTUHAN OPERASIONAL FUNGSI PRODUKSI PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 19 | 8/5/2023 | PEMBELIAN PAPER CHART DAN PEN CHART RECORDER COLOUR GREEN UNTUK KEBUTUHAN OPERASIONAL FUNGSI PRODUKSI PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 20 | 9/16/2023 | PEMBELIAN MATERIAL FCI INSERTS F/2-7/8 UNTUK KEBUTUHAN OPERASIONAL FUNGSI WOWS PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 21 | 9/16/2023 | PEMBELIAN MATERIAL SUCKER ROD UKURAN 3/4 X 2.1/2 IN DAN SUCKER ROD UKURAN 7/8 X 2.1/2 UNTUK KEBUTUHAN OPERASIONAL FUNGSI WOWS PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 22 | 9/16/2023 | PEMBELIAN MATERIAL FCI INSERTS F/2-3/8 UNTUK KEBUTUHAN OPERASIONAL FUNGSI WOWS PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 23 | 10/25/2023 | PENGGANTIAN UNIT TRANSFORMATOR AREA TALANG JIMAR, TANJUNG TIGA DAN OGAN FIELD PRABUMULIH | PT PERTAMINA PRABUMULIH FIELD |
| 24 | 25/10/2023 | PENGADAAN JASA UPGRADING GARDU LISTRIK TEGANGAN MENENGAH 13,8 KV PENDOPO FIELD | PT PERTAMINA PENDOPO FIELD |
| 25 | 11/1/2023 | PEMBELIAN MATERIAL CAVINS FCI INSERTS F/3-1/2" TBG SEBANYAK 6 SET UNTUK KEBUTUHAN OPERASIONAL FUNGSI WOWS PT PERTAMINA EP FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 26 | 1/22/2024 | JASA PENGADAAN DAN PEMASANGAN GARDU RING MAIN UNIT (RMU) DI STRUKTUR SUNGAI GELAM PT PERTAMINA HULU ROKAN ZONA 1 FIELD JAMBI | PT PERTAMINA JAMBI FIELD |
| 27 | 4/14/2025 | JASA PEMELIHARAAN DAN PENGECEKAN KOMPONEN LISTRIK TEGANGAN MENENGAH DAN TEGANGAN RENDAH | KITIC, DELTAMAS, CIKARANG |
| 28 | 4/24/2025 | PENGGANTIAN PACKING DAN TREATMENT OIL TRAFO | KEMENHUMHAM, JAKARTA |
| 29 | 6/2/2025 | JASA PENGADAAN DAN PENGGANTIAN PANEL SDP HIGH FREQUENCY WELDING | CIKARANG, JAWA BARAT |
| 30 | 7/28/2025 | PEKERJAAN NORMALISASI JARINGAN SKTM TEMPORARY | PT LEIGHTON CONTRACTORS INDONESIA |
| 31 | 9/22/2025 | PEMASANGAN BARU DAYA 197.000 VA, PENARIKAN KABEL JTR 4X70MM2, TIANG PANEL UTAMA COS DAN CAPASITOR BANK | PT MOTIVE MULIA |
| 32 | 1/14/2025 | JARINGAN LISTRIK TEMPORARY 520 KVA | GIIC CIKARANG |
| 33 | 2/20/2026 | MATERIAL PEKERJAAN PERIZINAN, SERTIFIKASI LAIK OPERASI (SLO) UP-GRADE DAYA 7.500 KVA KE 10.390 KVA DAN INSTALASI KABEL PRIMER TRAVO 20 KV SINGLE CORE TRAVO 3.150 KVA | PT YILI INDONESIA DAIRY |
| 34 | 2/20/2026 | JASA PEKERJAAN PERIZINAN, SERTIFIKASI LAIK OPERASI (SLO) UP-GRADE DAYA 7.500 KVA KE 10.390 KVA DAN INSTALASI KABEL PRIMER TRAVO 20 KV SINGLE CORE TRAVO 3.150 KVA | PT YILI INDONESIA DAIRY |

**Nama merek/pihak yang muncul, tetapi statusnya perlu dipisahkan:**

| Sumber | Nama yang ditampilkan | Kesimpulan yang diperbolehkan |
|---|---|---|
| Slide 5 | PT Triguna Mandala | Buku **secara eksplisit** menyebut sebagai mitra pemasaran; keaktifan kerja sama terkini belum diverifikasi. |
| Slide 10 (`s10-p01`) | MedcoEnergi, PUSRI, Semen Baturaja/“Baturaja Portland Cement”, Pertamina EP, PT Perta-Samtan Gas, Pertamina Patra Niaga | Logo terdapat dalam grafis “Our Customers”; belum menjadi bukti hak pakai logo/kontrak yang boleh dipublikasikan. |
| Slide 45 (`s45-p01` s.d. `s45-p11`) | PLN, MedcoEnergi Oil & Gas, PT Semen Baturaja (Persero) Tbk, PT Perta-Samtan Gas, PT Pertamina EP, Pertamina Patra Niaga, PUSRI; juga lambang ESDM dan ikon K3 | Campuran logo perusahaan, instansi dan ikon; **bukan semua klien BSM**. |
| Slide 9 (`s09-p01`) | Peta bertuliskan antara lain Arun NGL, Pertamina Hulu Rokan, Pertamina UP II Dumai, Premier Oil/H.E, MEDCO E&P Natuna, Badak NGL Bontang, Tangguh LNG, ConocoPhillips (Grissik) Ltd., Pertamina EP Asset 2, PHE OSES, Chandra Asri Petrochemical, PHE ONWJ, Nusantara Regas, Pertamina RU IV Cilacap, Adaro, Petronas | Ini **label pada peta “Market Share”**, bukan daftar proyek/klien BSM yang terverifikasi. Frasa di gambar “Layanan terbukti di seluruh Nusantara” juga belum dapat dibuktikan dari dokumen. |
| Slide 17–18 | Kolom “Lokasi” pada tabel pengalaman menyebut unit Pertamina serta KITIC, Kemenhumham, Leighton Contractors, Motive Mulia dan Yili Indonesia Dairy | Sebut sebagai **pihak/lokasi yang tertulis pada tabel**, bukan testimoni, izin penggunaan logo, atau hasil proyek. |

## 4. Organisasi, legalitas, sertifikasi, penghargaan, testimoni

| Kategori | Yang ditemukan | Sumber / status |
|---|---|---|
| Struktur organisasi/tim | Tidak ditemukan bagan organisasi, daftar jabatan, foto tim dengan identitas yang jelas, atau profil pimpinan pada teks slide. Ada orang pada foto proyek dan **empat gambar sertifikat kompetensi** yang memuat foto individu; tidak otomatis boleh dipublikasikan. | Slide 14, 24–26, 38–41; **[PERLU DILENGKAPI USER]**. |
| Testimoni | Tidak ada kutipan pelanggan yang dinyatakan sebagai testimoni. | 45 slide diperiksa; **[PERLU DILENGKAPI USER]** bila ingin menampilkan testimoni. |
| Penghargaan | Tidak ada penghargaan perusahaan yang dijelaskan sebagai penghargaan. | **[PERLU DILENGKAPI USER]** bila ada. |
| Akta pendirian | Akta no. **33**, notaris **Juhaedi, SH**, tertanggal **15 September 2014**. | Slide 7, scan slide 11. |
| Dua entri “Badan Hukum” | `AHU-10.04738.PENDIRIAN-PT.2014` dan `AHU-AH.26126-40-10-2013` sebagaimana diketik di slide 7. | Angka kedua memuat **2013**, tidak selaras dengan tanggal akta 2014; scan AHU pada slide 11 terlalu kecil untuk memutuskan mana benar. **[PERLU DILENGKAPI USER]** salinan asli. |
| NIB | **0220104260475**. | Slide 7, scan NIB slide 11–13. Daftar kode KBLI pada slide teks tidak boleh otomatis disamakan dengan izin aktif pada lampiran scan. |
| KBLI sebagaimana diketik | `46900, 33122, 33131, 33141, 46599, 46693, 46100, 33121, 33149, 43120, 43292, 43901, 42204, 43299, 41019, 42101, 42915, 42916, 43223, 46620, 35113`. | Slide 7. Lampiran tabel NIB berupa gambar kecil (`s11-p06`, `s12-p01`–`p03`) belum dapat ditranskripsi **seluruhnya secara andal**; periksa dokumen resmi untuk kode/status/masa berlaku. |
| Pajak | NPWP perusahaan dan nomor SPPKP tercantum dalam materi sumber; **nomornya tidak disalin ke laporan pada repo publik**. | Slide 7, scan kartu pajak/PKP slide 11. Rujuk dokumen asli untuk nomor lengkap; data pajak dan scan **bukan konten publik otomatis**. |
| ISO yang ditampilkan | ISO **45001:2018**, **14001:2015**, **9001:2015** atas nama PT BSM pada gambar sertifikat. | Slide 12 (`s12-p04`–`p06`); slide 45 memuat lencana “KIS Registered” untuk ketiganya. Nomor, penerbit, validitas dan otentisitas **perlu dicek lewat dokumen/QR** sebelum mengklaim sertifikasi terkini. |
| Izin jasa penunjang tenaga listrik | Slide 13 berlabel **SIUJPTL** dan **IUJPTL**. Salah satu gambar `s13-p03` tampak berupa **surat rekomendasi teknis IUJPTL**, bukan secara otomatis izin final. | Slide 13–14; **[PERLU DILENGKAPI USER]** izin final dan status berlakunya. |
| Sertifikat kompetensi | Empat sisi depan sertifikat beserta lampiran unit kompetensi pada delapan gambar. | Slide 14. Mengandung identitas dan foto perorangan; perlu izin dan penyamaran data jika akan ditayangkan. |
| e-CHSEMS PT Pertamina EP | Gambar sertifikat `s15-p01` terbaca: **no. 9179/PEP/2026**, tanggal penilaian **6 Maret 2026**, hasil “Lulus Kategori Risiko Sedang dan Tinggi”, berlaku sampai **22 Desember 2027**. Nilai penilaian tidak disalin ke repo publik. | Slide 15; hasil OCR diperiksa pada gambar. Validitas/nomor tetap perlu diverifikasi pada dokumen asli/portal penerbit. |

**Perbedaan sumber lama:** brosur turunan 2025 di repo menyebut KBLI `43211`, tetapi kode tersebut **tidak ada pada daftar yang diketik di slide 7** presentasi 2026. Jangan menghapus ataupun menambahkan kode pada website berdasarkan salah satu versi sebelum lampiran NIB resmi diperiksa. Pada tiga scan ISO slide 12 tertulis penerbit “Klasik Certification Indonesia”; lencana “KIS Registered” di slide 45 sendiri bukan pengganti pemeriksaan sertifikat.

## 5. Kontak yang dapat ditelusuri

| Elemen | Nilai sesuai sumber | Rujukan / keputusan publikasi |
|---|---|---|
| Kantor pusat | **Komplek Kedamaian Permai Blok II No. 1, RT 010/RW 002, Bukit Sangkal, Kalidoni, Palembang, Sumatera Selatan 30114.** | Slide 5, 7, 45; kode pos muncul pada slide 45. Format tanda baca dirapikan tanpa mengubah lokasi. |
| Kantor cabang | **Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Telukjambe Timur, Karawang, Jawa Barat 41360.** | Slide 5 dan 45. Peta slide 8 juga menandai **Muaro Jambi, Tangerang, Surabaya**, tetapi **tidak mencantumkan alamat kantor** di kota-kota itu. |
| Nomor seluler pusat/contact person | **0821-8396-5979**. | Slide 5, 7, 45; konsisten. |
| Nomor seluler cabang, versi profil | **0856-9729-5500**. | Slide 5. |
| Nomor seluler cabang, versi penutup | **0856-9629-5500**. | Slide 45. **Bertentangan dengan slide 5: jangan pilih salah satu tanpa konfirmasi.** |
| Email kantor pusat | **ptbsm.inc@gmail.com**. | Slide 5, 7, 45 dan scan e-CHSEMS. |
| Email kantor cabang | **ptbsmjakarta.inc@gmail.com**. | Slide 5, 45. Alamat email memakai kata `jakarta` meskipun alamat fisik cabang di Karawang; **bukan alasan mengubah email**. |
| Nomor telepon pada scan sertifikat | Scan e-CHSEMS menampilkan **62711812429** (kemungkinan telepon kantor). | Slide 15; **bukan** nomor kontak publik utama sampai diverifikasi. |
| WhatsApp, situs resmi, sosial media, tautan Google Maps, jam kerja | **Tidak tercantum dalam PPTX**. | Nomor “Handphone” tidak otomatis disetujui sebagai WhatsApp; tidak ada URL akun/pin peta terverifikasi pada PPTX. Lihat konfirmasi susulan di bawah. |

> **Pembaruan susulan, 28 November 2026:** pengguna mengonfirmasi **nomor WhatsApp `6281212659303`**. Ini adalah keputusan pengguna di luar berkas sumber, **bukan** pilihan atas dua nomor telepon cabang yang bertentangan. URL website, sosial media, pin peta, dan jam kerja masih **[PERLU DILENGKAPI USER]**.

## 6. Daftar foto dokumentasi dan kategori

**Inventaris per objek, termasuk seluruh 78 gambar dokumentasi pekerjaan dan 29 gambar produk, ada di [dokumen inventaris visual](./inventaris-visual-company-profile-2026.md).** Ringkasan berikut memisahkan foto nyata dari logo, scan legal, grafis, dan objek komposit:

| Kategori yang diminta | Yang ditemukan | Catatan |
|---|---|---|
| Kantor | **0 foto kantor teridentifikasi** | Slide 8 peta lokasi, bukan foto kantor. |
| Tim | 1 foto ilustrasi kolaborasi `s01-p03`; beberapa pekerja terlihat dalam foto pekerjaan | Ilustrasi sampul bukan identifikasi tim; jangan memberi nama/posisi tanpa data. |
| Proyek | **78 penempatan gambar**, **75 berkas unik** pada slide 20–32 dan 38–44 | Termasuk 6 kolase yang masing-masing memuat beberapa subfoto. Tiga foto slide 44 adalah duplikat slide 42. |
| Fasilitas | 1 kolase workshop `s16-p03` | Kepemilikan dan hubungan fasilitas dengan BSM belum terverifikasi. |
| Acara | **0 foto acara perusahaan teridentifikasi** | FAT dikategorikan aktivitas proyek/pengujian. |
| Sertifikat | **12 gambar sertifikat** pada slide 12, 14–15; ditambah **13 pindai legalitas** pada slide 11–13 | Bukan seluruhnya “foto”; banyak berisi data pribadi atau kecil/tidak terbaca. |
| Lainnya | **29 foto produk/karoseri**, foto rig sampul `s01-p01`, kolase turbo generator `s19-p03`, dan komposit “Our Customers” `s10-p01`; sisanya logo/peta/grafis | Atribusi aset/hak cipta dan izin logo pihak ketiga perlu ditelusuri. |

**Kondisi aset untuk tahap berikutnya:** banyak foto proyek tertanam berukuran hanya sekitar **300–600 px** pada sisi pendek; tidak boleh dijanjikan “2× menjadi detail asli” hanya dengan pembesaran interpolasi. Foto beresolusi lebih tinggi tersedia pada bagian FAT/produk, tetapi tetap memerlukan pemeriksaan lisensi dan izin wajah/merek. Foto asli jangan dihapus ketika kelak dibuat versi *enhanced*.

## 7. Hal yang harus dikonfirmasi pengguna sebelum tahap desain/publikasi

| Prioritas | Pertanyaan / data yang belum aman | Alasan |
|---|---|---|
| **Kritis** | Nomor telepon cabang yang benar: **0856-9729-5500** (slide 5) atau **0856-9629-5500** (slide 45)? WhatsApp **sudah** dikonfirmasi terpisah sebagai `6281212659303`. | Dua nilai telepon cabang berbeda di satu berkas; jangan menganggap WhatsApp sama dengan telepon cabang. |
| **Kritis** | Apakah email `ptbsm.inc@gmail.com` dan `ptbsmjakarta.inc@gmail.com` masih aktif? | Brosur 2025 turunan di repo mencantumkan alamat lain; jangan menggantinya tanpa persetujuan. |
| **Kritis** | Dokumen asli/scan resolusi lebih baik untuk AHU, lampiran NIB–KBLI, ISO, SIUJPTL/IUJPTL dan verifikasi sertifikat e-CHSEMS. | Angka AHU janggal; scan kecil; masa berlaku dan keaslian tidak dapat dipastikan dari slide. |
| **Kritis** | Izin penayangan logo klien/mitra, foto pekerja, dan foto produk dengan merek pihak ketiga. | Materi sumber tidak membuktikan hak publikasi website. |
| **Tinggi** | Hubungan BSM dengan klaim workshop 3 kota/400 m², generator >30 MW/>100 installed base, dan peta “Market Share”. | Berpotensi berasal dari bahan pemasok; **jangan** dipakai sebagai klaim BSM sampai terbukti. |
| **Tinggi** | Pilih redaksi visi/misi final dan konfirmasi apakah event organizer/produk karoseri merupakan layanan aktif. | Ada dua versi visi/misi dan cakupan sampul berbeda dari isi. |
| **Tinggi** | Konfirmasi studi kasus yang boleh dipublikasikan: pemilik proyek, tahun, kota, lingkup nyata, hasil dan foto yang cocok. | Tabel pengalaman ≠ 34 proyek unik; foto tidak diberi nomor pekerjaan; sebagian kolom “Lokasi” adalah nama pihak. |
| **Melengkapi** | Struktur organisasi, nama tim yang boleh diumumkan, foto kantor/tim, testimoni dengan izin, akun sosial, tautan peta dan jam layanan. | Seluruhnya **[PERLU DILENGKAPI USER]**. |

**Batas tahap ini:** analisis sumber sudah tersedia sebagai dasar Tahap 2, tetapi belum ada keputusan desain maupun implementasi. Website/repo yang ada **tidak dihapus dan tidak diubah** pada Tahap 1. Setelah konfirmasi data kritis, Tahap 2 dapat mengaudit website yang sekarang dan menyusun pilihan desain untuk persetujuan Anda.
