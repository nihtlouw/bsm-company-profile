export const COMPANY = {
  name: "PT. Berjaya Sukses Makmur",
  short: "Berjaya Sukses Makmur",
  tagline: "General Contractor & Supplier",
  focus: "Electrical, Mechanical, Civil, Trading & EO",
  founded: 2014,
  email: "pt.berjayasuksesmakmur@gmail.com",
  // Nomor kontak pusat tercantum konsisten pada slide 5, 7, dan 45 Company Profile 2026.
  phoneDisplay: "0821-8396-5979",
  phoneNumber: "6282183965979",
  // Nomor WhatsApp dikonfirmasi langsung oleh pengguna; jangan samakan dengan nomor cabang.
  waDisplay: "0812-1265-9303",
  waNumber: "6281212659303",
} as const;

/**
 * Copy rule for this file: every claim below must be traceable to a company
 * document (Company Profile 2025, NIB, PKP, e-CHSEMS) or to a service the team
 * actually performs. Anything that cannot be backed is left out — not softened
 * with a disclaimer inside the UI.
 */

export const NAV = [
  { id: "work", label: "Pekerjaan" },
  { id: "services", label: "Layanan" },
  { id: "process", label: "Proses" },
  { id: "company", label: "Perusahaan" },
  { id: "contact", label: "Kontak" },
] as const;

/** Hero data plate — company scale, not document serial numbers. */
export const STATS = [
  { value: "2014", label: "Tahun berdiri", note: "tercatat pada dokumen perusahaan" },
  { value: "2", label: "Kantor", note: "Palembang · Karawang" },
  { value: "4", label: "Segmen", note: "kesehatan · industri · perumahan · gedung" },
  { value: "2027", label: "e-CHSEMS aktif", note: "PT Pertamina EP · s.d. Des 2027" },
] as const;

export const SERVICES = [
  {
    id: "instalasi",
    title: "Instalasi & Jaringan Elektrikal",
    subtitle:
      "Distribusi tegangan rendah sampai jaringan 20 kV SKTM/SUTM untuk fasilitas kesehatan, perumahan, dan kawasan industri.",
    detail:
      "Lingkup mencakup panel distribusi, tray dan kabel feeder, penerangan, grounding, hingga energize. Dokumentasi kerja diserahkan per tahap bersama berita acara.",
  },
  {
    id: "panel",
    title: "Panel, Cubicle & Transformator",
    subtitle:
      "Perakitan dan instalasi panel distribusi, cubicle tegangan menengah, serta pemasangan transformator.",
    detail:
      "Dikerjakan mengikuti gambar dan spesifikasi proyek: routing kabel, terminasi, interlock, sampai uji fungsi sebelum energize.",
  },
  {
    id: "grounding",
    title: "Grounding & Perbaikan Elektrikal",
    subtitle:
      "Grounding system, analisis gangguan, dan perbaikan jaringan elektrikal yang bermasalah.",
    detail:
      "Pengalaman perusahaan mencakup perbaikan dan analisis jaringan electrical over-voltage serta grounding system, dengan laporan hasil pemeriksaan.",
  },
  {
    id: "commissioning",
    title: "Pengujian, Energize & Maintenance",
    subtitle:
      "Commissioning, pengoperasian pertama, dan perawatan berkala instalasi listrik, diesel pump, serta panel hydrant.",
    detail:
      "Pengujian instalasi dan energize dijalankan dengan checklist, lalu ditutup dengan dokumentasi serah terima sesuai lingkup kontrak.",
  },
] as const;

export type ProjectCategory = "rumah-sakit" | "pabrik" | "gedung";

export const CATEGORIES: { id: "semua" | ProjectCategory; label: string }[] = [
  { id: "semua", label: "Semua pekerjaan" },
  { id: "rumah-sakit", label: "Fasilitas kesehatan" },
  { id: "pabrik", label: "Industri & jaringan" },
  { id: "gedung", label: "Perumahan & gedung" },
] as const;

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  "rumah-sakit": "Fasilitas kesehatan",
  pabrik: "Industri & jaringan",
  gedung: "Perumahan & gedung",
};

