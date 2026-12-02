-- ============================================================================
-- Migration: 0001_company_profile.sql
-- PT Berjaya Sukses Makmur — Company Profile Schema & Seed Data (2026 Edition)
-- Compatible with Neon PostgreSQL (`pg`) and embedded PGLite.
-- Uses dedicated `bsm_profile` schema to avoid colliding with pre-existing
-- tables (such as legacy `public.services`) in shared Neon databases.
-- ============================================================================

CREATE SCHEMA IF NOT EXISTS bsm_profile;

CREATE TABLE IF NOT EXISTS bsm_profile.company_info (
  key TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bsm_profile.services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  sort_order INTEGER NOT NULL,
  pillar_code TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  eyebrow TEXT NOT NULL,
  lead TEXT NOT NULL,
  description TEXT NOT NULL,
  image_webp TEXT NOT NULL,
  image_jpg TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  paragraphs JSONB NOT NULL DEFAULT '[]'::jsonb,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  fabrication_items JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS bsm_profile.portfolio (
  id TEXT PRIMARY KEY,
  record_type TEXT NOT NULL CHECK (record_type IN ('cluster', 'experience')),
  sort_order INTEGER NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  work_type TEXT NOT NULL,
  client_or_location TEXT NOT NULL,
  date_label TEXT,
  year INTEGER,
  source_ref TEXT NOT NULL,
  subtitle TEXT,
  summary TEXT NOT NULL,
  scope JSONB NOT NULL DEFAULT '[]'::jsonb,
  solution TEXT,
  result_note TEXT,
  image_webp TEXT,
  image_jpg TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS bsm_profile.gallery (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  caption TEXT NOT NULL,
  source_slide INTEGER NOT NULL,
  image_webp TEXT NOT NULL,
  image_jpg TEXT NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS bsm_profile.testimonials (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL DEFAULT 0,
  author_name TEXT NOT NULL,
  author_role TEXT,
  company TEXT,
  quote TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bsm_profile.team (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  qualification TEXT NOT NULL,
  category TEXT NOT NULL,
  note TEXT
);

CREATE TABLE IF NOT EXISTS bsm_profile.contacts (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  office_type TEXT NOT NULL,
  city TEXT NOT NULL,
  label TEXT NOT NULL,
  address TEXT NOT NULL,
  phone_display TEXT,
  phone_number TEXT,
  whatsapp_display TEXT,
  whatsapp_number TEXT,
  email TEXT,
  maps_query TEXT,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS bsm_profile.faqs (
  id TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL
);

-- ============================================================================
-- 1. SEED: company_info
-- ============================================================================

INSERT INTO bsm_profile.company_info (key, title, content) VALUES
(
  'identity',
  'Identitas & Profil PT Berjaya Sukses Makmur',
  '{
    "name": "PT Berjaya Sukses Makmur",
    "shortName": "BSM",
    "tagline": "General Contractor & Supplier",
    "subTagline": "Mekanikal • Elektrikal • Kontraktor • General Supplier • Sipil & Trading",
    "foundedYear": 2014,
    "foundedDate": "15 September 2014",
    "focus": "Elektrikal, Mekanikal, Sipil & General Supplier",
    "summary": "PT Berjaya Sukses Makmur berdiri sejak tahun 2014 di Palembang sebagai perusahaan General Contractor & Supplier yang melayani kebutuhan konstruksi teknik, instalasi kelistrikan tegangan rendah hingga menengah, mekanikal-perpipaan, fabrikasi logam, serta pengadaan suku cadang bagi sektor migas, industri manufaktur, fasilitas kesehatan, swasta, dan instansi pemerintah.",
    "operationalApproach": "Mengutamakan perencanaan, pelaksanaan, dan pengendalian proyek secara efektif serta efisien dengan kepatuhan ketat terhadap Keselamatan dan Kesehatan Kerja (K3), mutu teknis, serta ketepatan jadwal kerja.",
    "strategicPartner": "Bekerja sama dengan PT Triguna Mandala (Jakarta) sebagai local partner pemasaran untuk wilayah Sumatera Selatan hingga Jambi (Company Profile Slide 5)."
  }'::jsonb
),
(
  'vision_mission',
  'Visi & Misi Perusahaan',
  '{
    "vision": "Menjadi salah satu Perusahaan Nasional yang berkembang serta bermanfaat dan mengedepankan etika bisnis yang bisa dipertanggungjawabkan untuk memenuhi kebutuhan Dunia Migas dan Industri.",
    "visionShort": "Menjadi Perusahaan yang berkembang dan bermanfaat untuk memenuhi kebutuhan Migas dan dunia Industri.",
    "missions": [
      "Membangun bisnis yang sehat serta meningkatkan aset dan omset perusahaan secara berkelanjutan.",
      "Meluaskan jaringan kemitraan serta memberikan pelayanan terbaik di bidang Migas dan Industri.",
      "Menjalankan aktivitas bekerja sebagai bagian dari ibadah dengan integritas dan tanggung jawab.",
      "Memberikan dan meningkatkan kesejahteraan seluruh tim perusahaan."
    ],
    "workPrinciple": "Penggunaan Alat Teknologi Industri 4.5, Cepat, Tanggap dan Tanggung Jawab."
  }'::jsonb
),
(
  'core_values',
  'Nilai Perusahaan (AKHLAK, Profesionalitas & Disiplin)',
  '[
    {"code": "A", "name": "Amanah", "desc": "Memegang teguh kepercayaan yang diberikan oleh mitra dan pemberi kerja."},
    {"code": "K", "name": "Kompeten", "desc": "Terus belajar dan mengembangkan kapabilitas teknis tim di lapangan."},
    {"code": "H", "name": "Harmonis", "desc": "Saling peduli, menjaga keselamatan bersama, dan menghargai perbedaan."},
    {"code": "L", "name": "Loyal", "desc": "Berdedikasi tinggi dan mengutamakan kepentingan mutu pekerjaan."},
    {"code": "A", "name": "Adaptif", "desc": "Terus berinovasi dan sigap menghadapi tantangan teknis di lapangan."},
    {"code": "K", "name": "Kolaboratif", "desc": "Membangun kerja sama sinergis dengan klien, prinsipal, dan pemasok."},
    {"code": "P", "name": "Profesionalitas", "desc": "Menempatkan standar kualitas, K3, dan etika bisnis di setiap kontrak."},
    {"code": "D", "name": "Disiplin", "desc": "Melaksanakan tahapan pekerjaan secara terukur dan tepat waktu."}
  ]'::jsonb
),
(
  'advantages',
  'Keunggulan Utama PT Berjaya Sukses Makmur',
  '[
    {
      "title": "Rekam Jejak Migas & Industri Sejak 2014",
      "desc": "Berpengalaman menangani 34+ paket pekerjaan instalasi elektrikal, gardu MV, perpipaan lapangan migas, hingga upgrade daya pabrik manufaktur."
    },
    {
      "title": "Tersertifikasi e-CHSEMS Pertamina EP & Trio ISO",
      "desc": "Lulus penilaian K3 kontraktor e-CHSEMS PT Pertamina EP Kategori Risiko Sedang & Tinggi (berlaku s.d. Desember 2027) serta menerapkan ISO 9001, 14001, dan 45001."
    },
    {
      "title": "Solusi Terintegrasi: Supply, Instalasi, FAT & SLO",
      "desc": "Menangani pengadaan material spesifik, instalasi lapangan, Factory Acceptance Test (FAT), commissioning, hingga pengurusan Sertifikasi Laik Operasi (SLO)."
    },
    {
      "title": "Jangkauan Operasional Sumatera & Jawa",
      "desc": "Didukung Kantor Pusat di Palembang (Sumatera Selatan) dan Kantor Cabang di Karawang (Jawa Barat) untuk respons cepat di area hulu migas maupun kawasan industri."
    }
  ]'::jsonb
),
(
  'legal_certifications',
  'Legalitas & Sertifikasi Perusahaan',
  '{
    "deedEstablishment": "Akta Pendirian No. 33 — Tanggal 15 September 2014 (Notaris Juhaedi, SH.)",
    "deedAmendment": "Akta Perubahan No. 24.- — Tanggal 09 Oktober 2020 (Notaris Bambang Ariawan, SH.)",
    "nib": "0220104260475",
    "taxStatus": "PKP & NPWP Perusahaan Terdaftar (verifikasi dokumen asli untuk prakualifikasi vendor)",
    "kbliCodes": [
      "46900", "33122", "33131", "33141", "46599", "46693", "46100",
      "33121", "33149", "43120", "43292", "43901", "42204", "43299",
      "41019", "42101", "42915", "42916", "43223", "46620", "35113"
    ],
    "certificates": [
      {
        "code": "e-CHSEMS",
        "name": "Sertifikat e-CHSEMS PT Pertamina EP",
        "meta": "No. 9179/PEP/2026 • Berlaku s.d. 22 Des 2027",
        "detail": "Penilaian 6 Maret 2026 — Lulus Kategori Risiko Sedang dan Tinggi untuk mitra kerja hulu migas."
      },
      {
        "code": "ISO 9001",
        "name": "ISO 9001:2015 — Sistem Manajemen Mutu",
        "meta": "KIS Registered • Slide 12 & 45",
        "detail": "Standar pengelolaan mutu pekerjaan konstruksi, instalasi elektrikal-mekanikal, dan pengadaan."
      },
      {
        "code": "ISO 14001",
        "name": "ISO 14001:2015 — Sistem Manajemen Lingkungan",
        "meta": "KIS Registered • Slide 12 & 45",
        "detail": "Komitmen pengendalian dampak lingkungan kerja pada proyek lapangan dan workshop."
      },
      {
        "code": "ISO 45001",
        "name": "ISO 45001:2018 — Sistem Manajemen K3",
        "meta": "KIS Registered • Slide 12 & 45",
        "detail": "Standar keselamatan dan kesehatan kerja personel pada pekerjaan berisiko menengah hingga tinggi."
      },
      {
        "code": "SIUJPTL / IUJPTL",
        "name": "Perizinan Jasa Penunjang Tenaga Listrik",
        "meta": "Dokumen Perizinan & Rekomendasi Teknis ESDM",
        "detail": "Tercantum pada bagian legalitas kelistrikan Company Profile (Slide 13)."
      },
      {
        "code": "SKTTK APEI",
        "name": "4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan",
        "meta": "Personel Bersertifikat APEI • Slide 14",
        "detail": "Dukungan tenaga teknik kelistrikan dengan unit kompetensi terdaftar."
      }
    ]
  }'::jsonb
),
(
  'clients_partners',
  'Daftar Entitas Pemberi Kerja & Referensi Sektor',
  '{
    "verifiedFromExperienceTable": [
      "PT Pertamina EP — Prabumulih Field",
      "PT Pertamina EP — Jambi Field / PHR Zona 1",
      "PT Pertamina EP — Pendopo Field",
      "PT Pertamina EP — Ramba Field",
      "PT Pertamina EP — Limau Field",
      "PT Yili Indonesia Dairy",
      "PT Leighton Contractors Indonesia",
      "PT Motive Mulia",
      "Kemenkumham — Jakarta",
      "Kawasan Industri GIIC Cikarang",
      "Kawasan Industri KITIC Deltamas Cikarang"
    ],
    "listedInProfileBook": [
      "PT Pertamina Patra Niaga",
      "PT Perta-Samtan Gas",
      "MedcoEnergi",
      "PT Pupuk Sriwidjaja Palembang (PUSRI)",
      "PT Semen Baturaja Tbk",
      "PT PLN (Persero)",
      "PT Triguna Mandala (Mitra Pemasaran)"
    ]
  }'::jsonb
)
ON CONFLICT (key) DO UPDATE SET
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  updated_at = now();