/**
 * `sourceRef` is the only place a page citation belongs. It renders as a small
 * footnote under the work grid, never as the body copy of a project.
 */
export const WORK_FOOTNOTE =
  "Ringkasan pekerjaan mengacu pada Company Profile BSM 2025 (hlm. 29–32). Nama pemilik fasilitas, nilai kontrak, dan kapasitas tidak dipublikasikan; detail teknis tersedia untuk keperluan tender atas permintaan.";

export const PROJECTS = [
  {
    id: "hospital-electrical",
    title: "Instalasi elektrikal rumah sakit",
    category: "rumah-sakit" as const,
    subtitle: "Distribusi dan instalasi area perawatan",
    sourceRef: "Company Profile 2025 · hlm. 29",
    scope: [
      "Instalasi electrical area perawatan",
      "Panel distribusi & tray kabel",
      "Dokumentasi pekerjaan per tahap",
    ],
    background:
      "Fasilitas kesehatan tidak boleh kehilangan pasokan. Jalur kritis, ruang perawatan, dan peralatan medis berbagi satu sistem distribusi yang harus tetap bisa dirawat tanpa menghentikan layanan.",
    solution:
      "Instalasi electrical pada area perawatan beserta penataan tray dan jalur kabel peralatan medis, dikoordinasikan dengan disiplin MEP lain agar aktivitas rumah sakit tetap berjalan.",
    result:
      "Terdokumentasi pada Company Profile 2025 halaman 29. Nama fasilitas dan nilai kontrak tidak dipublikasikan.",
    image: "/images/documented-work/hospital-patient-room.webp",
    fallbackImage: "/images/documented-work/hospital.svg",
  },
  {
    id: "mv-network",
    title: "Jaringan 20 kV SKTM–SUTM",
    category: "pabrik" as const,
    subtitle: "Cubicle tegangan menengah dan feeder",
    sourceRef: "Company Profile 2025 · hlm. 31–32",
    scope: ["Jaringan 20 kV SKTM/SUTM", "Cubicle & panel tegangan menengah", "Terminasi dan pengujian"],
    background:
      "Pelanggan tegangan menengah harus lulus pemeriksaan sebelum penyambungan: jarak aman, kualitas terminasi, dan urutan interlock tidak bisa ditawar.",
    solution:
      "Pekerjaan jaringan 20 kV SKTM/SUTM beserta cubicle dan perlengkapannya, termasuk penataan kabel feeder dan terminasi.",
    result:
      "Terdokumentasi pada Company Profile 2025 halaman 31–32. Lokasi dan kapasitas mengikuti dokumen masing-masing proyek.",
    image: "/images/documented-work/medium-voltage-switchgear.webp",
    fallbackImage: "/images/documented-work/mv-switchgear.svg",
  },
  {
    id: "residential-electrical",
    title: "Jaringan listrik perumahan",
    category: "gedung" as const,
    subtitle: "Distribusi lingkungan dan panel pembagi",
    sourceRef: "Company Profile 2025 · hlm. 30",
    scope: ["Jaringan electrical perumahan", "Panel distribusi lingkungan", "Dokumentasi fasilitas"],
    background:
      "Pengembangan perumahan butuh jaringan distribusi yang rapi sejak awal, supaya penambahan beban di tahap berikutnya tidak membongkar instalasi yang sudah jadi.",
    solution:
      "Instalasi jaringan electrical perumahan beserta panel distribusi dan perlengkapan kelistrikan, ditata mengikuti gambar rencana kawasan.",
    result: "Terdokumentasi pada Company Profile 2025 halaman 30.",
    image: "/images/documented-work/residential-network-street.webp",
    fallbackImage: "/images/documented-work/residential.svg",
  },
  {
    id: "transformer-panels",
    title: "Panel & transformator",
    category: "pabrik" as const,
    subtitle: "Perakitan panel dan pemasangan peralatan",
    sourceRef: "Company Profile 2025 · hlm. 31–32",
    scope: ["Panel distribusi", "Cubicle tegangan menengah", "Transformator dan perlengkapan"],
    background:
      "Panel adalah titik paling sering diperiksa saat audit instalasi. Kerapian routing, pelabelan, dan akses perawatan menentukan hasil pemeriksaan.",
    solution:
      "Perakitan dan pemasangan panel, cubicle, serta transformator dengan penataan kabel dan pelabelan yang mengikuti gambar proyek.",
    result:
      "Terdokumentasi pada Company Profile 2025 halaman 31–32. Merek dan kapasitas mengikuti spesifikasi tiap proyek.",
    image: "/images/documented-work/residential-distribution-cabinet.webp",
    fallbackImage: "/images/documented-work/transformer.svg",
  },
] as const;

export const CERTIFICATIONS = [
  {
    id: "nib",
    name: "NIB",
    meta: "0220104260475",
    description:
      "Nomor Induk Berusaha terbit 7 Februari 2020, dicetak ulang 25 Maret 2025. Memuat status izin usaha dan lampiran KBLI perusahaan.",
  },
  {
    id: "kbli",
    name: "KBLI 43211",
    meta: "Instalasi listrik",
    description:
      "Kegiatan Instalasi Listrik tercantum pada lampiran NIB dengan status Izin Terbit untuk alamat usaha Palembang.",
  },
  {
    id: "pkp",
    name: "Pengukuhan PKP",
    meta: "25 Agustus 2015",
    description:
      "Surat pengukuhan Pengusaha Kena Pajak, sehingga penagihan proyek dapat diterbitkan lengkap dengan faktur pajak.",
  },
  {
    id: "echsems",
    name: "e-CHSEMS",
    meta: "PT Pertamina EP · s.d. 2027",
    description:
      "No. Su9179/PEP/2026, lulus kategori risiko sedang dan tinggi, berlaku sampai 22 Desember 2027.",
  },
] as const;

export const GALLERY = [
  {
    id: "hospital",
    title: "Area perawatan",
    caption: "Instalasi electrical area perawatan. Company Profile 2025 · hlm. 29.",
    image: "/images/documented-work/hospital-patient-room.webp",
    fallbackImage: "/images/documented-work/hospital.svg",
  },
  {
    id: "switchgear",
    title: "Cubicle 20 kV",
    caption: "Panel dan cubicle tegangan menengah. Company Profile 2025 · hlm. 31.",
    image: "/images/documented-work/medium-voltage-switchgear.webp",
    fallbackImage: "/images/documented-work/mv-switchgear.svg",
  },
  {
    id: "residential",
    title: "Panel lingkungan",
    caption: "Panel distribusi perumahan. Company Profile 2025 · hlm. 30.",
    image: "/images/documented-work/residential-distribution-cabinet.webp",
    fallbackImage: "/images/documented-work/residential.svg",
  },
  {
    id: "trays",
    title: "Tray kabel",
    caption: "Tray kabel ruang elektrikal. Company Profile 2025 · hlm. 32.",
    image: "/images/documented-work/industrial-cable-trays.webp",
    fallbackImage: "/images/documented-work/mv-switchgear.svg",
  },
] as const;

/** Sumber: bagian “Our Customers”, Company Profile BSM 2025. */
export const CLIENTS = [
  { name: "Pertamina", sector: "Energi" },
  { name: "PUSRI", sector: "Pupuk & kimia" },
  { name: "Elnusa", sector: "Jasa energi" },
  { name: "Medcoenergi", sector: "Minyak & gas" },
] as const;