-- ============================================================================
-- 2. SEED: services (7 slugs — 4 legacy preserved + 3 full profile pillars)
-- ============================================================================

INSERT INTO bsm_profile.services (
  id, slug, sort_order, pillar_code, title, subtitle, eyebrow, lead, description,
  image_webp, image_jpg, highlights, paragraphs, steps, fabrication_items
) VALUES
(
  'instalasi',
  'instalasi',
  1,
  '01',
  'Kontraktor Elektrikal & Jaringan 6–20 kV',
  'Instalasi kelistrikan fasilitas kesehatan, kawasan industri, perumahan, jaringan SKTM–SUTM 6/13,8/20 kV, hingga pengurusan SLO.',
  'Pilar Layanan 01 • Slide 5, 17–30',
  'Layanan konstruksi dan instalasi elektrikal terpadu mulai dari distribusi tegangan rendah (LV) hingga jaringan tegangan menengah (MV) 6 kV, 13,8 kV, dan 20 kV.',
  'Instalasi kelistrikan rumah sakit, kawasan industri, jaringan distribusi perumahan, serta konstruksi jaringan 6 kV, 13,8 kV, dan 20 kV SKTM–SUTM lengkap dengan perizinan SLO.',
  '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp',
  '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg',
  '["Instalasi elektrikal rumah sakit, gedung komersial & fasilitas publik", "Konstruksi jaringan distribusi 6 kV, 13,8 kV & 20 kV SKTM–SUTM", "Pemasangan daya baru & upgrade kapasitas hingga >10.000 kVA beserta SLO", "Penarikan kabel primer XLPE single-core/three-core, JTR & cable tray"]'::jsonb,
  '["PT Berjaya Sukses Makmur memiliki rekam jejak kuat dalam pembangunan dan normalisasi jaringan listrik tegangan rendah maupun tegangan menengah, baik di lapangan hulu migas Sumatera maupun kawasan industri Jawa Barat.", "Setiap pekerjaan dilaksanakan dengan perencanaan teknis terukur, penerapan APD dan prosedur K3, serta koordinasi pengujian hingga fasilitas siap dioperasikan sesuai standar kelistrikan yang berlaku."]'::jsonb,
  '["Identifikasi kebutuhan beban, gambar single-line diagram & lokasi proyek", "Peninjauan teknis lapangan & penyusunan metode kerja berstandar K3", "Pengadaan material kabel/peralatan, instalasi jaringan & terminasi", "Pengujian kelayakan, pengurusan SLO & serah terima pekerjaan"]'::jsonb,
  '[]'::jsonb
),
(
  'panel',
  'panel',
  2,
  '02',
  'Panel LV/MV, Cubicle, RMU & Transformator',
  'Pengadaan, pemasangan, dan upgrading gardu distribusi, Ring Main Unit (RMU), kubikel MV, panel SDP/COS, capacitor bank, dan transformator daya.',
  'Pilar Layanan 02 • Slide 17–18, 23–25, 29–30',
  'Solusi gardu listrik, panel distribusi tegangan rendah-menengah, dan instalasi unit transformator daya untuk keandalan pasokan energi fasilitas.',
  'Pemasangan dan upgrading panel distribusi LV/MV, switchgear cubicle, Ring Main Unit (RMU), capacitor bank, auto recloser, dan transformator daya.',
  '/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp',
  '/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg',
  '["Upgrading gardu distribusi 13,8 kV & pemasangan Ring Main Unit (RMU)", "Penambahan & penggantian Low Voltage Switchgear, Panel SDP & COS", "Pemasangan dan penggantian unit Transformator Daya hingga 3.150 kVA", "Instalasi Auto Recloser & Capacitor Bank untuk proteksi dan efisiensi daya"]'::jsonb,
  '["Dokumentasi dan daftar pengalaman BSM mencatat berbagai proyek krusial seperti penggantian panel distribusi LV di fasilitas Pertamina EP Prabumulih, upgrading gardu 13,8 kV Pendopo Field, pemasangan RMU di Struktur Sungai Gelam Jambi, hingga instalasi kabel primer trafo 3.150 kVA.", "Tim teknis kami menangani mobilisasi alat berat/crane untuk penempatan trafo, terminasi kabel tegangan menengah, hingga pemeriksaan kesiapan panel sebelum energize."]'::jsonb,
  '["Kajian spesifikasi kapasitas kVA, rasio tegangan & proteksi panel", "Pemilihan konfigurasi switchgear/cubicle, RMU, atau unit transformator", "Pelaksanaan Factory Acceptance Test (FAT) & mobilisasi ke tapak gardu", "Instalasi mekanis-elektrikal, terminasi bushing & pengujian operasi"]'::jsonb,
  '[]'::jsonb
),
(
  'mekanikal-perpipaan',
  'mekanikal-perpipaan',
  3,
  '03',
  'Mekanikal, Perpipaan Migas & Sistem Hydrant',
  'Instalasi jalur pipa air injeksi, penyisipan trunkline, sistem hydrant & fire alarm, jaringan pipa kompresor, serta perbaikan heater treater & fire tube.',
  'Pilar Layanan 03 • Slide 17, 26–27, 31–32, 42–44',
  'Layanan konstruksi mekanikal lapangan migas dan utilitas pabrik: perpipaan bertekanan, proteksi kebakaran (hydrant & MCFA), kompresor, serta peralatan proses.',
  'Instalasi perpipaan air injeksi dan trunkline migas, jaringan sistem hydrant pemadam kebakaran, instalasi kompresor udara, serta perbaikan fire tube dan heater treater.',
  '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp',
  '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg',
  '["Instalasi pipa air injeksi (water injection) & penyisipan pipa trunkline", "Pemasangan sistem hydrant, ruang pompa pemadam & panel MCFA fire alarm", "Instalasi unit kompresor udara, air receiver tank, manifold & regulator", "Fabrikasi fire tube, perbaikan heater treater & instalasi transmisi RIG"]'::jsonb,
  '["Selain fokus elektrikal, PT Berjaya Sukses Makmur mendokumentasikan kapabilitas mekanikal dan perpipaan untuk mendukung keandalan fasilitas produksi hulu migas dan bangunan industri.", "Pekerjaan mencakup pengelasan jalur pipa lapangan, perakitan ruang pompa pemadam kebakaran terintegrasi, sistem udara bertekanan, hingga rekondisi unit pemanas proses (heater treater) beserta instrumen kontrolnya."]'::jsonb,
  '["Review isometric drawing, spesifikasi tekanan kerja & material pipa", "Persiapan prosedur pengelasan, keselamatan kerja (HSE) & fabrikasi spool", "Instalasi perpipaan, pompa, katup, kompresor & panel kontrol terkait", "Hydrotest / pemeriksaan kebocoran, uji fungsi sistem & dokumentasi"]'::jsonb,
  '[]'::jsonb
),
(
  'general-supplier',
  'general-supplier',
  4,
  '04',
  'General Supplier & Pengadaan Suku Cadang Migas',
  'Penyediaan peralatan mekanikal, elektrikal, valve, instrumentasi kontrol, dan material operasional WOWS/produksi hulu migas serta industri.',
  'Pilar Layanan 04 • Slide 5, 17–18',
  'Pengadaan material teknik dan suku cadang operasional industri serta lapangan migas dengan dukungan jaringan pemasok dan mitra prinsipal.',
  'General supplier dan trading suku cadang pompa, control valve, regulator BigJoe, flow/chart recorder, instrumentasi level/pressure, dan material WOWS migas.',
  '/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.webp',
  '/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.jpg',
  '["Control valve, BigJoe Fisher regulator, connector, fitting & tube instrument", "Liquid level controller, pressure controller, flow recorder & chart recorder", "Suku cadang pompa chemical, elmot pompa IDP, gas cooler & scraper disc", "Material operasional WOWS migas: sucker rod, tubing swab cup & FCI inserts"]'::jsonb,
  '["Daftar pengalaman BSM pada tahun 2017–2026 mencatat puluhan kontrak pengadaan barang teknik untuk mendukung kelangsungan operasi lapangan produksi PT Pertamina EP di Prabumulih, Jambi, Pendopo, dan Limau.", "Melalui kemitraan pemasaran strategis termasuk bersama PT Triguna Mandala untuk wilayah Sumatera Selatan hingga Jambi, kami memastikan ketepatan spesifikasi part number, kelengkapan dokumen barang, dan ketepatan pengiriman."]'::jsonb,
  '["Penerimaan daftar kebutuhan material (RFQ / BoQ / spesifikasi part number)", "Verifikasi ketersediaan teknis, merek, datasheet & lead time pengiriman", "Proses pengadaan, inspeksi fisik/FAT bila dipersyaratkan & pengiriman", "Serah terima material di gudang/site beserta dokumen kelengkapan"]'::jsonb,
  '[]'::jsonb
),
(
  'fabrikasi-karoseri',
  'fabrikasi-karoseri',
  5,
  '05',
  'Sipil, Fabrikasi Logam & Karoseri Industri',
  'Pekerjaan sipil penunjang, cetakan beton U-Ditch, fabrikasi tangki kapasitas 7.000–10.000 L, conveyor, cyclone, fan blower, serta karoseri armada industri.',
  'Pilar Layanan 05 • Slide 5, 33–37',
  'Kapabilitas pekerjaan sipil dan bengkel fabrikasi baja untuk kebutuhan tangki penyimpanan, peralatan pabrik pengolahan, konstruksi saluran, dan karoseri kendaraan kerja.',
  'Pekerjaan sipil, fabrikasi tangki industri 7.000–10.000 liter, tangki CPO, karoseri truk tangki/bak dump, screw conveyor, ID fan blower, shell cyclone, dan mal U-Ditch.',
  '/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp',
  '/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg',
  '["Fabrikasi tangki 7.000 L, 10.000 L, tangki gandeng & tangki mobil CPO", "Karoseri perbaikan tangki mobil, bak truk operasional & bak dump mobil", "Fabrikasi peralatan pabrik: body screw conveyor, thrusher drum, ID fan blower & shell cyclone", "Fabrikasi cetakan U-Ditch / mal gorong-gorong sipil, lori 2,75 ton, trailer UCB & bucket alat berat"]'::jsonb,
  '["Pada Slide 33 hingga 37 Company Profile, PT Berjaya Sukses Makmur menampilkan 16 kelompok hasil pekerjaan fabrikasi logam, peralatan mekanis pabrik, cetakan pracetak sipil, dan karoseri kendaraan niaga.", "Layanan ini mendukung kebutuhan kustomisasi peralatan lapangan di sektor perkebunan/CPO, pertambangan, kelistrikan bergerak (trailer UCB), maupun infrastruktur saluran drainase."]'::jsonb,
  '["Diskusi dimensi, kapasitas muatan, ketebalan plat & gambar kerja", "Pemotongan, pembentukan (rolling/forming) & perakitan las di bengkel", "Finishing sandblasting/cat anti-karat & pemeriksaan dimensi/kebocoran", "Pengiriman unit ke lokasi operasional pemberi kerja"]'::jsonb,
  '[
    {"name": "Tangki Kapasitas 10.000 Liter", "category": "Tangki & Bejana", "slide": 33},
    {"name": "Tangki Kapasitas 7.000 Liter", "category": "Tangki & Bejana", "slide": 35},
    {"name": "Tangki Gandeng Industri", "category": "Tangki & Bejana", "slide": 36},
    {"name": "Tangki Mobil untuk CPO", "category": "Karoseri Armada", "slide": 36},
    {"name": "Karoseri Perbaikan Tangki Mobil", "category": "Karoseri Armada", "slide": 34},
    {"name": "Karoseri Perbaikan Bak Mobil", "category": "Karoseri Armada", "slide": 35},
    {"name": "Struktur Bak Dump Mobil", "category": "Karoseri Armada", "slide": 37},
    {"name": "Trailer Gandeng UCB (Unit Cubicle Bergerak)", "category": "Peralatan Khusus", "slide": 33},
    {"name": "Lori Kapasitas 2,75 Ton", "category": "Peralatan Khusus", "slide": 33},
    {"name": "Bucket SK 200 Kobelco", "category": "Alat Berat", "slide": 33},
    {"name": "Bucket Chipping", "category": "Alat Berat", "slide": 36},
    {"name": "Body & Screw Conveyor", "category": "Mesin Proses", "slide": 35},
    {"name": "Thrusher Drum", "category": "Mesin Proses", "slide": 36},
    {"name": "ID Fan Blower", "category": "Mesin Proses", "slide": 36},
    {"name": "Shell Cyclone", "category": "Mesin Proses", "slide": 37},
    {"name": "Cetakan U-Ditch / Mal Gorong-gorong", "category": "Konstruksi Sipil", "slide": 37}
  ]'::jsonb
),
(
  'commissioning',
  'commissioning',
  6,
  '06',
  'FAT, Pengujian, Energize & Pemeliharaan',
  'Pelaksanaan Factory Acceptance Test (FAT), inspeksi panel & instrumen, treatment oil trafo, serta pemeliharaan komponen listrik TM/TR.',
  'Layanan Spesialis • Slide 17–18, 38–44',
  'Pendampingan pengujian pabrikasi (FAT), commissioning peralatan baru, hingga pemeliharaan preventif dan korektif instalasi eksisting.',
  'Layanan Factory Acceptance Test (FAT) valve/panel MV/battery charger, pengujian heater treater, treatment oil trafo, dan maintenance listrik TM/TR.',
  '/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.webp',
  '/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.jpg',
  '["Factory Acceptance Test (FAT) panel MV, battery charger, kabel & valve injeksi", "Pengujian panel kontrol & instrumentasi unit Heater Treater", "Penggantian packing & treatment oil transformator daya", "Pemeliharaan berkala komponen listrik Tegangan Menengah, Tegangan Rendah & instrumentasi"]'::jsonb,
  '["Sebelum peralatan utama dikirim dan diintegrasikan ke fasilitas operasi, pelaksanaan Factory Acceptance Test (FAT) memastikan seluruh fungsi mekanis, proteksi relai, dan instrumentasi bekerja sesuai spesifikasi.", "Kami juga melayani pekerjaan pemeliharaan terencana seperti pengecekan komponen TM/TR di kawasan industri, pemeliharaan instrumentasi stasiun pengumpul migas, serta rekondisi oli dan perapat transformator."]'::jsonb,
  '["Penyusunan protokol uji (ITP / FAT procedure) atau daftar periksa maintenance", "Pelaksanaan inspeksi visual, uji fungsi proteksi & pengukuran parameter", "Tindak lanjut korektif, kalibrasi/treatment peralatan bila ditemukan anomali", "Penerbitan berita acara pemeriksaan & rekomendasi keandalan operasi"]'::jsonb,
  '[]'::jsonb
),
(
  'grounding',
  'grounding',
  7,
  '07',
  'Proteksi Jaringan, Grounding & Normalisasi Listrik',
  'Segmentasi proteksi jaringan tegangan menengah, normalisasi kabel SKTM, perbaikan distribusi, dan sistem pembumian (grounding) fasilitas.',
  'Layanan Spesialis • Slide 17–18, 28–30',
  'Peningkatan keandalan dan keselamatan instalasi kelistrikan melalui sistem proteksi jaringan, grounding peralatan, dan normalisasi jalur distribusi.',
  'Instalasi proteksi jaringan listrik tegangan menengah, normalisasi SKTM, perbaikan sistem kelistrikan, dan pembumian peralatan gardu/industri.',
  '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp',
  '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg',
  '["Segmentasi proteksi jaringan tegangan menengah dengan Auto Recloser", "Normalisasi jaringan SKTM temporary & perbaikan jalur distribusi", "Pembumian (grounding) panel, kubikel gardu & unit transformator", "Pemeriksaan sambungan terminasi, beban fasa & peremajaan komponen"]'::jsonb,
  '["Gangguan pada sistem pembumian dan koordinasi proteksi berisiko menghentikan operasi pabrik maupun fasilitas lapangan. BSM menangani pekerjaan normalisasi jaringan SKTM, segmentasi proteksi, hingga peremajaan panel distribusi.", "Setiap intervensi perbaikan direncanakan agar waktu padam (outage) seminimal mungkin dan keselamatan kerja teknisi serta fasilitas tetap terjaga."]'::jsonb,
  '["Evaluasi kondisi jaringan eksisting, titik gangguan & sistem proteksi", "Perencanaan jadwal kerja aman (LOTO / izin kerja K3) bersama pemilik fasilitas", "Eksekusi normalisasi kabel, terminasi ulang, proteksi & pembumian", "Pengukuran akhir dan pengoperasian kembali jaringan secara bertahap"]'::jsonb,
  '[]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  sort_order = EXCLUDED.sort_order,
  pillar_code = EXCLUDED.pillar_code,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  eyebrow = EXCLUDED.eyebrow,
  lead = EXCLUDED.lead,
  description = EXCLUDED.description,
  image_webp = EXCLUDED.image_webp,
  image_jpg = EXCLUDED.image_jpg,
  highlights = EXCLUDED.highlights,
  paragraphs = EXCLUDED.paragraphs,
  steps = EXCLUDED.steps,
  fabrication_items = EXCLUDED.fabrication_items;

-- ============================================================================
-- 3. SEED: portfolio — Part A: 8 Documentary Project Clusters (incl. 4 legacy IDs)
-- ============================================================================

INSERT INTO bsm_profile.portfolio (
  id, record_type, sort_order, title, category, work_type, client_or_location,
  date_label, year, source_ref, subtitle, summary, scope, solution, result_note,
  image_webp, image_jpg, is_featured
) VALUES
(
  'pendopo-13kv-substation',
  'cluster',
  1,
  'Upgrading Gardu Listrik 13,8 kV Pendopo Field',
  'migas-energi',
  'Jasa Elektrikal MV',
  'PT Pertamina EP Pendopo Field',
  '25 Oktober 2023',
  2023,
  'Company Profile Slide 18 (No. 24), Slide 24–25 & Slide 39–41',
  'Upgrading gardu distribusi tegangan menengah 13,8 kV, kubikel MV, battery charger & FAT',
  'Pekerjaan pengadaan jasa upgrading gardu listrik tegangan menengah 13,8 kV di lingkungan PT Pertamina EP Pendopo Field, mencakup pekerjaan ruang gardu, deret kubikel MV, hingga rangkaian Factory Acceptance Test (FAT).',
  '["Pekerjaan bangunan & ruang panel gardu distribusi 13,8 kV", "Instalasi deret kubikel Medium Voltage & panel kontrol", "Pelaksanaan FAT panel MV, battery charger & gulungan kabel", "Penerapan prosedur K3 lapangan hulu migas"]'::jsonb,
  'Mengintegrasikan tahapan pengujian awal di workshop (FAT panel MV, battery charger, dan inspeksi kabel) sebelum instalasi serta penyambungan di gardu lapangan Pendopo Field.',
  'Tercatat pada Daftar Pengalaman Kerja (Slide 18 No. 24) dan didokumentasikan secara lengkap pada Slide 24–25 serta Slide 39–41.',
  '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp',
  '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg',
  true
),
(
  'mv-network',
  'cluster',
  2,
  'Jaringan Elektrikal 6 kV, 13,8 kV & 20 kV SKTM–SUTM',
  'industri-jaringan',
  'Jasa Elektrikal MV',
  'Kawasan Industri & Lapangan Migas',
  '2020 – 2026',
  2026,
  'Company Profile Slide 5, 17–18, 23 & 28–30',
  'Konstruksi jaringan kabel tanah (SKTM), saluran udara (SUTM), terminasi MV & pengurusan SLO',
  'Pembangunan, normalisasi, dan peningkatan kapasitas daya jaringan distribusi tegangan menengah 6 kV, 13,8 kV, hingga 20 kV untuk kawasan industri dan fasilitas produksi.',
  '["Pemasangan tiang jaringan, penarikan kabel SKTM/SUTM & cable tray", "Terminasi kabel primer 20 kV tiga fasa & single-core", "Upgrade kapasitas daya hingga 10.390 kVA & sertifikasi SLO", "Normalisasi jaringan SKTM temporary & pemasangan auto recloser"]'::jsonb,
  'Menyediakan eksekusi menyeluruh mulai dari penarikan jalur kabel tanah dan udara, pemasangan kubikel distribusi, hingga pengujian dan perizinan Sertifikasi Laik Operasi (SLO).',
  'Mencakup dokumentasi teknis Slide 23 & 28–30 serta kontrak terbaru tahun 2025–2026 (termasuk upgrade daya 7.500 kVA ke 10.390 kVA PT Yili Indonesia Dairy).',
  '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp',
  '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg',
  true
),
(
  'transformer-panels',
  'cluster',
  3,
  'Instalasi Panel Switchgear, RMU & Transformator Daya',
  'industri-jaringan',
  'Panel & Transformator',
  'Prabumulih, Jambi, Cikarang & Jakarta',
  '2019 – 2026',
  2025,
  'Company Profile Slide 17–18, 23–25 & 29–30',
  'Pemasangan LV/MV switchgear, Ring Main Unit (RMU), unit trafo daya & oil treatment',
  'Rangkaian proyek pengadaan, penggantian, dan pemeliharaan panel distribusi LV/MV, gardu Ring Main Unit (RMU), serta unit transformator daya pada fasilitas industri dan migas.',
  '["Penggantian unit transformator area Talang Jimar, Tanjung Tiga & Ogan", "Pemasangan gardu Ring Main Unit (RMU) Struktur Sungai Gelam Jambi", "Penambahan & penggantian LV Switchgear, Panel SDP, COS & Capacitor Bank", "Penggantian packing & treatment oil transformator daya"]'::jsonb,
  'Menggabungkan kemampuan rigging/mobilisasi crane untuk penempatan unit transformator dengan keahlian perakitan koneksi busbar, kabel kontrol, dan proteksi kubikel.',
  'Didukung dokumentasi lapangan pengangkatan trafo, instalasi ruang kubikel, dan rekam jejak multi-lokasi di Sumatera Selatan, Jambi, Cikarang, dan Jakarta.',
  '/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp',
  '/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg',
  true
),
(
  'hospital-electrical',
  'cluster',
  4,
  'Instalasi Elektrikal Fasilitas Kesehatan & Rumah Sakit',
  'rumah-sakit',
  'Instalasi Gedung',
  'Fasilitas Layanan Kesehatan',
  'Dokumentasi Profil 2026',
  2025,
  'Company Profile Slide 20–21',
  'Instalasi jalur distribusi plafon, pencahayaan koridor/lobi & kelistrikan ruang rawat inap',
  'Dokumentasi pekerjaan instalasi sistem kelistrikan pada bangunan rumah sakit, meliputi penataan jalur konduit dan kabel plafon, pencahayaan area pelayanan publik, hingga kelistrikan ruang perawatan.',
  '["Pemasangan jalur kabel distribusi dan konduit di atas plafon", "Instalasi kelistrikan ruang rawat inap & area panel headwall", "Sistem pencahayaan dan distribusi daya lobi, resepsionis & koridor", "Kerapian instalasi interior sesuai fungsi ruang pelayanan medis"]'::jsonb,
  'Penataan jalur distribusi elektrikal dilakukan bertahap mengikuti progres interior bangunan medis agar akses perawatan dan keandalan titik daya di setiap ruang rawat terjaga.',
  'Terdokumentasi dalam 9 foto tahapan konstruksi hingga ruang fungsional selesai pada Slide 20–21 Company Profile.',
  '/images/enhanced/proyek-instalasi-rs-lobi-enhanced.webp',
  '/images/enhanced/proyek-instalasi-rs-lobi-enhanced.jpg',
  true
),
(
  'water-injection-piping',
  'cluster',
  5,
  'Perpipaan Air Injeksi & Trunkline Lapangan Migas',
  'migas-energi',
  'Mekanikal & Perpipaan',
  'PT Pertamina EP Prabumulih & Jambi Field',
  '2017 – 2023',
  2023,
  'Company Profile Slide 17 (No. 1, 16), Slide 26 & Slide 38',
  'Pengelasan jalur pipa air injeksi, penyisipan pipa trunkline & FAT valve injeksi',
  'Pekerjaan konstruksi mekanikal perpipaan fasilitas produksi migas, meliputi instalasi pipa air injeksi di Prabumulih Field, penyisipan trunkline Bajubang–Tempino, serta upgrading fasilitas Booster Station.',
  '["Fabrikasi & pengelasan jalur perpipaan air injeksi di lapangan", "Penyisipan pipa trunkline Bajubang – Tempino (Jambi Field)", "FAT valve untuk pekerjaan pipa air injeksi Zona 4 Prabumulih Field", "Upgrading fasilitas produksi lengkap material valve, flange & fitting"]'::jsonb,
  'Melaksanakan pekerjaan pengelasan pipa bertekanan dan pemasangan valve dengan pengawasan K3 migas serta verifikasi FAT sebelum instalasi lapangan.',
  'Tercatat dalam tabel pengalaman (Slide 17) dan dokumentasi visual lapangan/FAT pada Slide 26 serta Slide 38.',
  '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp',
  '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg',
  true
),
(
  'fat-heater-treater',
  'cluster',
  6,
  'Fabrikasi Fire Tube & Perbaikan Heater Treater',
  'migas-energi',
  'Fabrikasi & Instrumentasi',
  'Pertamina EP Ramba Field / SP Tanjung Laban',
  'Dokumentasi Workshop 2025',
  2025,
  'Company Profile Slide 42–44',
  'Fabrikasi unit fire tube, perakitan panel kontrol instrumen & inspeksi heater treater',
  'Pekerjaan fabrikasi fire tube dan rekondisi/perbaikan sistem Heater Treater beserta panel kendali instrumen (modul kontrol Honeywell) untuk fasilitas pengolahan migas Ramba Field / SP Tanjung Laban.',
  '["Fabrikasi dan pengujian tekanan unit Fire Tube di workshop", "Perakitan & pengkabelan panel kontrol Heater Treater", "Integrasi modul kontrol temperatur/proses & indikator lapangan", "Inspeksi dan pengujian fungsi bersama sebelum pengiriman ke site"]'::jsonb,
  'Mengombinasikan ketelitian fabrikasi bejana/pipa pemanas dengan integrasi panel kontrol instrumentasi industri agar siap dipasang di stasiun pengumpul.',
  'Didokumentasikan dalam seri foto beresolusi tinggi pada Slide 42–44 Company Profile.',
  '/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp',
  '/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg',
  true
),
(
  'hydrant-compressor-system',
  'cluster',
  7,
  'Instalasi Sistem Hydrant Pemadam & Jaringan Kompresor',
  'industri-jaringan',
  'Mekanikal & Proteksi',
  'Fasilitas Gedung & Utilitas Industri',
  'Dokumentasi Profil 2026',
  2025,
  'Company Profile Slide 31–32',
  'Pemasangan pompa hydrant, pillar/box hydrant, panel MCFA fire alarm & unit kompresor udara',
  'Pekerjaan mekanikal-elektrikal utilitas keselamatan dan udara tekan bangunan, mencakup ruang pompa pemadam kebakaran, jaringan hydrant luar/dalam ruang, panel alarm kebakaran, serta instalasi kompresor.',
  '["Instalasi pompa pemadam kebakaran, pressure tank & panel kontrol pompa", "Pemasangan box hydrant dalam ruang, hose reel & pillar hydrant eksterior", "Instalasi panel Master Control Fire Alarm (MCFA) & jalur kabel detektor", "Pemasangan kompresor udara, receiver tank, regulator & manifold pipa"]'::jsonb,
  'Menyatukan instalasi perpipaan mekanikal bertekanan dengan panel kendali otomatis sehingga sistem proteksi kebakaran dan suplai udara tekan bekerja andal.',
  'Terdokumentasi lengkap dalam 11 foto terpisah pada Slide 31 dan Slide 32 Company Profile.',
  '/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.webp',
  '/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.jpg',
  false
),
(
  'residential-electrical',
  'cluster',
  8,
  'Instalasi Jaringan Distribusi Listrik Perumahan',
  'perumahan-gedung',
  'Distribusi Kawasan',
  'Kawasan Hunian & Perumahan',
  'Dokumentasi Profil 2026',
  2024,
  'Company Profile Slide 22',
  'Pemasangan kabinet distribusi kawasan, jalur kabel bawah tanah & penerangan jalan umum',
  'Pembangunan infrastruktur distribusi kelistrikan kawasan hunian, mencakup pemasangan panel/kabinet pembagi di tepi jalur lingkungan, jaringan kabel kawasan, dan tiang penerangan jalan.',
  '["Pemasangan kabinet distribusi listrik luar ruang (outdoor feeder pillar)", "Penarikan jalur distribusi listrik deret hunian", "Instalasi tiang dan armatur penerangan jalan lingkungan", "Penataan titik distribusi yang rapi dan aman bagi penghuni"]'::jsonb,
  'Menyediakan tata letak kabinet distribusi dan jalur penerangan kawasan yang terintegrasi sejak tahap pembangunan infrastruktur jalan perumahan.',
  'Terdokumentasi pada 9 foto pekerjaan lapangan di Slide 22 Company Profile.',
  '/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.webp',
  '/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.jpg',
  false
)
ON CONFLICT (id) DO UPDATE SET
  record_type = EXCLUDED.record_type,
  sort_order = EXCLUDED.sort_order,
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  work_type = EXCLUDED.work_type,
  client_or_location = EXCLUDED.client_or_location,
  date_label = EXCLUDED.date_label,
  year = EXCLUDED.year,
  source_ref = EXCLUDED.source_ref,
  subtitle = EXCLUDED.subtitle,
  summary = EXCLUDED.summary,
  scope = EXCLUDED.scope,
  solution = EXCLUDED.solution,
  result_note = EXCLUDED.result_note,
  image_webp = EXCLUDED.image_webp,
  image_jpg = EXCLUDED.image_jpg,
  is_featured = EXCLUDED.is_featured;

-- ============================================================================
-- 3. SEED: portfolio — Part B: All 34 Experience Table Records (Slide 17–18)
-- ============================================================================

INSERT INTO bsm_profile.portfolio (
  id, record_type, sort_order, title, category, work_type, client_or_location,
  date_label, year, source_ref, summary, is_featured
) VALUES
('exp-34', 'experience', 101, 'Jasa Pekerjaan Perizinan, Sertifikasi Laik Operasi (SLO) Upgrade Daya 7.500 kVA ke 10.390 kVA & Instalasi Kabel Primer Trafo 20 kV Single Core Trafo 3.150 kVA', 'industri-jaringan', 'Jasa Elektrikal MV', 'PT Yili Indonesia Dairy', '2/20/2026', 2026, 'Slide 18 · No. 34', 'Pekerjaan jasa instalasi kabel primer 20 kV trafo 3.150 kVA serta pengurusan perizinan dan SLO peningkatan daya ke 10.390 kVA.', true),
('exp-33', 'experience', 102, 'Material Pekerjaan Perizinan, Sertifikasi Laik Operasi (SLO) Upgrade Daya 7.500 kVA ke 10.390 kVA & Instalasi Kabel Primer Trafo 20 kV Single Core Trafo 3.150 kVA', 'industri-jaringan', 'Pengadaan Material', 'PT Yili Indonesia Dairy', '2/20/2026', 2026, 'Slide 18 · No. 33', 'Penyediaan material kabel primer 20 kV single core dan perlengkapan upgrade daya 7.500 kVA ke 10.390 kVA.', false),
('exp-31', 'experience', 103, 'Pemasangan Baru Daya 197.000 VA, Penarikan Kabel JTR 4x70mm², Tiang Panel Utama COS dan Capacitor Bank', 'industri-jaringan', 'Jasa Elektrikal', 'PT Motive Mulia', '9/22/2025', 2025, 'Slide 18 · No. 31', 'Instalasi pasang baru daya 197 kVA lengkap penarikan kabel JTR, panel COS, dan unit capacitor bank.', true),
('exp-30', 'experience', 104, 'Pekerjaan Normalisasi Jaringan SKTM Temporary', 'industri-jaringan', 'Jasa Elektrikal MV', 'PT Leighton Contractors Indonesia', '7/28/2025', 2025, 'Slide 18 · No. 30', 'Pekerjaan normalisasi saluran kabel tegangan menengah (SKTM) temporary.', true),
('exp-29', 'experience', 105, 'Jasa Pengadaan dan Penggantian Panel SDP High Frequency Welding', 'industri-jaringan', 'Panel & Transformator', 'Cikarang, Jawa Barat', '6/2/2025', 2025, 'Slide 18 · No. 29', 'Pengadaan dan penggantian Sub Distribution Panel (SDP) untuk mesin High Frequency Welding di Cikarang.', false),
('exp-28', 'experience', 106, 'Penggantian Packing dan Treatment Oil Trafo', 'industri-jaringan', 'Pemeliharaan', 'Kemenkumham, Jakarta', '4/24/2025', 2025, 'Slide 18 · No. 28', 'Pemeliharaan penggantian packing perapat dan purifikasi/treatment oli transformator daya.', true),
('exp-27', 'experience', 107, 'Jasa Pemeliharaan dan Pengecekan Komponen Listrik Tegangan Menengah dan Tegangan Rendah', 'industri-jaringan', 'Pemeliharaan', 'KITIC, Deltamas, Cikarang', '4/14/2025', 2025, 'Slide 18 · No. 27', 'Inspeksi dan pemeliharaan preventif komponen distribusi TM dan TR di kawasan industri KITIC Deltamas.', false),
('exp-32', 'experience', 108, 'Jaringan Listrik Temporary 520 kVA', 'industri-jaringan', 'Jasa Elektrikal', 'GIIC Cikarang', '1/14/2025', 2025, 'Slide 18 · No. 32', 'Instalasi jaringan suplai listrik temporary kapasitas 520 kVA di kawasan industri GIIC Cikarang.', false),
('exp-26', 'experience', 109, 'Jasa Pengadaan dan Pemasangan Gardu Ring Main Unit (RMU) di Struktur Sungai Gelam PT PHR Zona 1 Field Jambi', 'migas-energi', 'Panel & Transformator', 'PT Pertamina Jambi Field', '1/22/2024', 2024, 'Slide 18 · No. 26', 'Pengadaan serta instalasi gardu Ring Main Unit (RMU) pada Struktur Sungai Gelam PT Pertamina Hulu Rokan Zona 1.', true),
('exp-25', 'experience', 110, 'Pembelian Material Cavins FCI Inserts F/3-1/2" TBG Sebanyak 6 Set untuk Kebutuhan Operasional Fungsi WOWS', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '11/1/2023', 2023, 'Slide 18 · No. 25', 'Pengadaan 6 set material Cavins FCI Inserts ukuran 3-1/2 inci TBG untuk fungsi WOWS.', false),
('exp-24', 'experience', 111, 'Pengadaan Jasa Upgrading Gardu Listrik Tegangan Menengah 13,8 kV Pendopo Field', 'migas-energi', 'Jasa Elektrikal MV', 'PT Pertamina Pendopo Field', '25/10/2023', 2023, 'Slide 18 · No. 24', 'Pekerjaan jasa upgrading gardu distribusi listrik tegangan menengah 13,8 kV di Pertamina EP Pendopo Field.', true),
('exp-23', 'experience', 112, 'Penggantian Unit Transformator Area Talang Jimar, Tanjung Tiga dan Ogan Field Prabumulih', 'migas-energi', 'Panel & Transformator', 'PT Pertamina Prabumulih Field', '10/25/2023', 2023, 'Slide 18 · No. 23', 'Pekerjaan penggantian unit transformator distribusi di tiga area operasi Field Prabumulih.', false),
('exp-22', 'experience', 113, 'Pembelian Material FCI Inserts F/2-3/8 untuk Kebutuhan Operasional Fungsi WOWS', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '9/16/2023', 2023, 'Slide 18 · No. 22', 'Pengadaan material FCI Inserts F/2-3/8 untuk mendukung operasional WOWS Field Jambi.', false),
('exp-21', 'experience', 114, 'Pembelian Material Sucker Rod Ukuran 3/4 x 2.1/2 In dan 7/8 x 2.1/2 untuk Kebutuhan Operasional Fungsi WOWS', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '9/16/2023', 2023, 'Slide 18 · No. 21', 'Pengadaan sucker rod produksi migas untuk operasional fungsi WOWS PT Pertamina EP Field Jambi.', false),
('exp-20', 'experience', 115, 'Pembelian Material FCI Inserts F/2-7/8 untuk Kebutuhan Operasional Fungsi WOWS', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '9/16/2023', 2023, 'Slide 18 · No. 20', 'Pengadaan material FCI Inserts ukuran F/2-7/8 untuk fungsi WOWS Field Jambi.', false),
('exp-19', 'experience', 116, 'Pembelian Paper Chart dan Pen Chart Recorder Colour Green untuk Kebutuhan Operasional Fungsi Produksi', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '8/5/2023', 2023, 'Slide 17 · No. 19', 'Penyediaan perlengkapan instrumen pencatat produksi (paper chart & pen chart recorder).', false),
('exp-18', 'experience', 117, 'Pembelian Pen Chart Recorder Colour Blue dan Colour Red untuk Kebutuhan Operasional Fungsi Produksi', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '8/5/2023', 2023, 'Slide 17 · No. 18', 'Penyediaan instrumen pen chart recorder warna biru dan merah untuk fungsi produksi Field Jambi.', false),
('exp-17', 'experience', 118, 'Pembelian Material Tubing Swab Cup Size 3.1/2 In dan Swab Cup 2.7/8" untuk Kebutuhan Operasional Fungsi WOWS', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '6/3/2023', 2023, 'Slide 17 · No. 17', 'Pengadaan tubing swab cup dua ukuran untuk operasional perawatan sumur (WOWS).', false),
('exp-16', 'experience', 119, 'Biaya Jasa Pekerjaan Penyisipan Pipa Trunkline Bajubang – Tempino', 'migas-energi', 'Mekanikal & Perpipaan', 'PT Pertamina Jambi Field', '5/19/2023', 2023, 'Slide 17 · No. 16', 'Pekerjaan jasa mekanikal penyisipan jalur pipa penyalur (trunkline) ruas Bajubang – Tempino.', false),
('exp-15', 'experience', 120, 'Pengadaan Spare Part Control Valve', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '13/02/2023', 2023, 'Slide 17 · No. 15', 'Penyediaan suku cadang control valve fasilitas produksi Prabumulih Field.', false),
('exp-14', 'experience', 121, 'Pengadaan Spare Part Flow Recorder', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '30/01/2023', 2023, 'Slide 17 · No. 14', 'Penyediaan suku cadang instrumen flow recorder di Prabumulih Field.', false),
('exp-13', 'experience', 122, 'Pengadaan BigJoe Fisher 630 Size 2"', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '28/11/2022', 2022, 'Slide 17 · No. 13', 'Pengadaan unit regulator tekanan gas BigJoe Fisher 630 ukuran 2 inci.', false),
('exp-12', 'experience', 123, 'Pengadaan Connector, Fitting, Valve & Tube Instrument', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '24/11/2022', 2022, 'Slide 17 · No. 12', 'Pengadaan komponen tubing, fitting, konektor, dan katup instrumentasi.', false),
('exp-11', 'experience', 124, 'Penggantian Panel Distribusi Low Voltage SP PBM, SKG PBM, PPP, Perkantoran Prabumulih Aset 2 PT Pertamina EP', 'migas-energi', 'Panel & Transformator', 'PT Pertamina Prabumulih Field', '11/18/2022', 2022, 'Slide 17 · No. 11', 'Pekerjaan penggantian panel distribusi tegangan rendah di berbagai stasiun dan perkantoran Prabumulih Field.', false),
('exp-10', 'experience', 125, 'Pengadaan Material Scraper Disc Heavy Duty 28 In PT Pertamina Pendopo Field', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Pendopo Field', '18/08/2022', 2022, 'Slide 17 · No. 10', 'Penyediaan material pigging scraper disc heavy duty ukuran 28 inci.', false),
('exp-09', 'experience', 126, 'Pengadaan Material BigJoe, Connector, Fitting, Valve & Tube', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '15/06/2022', 2022, 'Slide 17 · No. 9', 'Pengadaan paket regulator BigJoe beserta konektor, fitting, valve, dan tubing.', false),
('exp-08', 'experience', 127, 'Pemeliharaan Peralatan Instrumentasi di SP Lembak, SP I GNK & SPK II GNK', 'migas-energi', 'Pemeliharaan', 'PT Pertamina Prabumulih Field', '4/4/2022', 2022, 'Slide 17 · No. 8', 'Jasa pemeliharaan peralatan instrumentasi proses pada tiga stasiun pengumpul Prabumulih Field.', false),
('exp-07', 'experience', 128, 'Penyediaan Spare Parts Liquid Level Controller dan Pressure Controller', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '14/03/2022', 2022, 'Slide 17 · No. 7', 'Pengadaan suku cadang pengendali level cairan dan pengendali tekanan proses.', false),
('exp-06', 'experience', 129, 'Pengadaan Spare Part Pompa Chemical Series 5000', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Prabumulih Field', '3/10/2022', 2022, 'Slide 17 · No. 6', 'Penyediaan suku cadang pompa injeksi kimia Series 5000.', false),
('exp-05', 'experience', 130, 'Pengadaan dan Instalasi Auto Recloser untuk Segmentasi Proteksi Jaringan Listrik Tegangan Menengah di Area Ramba Camp', 'migas-energi', 'Jasa Elektrikal MV', 'PT Pertamina Ramba Field', '12/31/2020', 2020, 'Slide 17 · No. 5', 'Pengadaan serta instalasi unit Auto Recloser guna segmentasi proteksi jaringan MV di Ramba Camp.', false),
('exp-04', 'experience', 131, 'Penggantian Spare Part Elmot Pompa IDP dan Pemasangan Kabel Leader di SP6 Talang Jimar Prabumulih Field Aset 2', 'migas-energi', 'Jasa Elektrikal', 'PT Pertamina Prabumulih Field', '2/6/2020', 2020, 'Slide 17 · No. 4', 'Perbaikan motor listrik (elmot) pompa IDP dan instalasi kabel leader di SP6 Talang Jimar.', false),
('exp-03', 'experience', 132, 'Jasa Penambahan Panel Low Voltage Switch Gear di SKG XI Lembak PT Pertamina EP Aset 2 Prabumulih Field', 'migas-energi', 'Panel & Transformator', 'PT Pertamina Prabumulih Field', '9/20/2019', 2019, 'Slide 17 · No. 3', 'Jasa penambahan panel Low Voltage Switchgear pada Stasiun Kompresor Gas XI Lembak.', false),
('exp-02', 'experience', 133, 'Pengadaan Gas Cooler untuk Kebutuhan Relokasi Compressor SKG Lembak ke SP Ogan (POFD Ogan Phase 2)', 'migas-energi', 'Pengadaan Material', 'PT Pertamina Jambi Field', '8/10/2018', 2018, 'Slide 17 · No. 2', 'Pengadaan unit Gas Cooler untuk proyek relokasi kompresor SKG Lembak ke SP Ogan.', false),
('exp-01', 'experience', 134, 'Upgrading Fasilitas Produksi Booster Station Niru c/w Material Valve, Flange dan Fitting, Limau Field Aset 2 PT Pertamina EP', 'migas-energi', 'Mekanikal & Perpipaan', 'PT Pertamina Limau Field', '1/8/2017', 2017, 'Slide 17 · No. 1', 'Pekerjaan upgrading fasilitas produksi Booster Station Niru beserta penyediaan valve, flange, dan fitting.', false)
ON CONFLICT (id) DO UPDATE SET
  record_type = EXCLUDED.record_type,
  sort_order = EXCLUDED.sort_order,
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  work_type = EXCLUDED.work_type,
  client_or_location = EXCLUDED.client_or_location,
  date_label = EXCLUDED.date_label,
  year = EXCLUDED.year,
  source_ref = EXCLUDED.source_ref,
  summary = EXCLUDED.summary,
  is_featured = EXCLUDED.is_featured;

-- ============================================================================
-- 4. SEED: gallery (24 Enhanced Documentary & Fabrication Photos)
-- ============================================================================

INSERT INTO bsm_profile.gallery (
  id, sort_order, category, title, caption, source_slide,
  image_webp, image_jpg, width, height, is_featured
) VALUES
('gal-01', 1, 'elektrikal-mv', 'Deret Panel & Kubikel Medium Voltage Switchgear', 'Dokumentasi ruang kubikel tegangan menengah dan jalur kabel MV merah (Slide 23).', 23, '/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp', '/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg', 1920, 1266, true),
('gal-02', 2, 'elektrikal-mv', 'Bangunan Gardu Distribusi 13,8 kV Pendopo Field', 'Fasilitas gardu listrik dan menara jaringan 13,8 kV pada pekerjaan di Pertamina EP Pendopo Field (Slide 24).', 24, '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp', '/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg', 1920, 1080, true),
('gal-03', 3, 'rumah-sakit-perumahan', 'Instalasi Pencahayaan & Elektrikal Lobi Rumah Sakit', 'Hasil instalasi pencahayaan dan kelistrikan interior lobi fasilitas kesehatan (Slide 21).', 21, '/images/enhanced/proyek-instalasi-rs-lobi-enhanced.webp', '/images/enhanced/proyek-instalasi-rs-lobi-enhanced.jpg', 3136, 1386, true),
('gal-04', 4, 'fat-commissioning', 'Inspeksi Panel Kontrol & Unit Heater Treater', 'Pemeriksaan panel kontrol instrumen dan unit Heater Treater di workshop sebelum pengiriman (Slide 43).', 43, '/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp', '/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg', 3200, 1802, true),
('gal-05', 5, 'mekanikal-hydrant', 'Fabrikasi & Pengujian Fire Tube Produksi Migas', 'Unit Fire Tube hasil fabrikasi baja untuk kebutuhan fasilitas Ramba Field / SP Tanjung Laban (Slide 42).', 42, '/images/enhanced/proyek-fabrikasi-fire-tube-enhanced.webp', '/images/enhanced/proyek-fabrikasi-fire-tube-enhanced.jpg', 3200, 1802, true),
('gal-06', 6, 'elektrikal-mv', 'Mobilisasi & Pengangkatan Transformator Daya', 'Pengangkatan unit transformator distribusi menggunakan crane di lokasi pemasangan (Slide 29).', 29, '/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.webp', '/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.jpg', 1280, 945, true),
('gal-07', 7, 'fat-commissioning', 'Factory Acceptance Test (FAT) Panel MV Pendopo', 'Inspeksi bersama kubikel MV pada tahapan FAT untuk proyek upgrading gardu Pendopo Field (Slide 39).', 39, '/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.webp', '/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.jpg', 1280, 1013, true),
('gal-08', 8, 'mekanikal-hydrant', 'Instalasi Perpipaan Air Injeksi Prabumulih Field', 'Tim lapangan melaksanakan pekerjaan instalasi perpipaan air injeksi di fasilitas produksi migas (Slide 26).', 26, '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp', '/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg', 1280, 816, true),
('gal-09', 9, 'elektrikal-mv', 'Terminasi Kabel Tiga Fasa Bushing Transformator', 'Detail pekerjaan terminasi kabel tegangan menengah pada terminal transformator (Slide 30).', 30, '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp', '/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg', 1280, 1011, false),
('gal-10', 10, 'elektrikal-mv', 'Unit Transformator Daya & Koneksi Kabel MV', 'Unit transformator terpasang di ruang gardu beserta jalur kabel tray atas (Slide 23).', 23, '/images/enhanced/proyek-instalasi-trafo-distribusi-enhanced.webp', '/images/enhanced/proyek-instalasi-trafo-distribusi-enhanced.jpg', 1280, 956, false),
('gal-11', 11, 'elektrikal-mv', 'Instalasi Jalur Cable Tray Plafon Industri', 'Pemasangan sistem penyangga cable tray elektrikal dalam gedung (Slide 28).', 28, '/images/enhanced/proyek-cable-tray-elektrikal-enhanced.webp', '/images/enhanced/proyek-cable-tray-elektrikal-enhanced.jpg', 1280, 1087, false),
('gal-12', 12, 'rumah-sakit-perumahan', 'Jalur Kabel & Konduit Plafon Fasilitas Kesehatan', 'Tahap konstruksi instalasi jalur kabel elektrikal pada plafon bangunan rumah sakit (Slide 20).', 20, '/images/enhanced/proyek-jalur-kabel-rs-enhanced.webp', '/images/enhanced/proyek-jalur-kabel-rs-enhanced.jpg', 1280, 1028, false),
('gal-13', 13, 'rumah-sakit-perumahan', 'Instalasi Kelistrikan Ruang Rawat Inap', 'Penyelesaian instalasi kelistrikan dan panel headwall pada ruang perawatan rumah sakit (Slide 20).', 20, '/images/enhanced/proyek-instalasi-rs-ruang-rawat-enhanced.webp', '/images/enhanced/proyek-instalasi-rs-ruang-rawat-enhanced.jpg', 1280, 839, false),
('gal-14', 14, 'rumah-sakit-perumahan', 'Distribusi Listrik & PJU Kawasan Perumahan', 'Jaringan tiang penerangan jalan dan kabinet distribusi listrik kawasan hunian (Slide 22).', 22, '/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.webp', '/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.jpg', 1280, 956, false),
('gal-15', 15, 'mekanikal-hydrant', 'Ruang Panel & Pompa Sistem Hydrant Pemadam', 'Instalasi panel kontrol dan unit pompa pemadam kebakaran terintegrasi (Slide 31).', 31, '/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.webp', '/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.jpg', 1280, 789, false),
('gal-16', 16, 'mekanikal-hydrant', 'Panel Master Control Fire Alarm (MCFA)', 'Pemasangan panel pusat kendali deteksi dan alarm kebakaran gedung (Slide 31).', 31, '/images/enhanced/proyek-panel-alarm-kebakaran-enhanced.webp', '/images/enhanced/proyek-panel-alarm-kebakaran-enhanced.jpg', 1280, 795, false),
('gal-17', 17, 'mekanikal-hydrant', 'Instalasi Unit Kompresor & Air Receiver Tank', 'Pemasangan kompresor udara lengkap tangki penampung, filter regulator, dan jalur pipa (Slide 32).', 32, '/images/enhanced/proyek-instalasi-pipa-kompresor-enhanced.webp', '/images/enhanced/proyek-instalasi-pipa-kompresor-enhanced.jpg', 1280, 956, false),
('gal-18', 18, 'fabrikasi-produk', 'Fabrikasi Unit Tangki Gandeng Industri', 'Hasil pekerjaan fabrikasi tangki gandeng bergerak lengkap sasis dan pompa (Slide 36).', 36, '/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp', '/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg', 2164, 1264, false),
('gal-19', 19, 'fabrikasi-produk', 'Karoseri & Rekondisi Tangki Truk Operasional', 'Pekerjaan karoseri perbaikan dan pengecatan tangki mobil industri (Slide 34).', 34, '/images/enhanced/produk-karoseri-tangki-truk-enhanced.webp', '/images/enhanced/produk-karoseri-tangki-truk-enhanced.jpg', 1728, 1544, false),
('gal-20', 20, 'fabrikasi-produk', 'Fabrikasi Body & Screw Conveyor', 'Perakitan komponen screw conveyor logam di bengkel fabrikasi (Slide 35).', 35, '/images/enhanced/produk-body-screw-conveyor-enhanced.webp', '/images/enhanced/produk-body-screw-conveyor-enhanced.jpg', 1440, 1324, false),
('gal-21', 21, 'fabrikasi-produk', 'Fabrikasi Impeller & Housing ID Fan Blower', 'Unit kipas sentrifugal industri (ID Fan Blower) hasil fabrikasi bengkel (Slide 36).', 36, '/images/enhanced/produk-id-fan-blower-enhanced.webp', '/images/enhanced/produk-id-fan-blower-enhanced.jpg', 1344, 1004, false),
('gal-22', 22, 'fabrikasi-produk', 'Fabrikasi Komponen Shell Cyclone Baja', 'Pengerjaan kerucut dan silinder baja Shell Cyclone untuk fasilitas industri (Slide 37).', 37, '/images/enhanced/produk-shell-cyclone-fabrikasi-enhanced.webp', '/images/enhanced/produk-shell-cyclone-fabrikasi-enhanced.jpg', 1590, 984, false),
('gal-23', 23, 'fabrikasi-produk', 'Cetakan U-Ditch / Mal Saluran Beton Pracetak', 'Fabrikasi cetakan baja U-Ditch untuk kebutuhan konstruksi saluran sipil (Slide 37).', 37, '/images/enhanced/produk-cetakan-uditch-sipil-enhanced.webp', '/images/enhanced/produk-cetakan-uditch-sipil-enhanced.jpg', 1440, 1304, false),
('gal-24', 24, 'fabrikasi-produk', 'Rekondisi & Fabrikasi Bucket Alat Berat', 'Pekerjaan fabrikasi dan penguatan bucket excavator SK 200 (Slide 33).', 33, '/images/enhanced/produk-bucket-alat-berat-enhanced.webp', '/images/enhanced/produk-bucket-alat-berat-enhanced.jpg', 1728, 1277, false)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  caption = EXCLUDED.caption,
  source_slide = EXCLUDED.source_slide,
  image_webp = EXCLUDED.image_webp,
  image_jpg = EXCLUDED.image_jpg,
  width = EXCLUDED.width,
  height = EXCLUDED.height,
  is_featured = EXCLUDED.is_featured;

-- ============================================================================
-- 5. SEED: team (Factual Capability Divisions from Slide 4, 14–15 — Privacy Safe)
-- ============================================================================

INSERT INTO bsm_profile.team (id, sort_order, name, role, qualification, category, note) VALUES
(
  'team-01',
  1,
  'Divisi Teknik Kelistrikan Bersertifikat',
  'Tenaga Teknik Instalasi & Distribusi Listrik',
  '4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan (APEI) • Slide 14',
  'Kelistrikan',
  'Memiliki rincian unit kompetensi terdaftar untuk pelaksanaan dan pengawasan instalasi tenaga listrik.'
),
(
  'team-02',
  2,
  'Tim Operasi K3 & Lapangan Migas',
  'Pelaksana Konstruksi, Perpipaan & Gardu MV',
  'Standar ISO 45001:2018 & Kualifikasi e-CHSEMS Risiko Sedang–Tinggi',
  'HSE & Konstruksi',
  'Berpengalaman bekerja di area fasilitas aktif hulu migas (Pertamina EP) dan kawasan industri manufaktur.'
),
(
  'team-03',
  3,
  'Tim Pengadaan, Fabrikasi & Pengujian (FAT)',
  'Procurement, Workshop Fabrication & Commissioning Support',
  'Standar Mutu ISO 9001:2015 • Palembang & Karawang',
  'Engineering & Supply',
  'Menangani verifikasi spesifikasi suku cadang, pengawasan fabrikasi bengkel, serta pendampingan FAT bersama klien.'
)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  name = EXCLUDED.name,
  role = EXCLUDED.role,
  qualification = EXCLUDED.qualification,
  category = EXCLUDED.category,
  note = EXCLUDED.note;

-- ============================================================================
-- 6. SEED: contacts (Head Office Palembang & Branch Office Karawang)
-- ============================================================================

INSERT INTO bsm_profile.contacts (
  id, sort_order, office_type, city, label, address,
  phone_display, phone_number, whatsapp_display, whatsapp_number,
  email, maps_query, notes
) VALUES
(
  'hq-palembang',
  1,
  'head_office',
  'Palembang',
  'Kantor Pusat — Sumatera Selatan',
  'Komplek Kedamaian Permai Blok II No. 1, RT 010 / RW 002, Kel. Bukit Sangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114',
  '0821-8396-5979',
  '6282183965979',
  '0812-1265-9303',
  '6281212659303',
  'ptbsm.inc@gmail.com',
  'Komplek Kedamaian Permai Bukit Sangkal Kalidoni Palembang 30114',
  'Melayani koordinasi pusat, tender korporat, serta operasional wilayah Sumatera Selatan, Jambi, dan sekitarnya.'
),
(
  'branch-karawang',
  2,
  'branch_office',
  'Karawang',
  'Kantor Cabang — Jawa Barat',
  'Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Telukjambe Timur, Karawang, Jawa Barat 41360',
  NULL,
  NULL,
  '0812-1265-9303',
  '6281212659303',
  'ptbsmjakarta.inc@gmail.com',
  'Sentraland Residence 2 Perumnas Bumi Telukjambe Karawang 41360',
  'Melayani koordinasi proyek kawasan industri Cikarang, Karawang, Jakarta, dan Jawa Barat. Hubungi melalui WhatsApp resmi atau email cabang.'
)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  office_type = EXCLUDED.office_type,
  city = EXCLUDED.city,
  label = EXCLUDED.label,
  address = EXCLUDED.address,
  phone_display = EXCLUDED.phone_display,
  phone_number = EXCLUDED.phone_number,
  whatsapp_display = EXCLUDED.whatsapp_display,
  whatsapp_number = EXCLUDED.whatsapp_number,
  email = EXCLUDED.email,
  maps_query = EXCLUDED.maps_query,
  notes = EXCLUDED.notes;

-- ============================================================================
-- 7. SEED: faqs
-- ============================================================================

INSERT INTO bsm_profile.faqs (id, sort_order, category, question, answer) VALUES
(
  'faq-01',
  1,
  'Layanan',
  'Bidang pekerjaan apa saja yang ditangani oleh PT Berjaya Sukses Makmur?',
  'PT Berjaya Sukses Makmur melayani 5 pilar terintegrasi: (1) Kontraktor Elektrikal & Jaringan 6–20 kV SKTM/SUTM beserta pengurusan SLO, (2) Panel LV/MV, Cubicle, RMU & Transformator Daya, (3) Mekanikal, Perpipaan Migas, Sistem Hydrant & Kompresor, (4) General Supplier suku cadang industri/migas, serta (5) Sipil, Fabrikasi Logam & Karoseri.'
),
(
  'faq-02',
  2,
  'Tender & K3',
  'Apakah PT BSM memiliki kualifikasi K3 untuk proyek migas dan kawasan industri?',
  'Ya. Dalam Company Profile 2026 tercantum Sertifikat e-CHSEMS PT Pertamina EP Nomor 9179/PEP/2026 dengan hasil Lulus Kategori Risiko Sedang dan Tinggi (berlaku s.d. 22 Desember 2027), didukung sertifikasi sistem manajemen ISO 9001:2015, ISO 14001:2015, dan ISO 45001:2018.'
),
(
  'faq-03',
  3,
  'Wilayah',
  'Di wilayah mana saja PT BSM dapat melaksanakan pekerjaan proyek?',
  'Kami memiliki Kantor Pusat di Palembang (Sumatera Selatan) dan Kantor Cabang di Karawang (Jawa Barat). Rekam jejak proyek kami mencakup lapangan migas di Sumatera Selatan & Jambi (Prabumulih, Pendopo, Ramba, Limau, Sungai Gelam) hingga kawasan industri di Cikarang, Deltamas, GIIC, dan Jakarta.'
),
(
  'faq-04',
  4,
  'Elektrikal',
  'Apakah BSM melayani upgrade daya listrik pabrik sekaligus pengurusan SLO?',
  'Ya. Salah satu rekam jejak terbaru pada Februari 2026 adalah penyediaan material, instalasi kabel primer trafo 20 kV single-core untuk trafo 3.150 kVA, serta pengurusan perizinan dan Sertifikasi Laik Operasi (SLO) upgrade daya dari 7.500 kVA ke 10.390 kVA.'
),
(
  'faq-05',
  5,
  'Pengadaan',
  'Bagaimana prosedur mengundang PT BSM untuk tender atau permintaan penawaran (RFQ)?',
  'Tim pengadaan dapat mengirimkan dokumen RFQ, BoQ, atau kerangka acuan kerja melalui email resmi kantor pusat (ptbsm.inc@gmail.com), email cabang Jawa Barat (ptbsmjakarta.inc@gmail.com), atau mempercepat koordinasi awal melalui formulir brief WhatsApp di situs ini.'
),
(
  'faq-06',
  6,
  'Vendor',
  'Bagaimana cara mendapatkan dokumen legalitas lengkap untuk registrasi vendor (prakualifikasi)?',
  'Ringkasan publik Company Profile 2026 dapat langsung diunduh dalam format PDF melalui halaman Tentang Kami. Untuk salinan dokumen prakualifikasi lengkap (Akta, NIB & lampiran KBLI, NPWP/SPPKP, sertifikat ISO, SIUJPTL, dan e-CHSEMS), silakan hubungi tim admin tender kami.'
)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  category = EXCLUDED.category,
  question = EXCLUDED.question,
  answer = EXCLUDED.answer;