export const ABOUT_FACTS = [
  { label: "Berdiri", value: "2014" },
  { label: "Kantor", value: "Palembang & Karawang" },
  { label: "Bidang usaha", value: "Mechanical, Electrical, Civil, General Supplier, Trading & EO" },
  { label: "Dokumen", value: "NIB · KBLI 43211 · PKP · e-CHSEMS Pertamina EP" },
] as const;

export const OFFICES = [
  {
    city: "Palembang",
    role: "Kantor pusat",
    line: "Komp. Kedamaian Permai II-1 / Jl. Anggrek Blok II No. 1, RT 010 RW 002, Kel. Bukitsangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114",
    phone: COMPANY.phoneDisplay,
    email: "pt.berjayasuksesmakmur@gmail.com",
  },
  {
    city: "Karawang",
    role: "Kantor cabang",
    line: "Sentraland Residence II No. 09, Perumnas Bumi Telukjambe, Telukjambe Timur, Karawang, Jawa Barat 41360",
    // Slide 5 dan 45 profil 2026 memuat dua nomor cabang berbeda.
    // Jangan tampilkan nomor cabang sebelum pengguna mengonfirmasi nilainya.
    phone: null,
    email: "bsmkrw.inc@gmail.com",
  },
] as const;

// Testimonials stay empty until permissioned quotes are available from clients.
export const TESTIMONIALS = [] as const;

export const CAMPAIGN_CHECKS = [
  "Instalasi electrical, jaringan 20 kV SKTM/SUTM, panel dan transformator",
  "Survey lokasi Palembang, Karawang, dan sekitarnya",
  "Dokumen vendor siap: NIB, KBLI 43211, PKP, e-CHSEMS",
  "Lingkup, jadwal, dan kebutuhan material dikonfirmasi sebelum penawaran",
] as const;

export const PROJECT_TYPES = ["Rumah Sakit", "Pabrik", "Gedung Komersial", "Lainnya"] as const;

export const CONTACT_INTENTS = [
  { id: "tender", label: "Kelengkapan tender / vendor" },
  { id: "survey", label: "Survey lokasi / instalasi baru" },
  { id: "maintenance", label: "Maintenance / perbaikan" },
  { id: "lainnya", label: "Lainnya" },
] as const;

export const PROFILE_PDF = "/company-profile-public-safe-2025.pdf";
export const PROFILE_FILENAME = "BSM_Company_Profile_2025.pdf";
export const PROFILE_PAGES = [
  { src: "/images/profile/p1.jpg", title: "Sampul", note: "Identitas dan angka kunci" },
  { src: "/images/profile/p2.jpg", title: "Tentang perusahaan", note: "Fakta, visi, dan misi" },
  { src: "/images/profile/p3.jpg", title: "Layanan", note: "Empat lingkup elektrikal" },
  { src: "/images/profile/p4.jpg", title: "Cara kerja", note: "Alur kerja dan kendali progres" },
  { src: "/images/profile/p5.jpg", title: "Portofolio", note: "Dokumentasi pekerjaan" },
  { src: "/images/profile/p6.jpg", title: "Portofolio & galeri", note: "Fasilitas kesehatan, panel, tray" },
  { src: "/images/profile/p7.jpg", title: "Legalitas", note: "NIB, PKP, e-CHSEMS" },
  { src: "/images/profile/p8.jpg", title: "Kontak", note: "Palembang & Karawang" },
] as const;

export const FAQ = [
  {
    id: "lingkup",
    q: "Pekerjaan apa yang bisa BSM tangani?",
    a: "Instalasi electrical fasilitas kesehatan dan gedung, jaringan 20 kV SKTM/SUTM, panel dan cubicle tegangan menengah, transformator, grounding, sampai pengujian, energize, dan maintenance. Lingkup mechanical, civil, dan general supply ditangani melalui tim dan mitra yang sama.",
  },
  {
    id: "mulai",
    q: "Bagaimana alur mulai proyek?",
    a: "Kirim brief singkat (jenis pekerjaan, lokasi, target jadwal). Tim menghubungi kembali pada hari kerja berikutnya untuk konfirmasi lingkup, lalu menjadwalkan survey bila diperlukan. Penawaran disusun setelah lingkup dan gambar disepakati.",
  },
  {
    id: "vendor",
    q: "Dokumen apa yang tersedia untuk proses vendor atau tender?",
    a: "NIB 0220104260475, lampiran KBLI 43211 (Instalasi Listrik), surat pengukuhan PKP, dan sertifikat e-CHSEMS PT Pertamina EP yang berlaku sampai 22 Desember 2027. Salinan resmi dikirim lewat email kantor setelah permintaan.",
  },
  {
    id: "wilayah",
    q: "Di mana saja BSM mengerjakan proyek?",
    a: "Basis kerja di Palembang (Sumatera Selatan) dan Karawang (Jawa Barat). Untuk proyek di luar kedua kota, kelayakan mobilisasi dibahas saat konfirmasi lingkup bersama kebutuhan tenaga dan jadwal.",
  },
  {
    id: "profil",
    q: "Apakah company profile bisa diunduh?",
    a: "Bisa. Company profile 2025 tersedia dalam format PDF dan dapat diunduh langsung dari halaman ini. Untuk dokumen pendukung tender, minta melalui email kantor atau WhatsApp agar dikirim versi terbaru.",
  },
  {
    id: "garansi",
    q: "Bagaimana dengan pengujian dan serah terima?",
    a: "Setiap pekerjaan pengujian dan energize dijalankan dengan checklist, lalu ditutup dengan berita acara dan dokumentasi serah terima. Cakupan pengujian mengikuti spesifikasi dan kontrak masing-masing proyek.",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Brief & konfirmasi",
    body: "Jenis pekerjaan, lokasi, target jadwal, dan dokumen tender yang dibutuhkan.",
  },
  {
    step: "02",
    title: "Survey & penawaran",
    body: "Pemeriksaan lokasi, gambar kerja, dan kebutuhan material, lalu penawaran tertulis.",
  },
  {
    step: "03",
    title: "Pelaksanaan",
    body: "Pekerjaan berjalan sesuai lingkup kontrak dengan progres yang dilaporkan per tahap.",
  },
  {
    step: "04",
    title: "Uji & serah terima",
    body: "Pengujian, energize, dan dokumentasi serah terima mengikuti ketentuan proyek.",
  },
] as const;

export const SERVICE_PAGES: Record<
  string,
  {
    slug: string;
    title: string;
    eyebrow: string;
    lead: string;
    paragraphs: string[];
    steps: string[];
    description: string;
  }
> = {
  instalasi: {
    slug: "instalasi",
    title: "Instalasi & Jaringan Elektrikal",
    eyebrow: "Lingkup pekerjaan",
    lead: "Instalasi electrical fasilitas kesehatan, jaringan perumahan, dan jaringan 20 kV SKTM/SUTM.",
    paragraphs: [
      "Pekerjaan dimulai dari gambar dan spesifikasi: penentuan jalur, kebutuhan panel, ukuran feeder, dan titik perawatan. Setelah itu instalasi berjalan bertahap — tray dan konduit, tarik kabel, terminasi, lalu pengujian sebelum energize.",
      "Untuk fasilitas yang tetap beroperasi selama pekerjaan, urutan shutdown dan area kerja disusun bersama pengelola gedung agar layanan tidak terhenti.",
    ],
    steps: [
      "Konfirmasi jenis pekerjaan dan lokasi",
      "Periksa gambar, spesifikasi, dan kebutuhan fasilitas",
      "Sepakati lingkup, jadwal, dan material",
      "Uji, energize, dan dokumentasikan serah terima",
    ],
    description:
      "Instalasi electrical fasilitas kesehatan, jaringan perumahan, dan jaringan 20 kV SKTM/SUTM oleh PT Berjaya Sukses Makmur.",
  },
  panel: {
    slug: "panel",
    title: "Panel, Cubicle & Transformator",
    eyebrow: "Lingkup pekerjaan",
    lead: "Perakitan panel distribusi, instalasi cubicle tegangan menengah, dan pemasangan transformator.",
    paragraphs: [
      "Panel dinilai dari kerapian dan kemudahan perawatan: routing kabel, pelabelan, torsi terminasi, dan ruang akses. Semua mengikuti gambar proyek dan spesifikasi peralatan yang disetujui.",
      "Sebelum energize, fungsi proteksi dan interlock diuji. Hasil pengujian dicatat dan diserahkan sebagai bagian dari dokumentasi pekerjaan.",
    ],
    steps: [
      "Konfirmasi kebutuhan dan spesifikasi",
      "Pemeriksaan gambar teknis dan peralatan",
      "Perakitan dan instalasi sesuai kontrak",
      "Uji fungsi dan dokumentasi",
    ],
    description:
      "Perakitan dan instalasi panel, cubicle tegangan menengah, serta transformator oleh PT Berjaya Sukses Makmur.",
  },
  grounding: {
    slug: "grounding",
    title: "Grounding & Perbaikan Elektrikal",
    eyebrow: "Lingkup pekerjaan",
    lead: "Grounding system, analisis gangguan, dan perbaikan jaringan elektrikal yang bermasalah.",
    paragraphs: [
      "Gangguan over-voltage dan grounding yang buruk sering baru terlihat setelah peralatan rusak. Pemeriksaan dimulai dari pengukuran tahanan, penelusuran jalur, dan evaluasi kondisi terminasi.",
      "Rekomendasi perbaikan disusun berdasarkan temuan di lapangan, lalu dikerjakan sesuai lingkup yang disetujui.",
    ],
    steps: [
      "Kumpulkan informasi gangguan dan lokasi",
      "Pengukuran dan pemeriksaan teknis",
      "Konfirmasi rekomendasi dan lingkup kerja",
      "Perbaikan dan laporan hasil",
    ],
    description:
      "Grounding system, analisis gangguan, dan perbaikan jaringan elektrikal oleh PT Berjaya Sukses Makmur.",
  },
  commissioning: {
    slug: "commissioning",
    title: "Pengujian, Energize & Maintenance",
    eyebrow: "Lingkup pekerjaan",
    lead: "Commissioning, pengoperasian pertama, dan perawatan berkala instalasi listrik dan peralatan pendukung.",
    paragraphs: [
      "Commissioning memastikan instalasi bekerja sesuai rancangan sebelum diserahkan: urutan fasa, setting proteksi, fungsi kontrol, dan respons beban diuji satu per satu.",
      "Perawatan berkala mencakup instalasi listrik, diesel pump, dan panel hydrant, dengan checklist yang sama setiap kunjungan agar kondisi peralatan bisa dibandingkan antarperiode.",
    ],
    steps: [
      "Tentukan kebutuhan pengujian atau maintenance",
      "Konfirmasi prosedur dan jadwal",
      "Laksanakan pekerjaan sesuai kesepakatan",
      "Serahkan hasil dan dokumentasi",
    ],
    description:
      "Pengujian, energize, dan maintenance instalasi listrik oleh PT Berjaya Sukses Makmur.",
  },
};

export const SEO = {
  homeTitle: "Kontraktor Listrik Rumah Sakit & Industri | PT Berjaya Sukses Makmur",
  homeDescription:
    "Kontraktor elektrikal untuk rumah sakit, pabrik, dan gedung: instalasi listrik, panel dan cubicle 20 kV, grounding, sampai energize. Palembang & Karawang, sejak 2014.",
  profileTitle: "Company Profile & Dokumen Perusahaan | PT Berjaya Sukses Makmur",
  profileDescription:
    "Company profile 2025 PT Berjaya Sukses Makmur: dokumentasi pekerjaan elektrikal, NIB 0220104260475, KBLI 43211, PKP, dan e-CHSEMS Pertamina EP berlaku s.d. 2027.",
} as const;
