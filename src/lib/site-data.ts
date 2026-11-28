/*
 * Public copy is derived from the 45-slide presentation with a 2026 cover.
 * References below are slide numbers, not proof of an active licence, a client
 * relationship, photographic rights, or an agreed service-level commitment.
 * Unconfirmed email and branch phone numbers are deliberately not published.
 */
export const COMPANY = {
  name: "PT Berjaya Sukses Makmur",
  short: "Berjaya Sukses Makmur",
  tagline: "General Contractor & Supplier",
  focus: "elektrikal dan sipil",
  founded: 2014,
  // Slide 5, 7, 45: central office telephone. NOT the confirmed WhatsApp number.
  phoneDisplay: "0821-8396-5979",
  phoneNumber: "6282183965979",
  // Confirmed directly by the user. Do not turn this into a branch phone.
  waDisplay: "0812-1265-9303",
  waNumber: "6281212659303",
} as const;

export const NAV = [
  { id: "work", label: "Pekerjaan" },
  { id: "services", label: "Layanan" },
  { id: "process", label: "Proses" },
  { id: "company", label: "Perusahaan" },
  { id: "contact", label: "Kontak" },
] as const;

/** These are sourced reference points, NOT counts of unique construction projects. */
export const STATS = [
  { value: "2014", label: "Akta pendirian", note: "15 September · profil slide 7" },
  { value: "02", label: "Alamat kantor", note: "Palembang & Karawang" },
  { value: "2026", label: "Edisi sumber", note: "45 slide company profile" },
  { value: "NIB", label: "Tercantum", note: "nomor pada profil slide 7" },
] as const;

export const SERVICES = [
  {
    id: "instalasi",
    title: "Instalasi & Jaringan Elektrikal",
    subtitle:
      "Instalasi fasilitas kesehatan, jaringan perumahan, dan jaringan SKTM/SUTM dalam profil perusahaan.",
    detail:
      "Dokumentasi sumber juga memuat pekerjaan distribusi listrik dan jalur kabel. Kapasitas dan metode setiap kontrak perlu dikonfirmasi terpisah.",
  },
  {
    id: "panel",
    title: "Panel, Cubicle & Transformator",
    subtitle: "Pekerjaan panel LV/MV, cubicle, dan transformator tercatat dalam profil 2026.",
    detail:
      "Rincian perakitan, merek, kapasitas, dan hasil pengujian tidak disimpulkan dari foto semata.",
  },
  {
    id: "grounding",
    title: "Grounding & Perbaikan Elektrikal",
    subtitle:
      "Grounding dan perbaikan jaringan elektrikal termasuk di daftar pengalaman perusahaan.",
    detail:
      "Pendekatan pemeriksaan dan rekomendasi disepakati setelah lingkup, lokasi, serta informasi teknis ditinjau.",
  },
  {
    id: "commissioning",
    title: "Pengujian, Energize & Maintenance",
    subtitle:
      "Profil memuat dokumentasi pengujian, energize, dan pekerjaan perawatan peralatan pendukung.",
    detail:
      "Prosedur, hasil uji, dan dokumen serah terima mengikuti ruang lingkup masing-masing pekerjaan; tanyakan bukti untuk proyek spesifik.",
  },
] as const;

export type ProjectCategory = "rumah-sakit" | "pabrik" | "gedung";

export const CATEGORIES: { id: "semua" | ProjectCategory; label: string }[] = [
  { id: "semua", label: "Semua pekerjaan" },
  { id: "rumah-sakit", label: "Fasilitas kesehatan" },
  { id: "pabrik", label: "Industri & jaringan" },
  { id: "gedung", label: "Perumahan & gedung" },
];

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  "rumah-sakit": "Fasilitas kesehatan",
  pabrik: "Industri & jaringan",
  gedung: "Perumahan & gedung",
};

export const WORK_FOOTNOTE =
  "Jenis pekerjaan diringkas dari Company Profile bersampul 2026 (slide 20–32). Ini bukan studi kasus bernama. Foto lapangan, identitas klien, hasil pengujian, nilai kontrak, dan kecocokan foto dengan kontrak belum disetujui untuk tayang.";

/** Preserve the existing URLs while replacing speculative case studies with sourced categories. */
export const PROJECTS = [
  {
    id: "hospital-electrical",
    title: "Instalasi elektrikal fasilitas kesehatan",
    category: "rumah-sakit" as const,
    subtitle: "Lingkup instalasi listrik di lingkungan rumah sakit",
    sourceRef: "Profil 2026 · slide 20–21",
    scope: [
      "Instalasi listrik rumah sakit",
      "Dokumentasi ruang dan peralatan listrik",
      "Detail pekerjaan berdasarkan permintaan",
    ],
    background:
      "Company profile 2026 menampilkan dokumentasi pekerjaan elektrikal di fasilitas kesehatan. Identitas fasilitas tidak dicantumkan pada ringkasan publik ini.",
    solution:
      "Jenis pekerjaan dalam sumber mencakup instalasi elektrikal rumah sakit. Urutan pelaksanaan dan hubungan tiap foto dengan kontrak tertentu belum dapat dipastikan dari presentasi.",
    result:
      "Slide 20–21 menunjukkan jenis pekerjaan, bukan bukti hasil uji atau serah terima proyek bernama. Mintalah data teknis dan izin referensi secara terpisah.",
    image: "/images/documented-work/hospital.svg",
    fallbackImage: "/images/documented-work/hospital.svg",
  },
  {
    id: "mv-network",
    title: "Jaringan 20 kV SKTM–SUTM",
    category: "pabrik" as const,
    subtitle: "Jaringan tegangan menengah dan peralatan terkait",
    sourceRef: "Profil 2026 · slide 5, 23–25, 28–30",
    scope: [
      "Jaringan SKTM/SUTM disebut pada profil",
      "Dokumentasi panel tegangan menengah",
      "Spesifikasi per kontrak perlu diverifikasi",
    ],
    background:
      "Profil perusahaan menyebut jaringan 20 kV SKTM/SUTM dan memuat foto peralatan distribusi pada bagian dokumentasi pekerjaan.",
    solution:
      "Sumber menggambarkan jenis pekerjaan jaringan dan peralatan. Foto panel tidak digunakan untuk menyimpulkan tegangan, kapasitas, atau status penyambungan sebuah lokasi.",
    result:
      "Tidak ada klaim jumlah jaringan yang telah selesai atau hasil pengujian individual pada halaman ini. Rincian kontrak diminta langsung kepada perusahaan.",
    image: "/images/documented-work/mv-switchgear.svg",
    fallbackImage: "/images/documented-work/mv-switchgear.svg",
  },
  {
    id: "residential-electrical",
    title: "Jaringan listrik perumahan",
    category: "gedung" as const,
    subtitle: "Distribusi listrik lingkungan perumahan",
    sourceRef: "Profil 2026 · slide 22",
    scope: [
      "Jaringan distribusi perumahan",
      "Peralatan listrik lingkungan",
      "Lokasi dan hasil sesuai referensi proyek",
    ],
    background:
      "Bagian dokumentasi profil 2026 memuat foto lingkungan perumahan dan pekerjaan jaringan listrik.",
    solution:
      "Halaman ini merangkum kategori pekerjaan yang tertulis di presentasi, bukan spesifikasi teknis atau metode instalasi pada satu perumahan tertentu.",
    result:
      "Alamat proyek, tanggal pelaksanaan, dan hasil serah terima tidak ditampilkan karena belum dicocokkan dengan dokumen kontrak.",
    image: "/images/documented-work/residential.svg",
    fallbackImage: "/images/documented-work/residential.svg",
  },
  {
    id: "transformer-panels",
    title: "Panel & transformator",
    category: "pabrik" as const,
    subtitle: "Dokumentasi peralatan distribusi",
    sourceRef: "Profil 2026 · slide 23–25, 29",
    scope: [
      "Panel distribusi",
      "Cubicle dan peralatan tegangan menengah",
      "Transformator dalam dokumentasi sumber",
    ],
    background:
      "Profil perusahaan memperlihatkan panel, cubicle, serta pekerjaan pemasangan transformator dalam beberapa bagian dokumentasi.",
    solution:
      "Kategori disusun berdasarkan judul dan gambar di sumber. Kapasitas, merek, serta peran BSM pada setiap unit perlu dikonfirmasi dengan dokumen masing-masing pekerjaan.",
    result:
      "Ilustrasi pada halaman ini bukan foto panel yang dipasang di lokasi tertentu. Foto sumber menunggu peninjauan izin publikasi.",
    image: "/images/documented-work/transformer.svg",
    fallbackImage: "/images/documented-work/transformer.svg",
  },
] as const;

/** Document references, not a declaration that permits or certificates remain valid. */
export const CERTIFICATIONS = [
  {
    id: "nib",
    name: "Nomor Induk Berusaha",
    meta: "0220104260475",
    description:
      "Nomor NIB tercantum pada slide 7 profil 2026. Status izin dan daftar KBLI perlu diperiksa pada dokumen resmi terbaru.",
  },
  {
    id: "support",
    name: "Dokumen pendukung",
    meta: "Minta verifikasi",
    description:
      "Presentasi memuat pindai dokumen perusahaan dan sertifikat. Salinan, keaslian, serta masa berlakunya belum diverifikasi untuk publikasi situs.",
  },
] as const;

/** Illustrations already in the repository; not documentary photographs. */
export const GALLERY = [
  {
    id: "hospital",
    title: "Fasilitas kesehatan",
    caption: "Ilustrasi bidang kerja. Bukan foto proyek rumah sakit tertentu.",
    image: "/images/documented-work/hospital.svg",
    fallbackImage: "/images/documented-work/hospital.svg",
  },
  {
    id: "switchgear",
    title: "Jaringan tegangan menengah",
    caption: "Ilustrasi peralatan listrik. Bukan foto instalasi tertentu.",
    image: "/images/documented-work/mv-switchgear.svg",
    fallbackImage: "/images/documented-work/mv-switchgear.svg",
  },
  {
    id: "residential",
    title: "Jaringan perumahan",
    caption: "Ilustrasi kategori perumahan. Bukan foto lokasi proyek.",
    image: "/images/documented-work/residential.svg",
    fallbackImage: "/images/documented-work/residential.svg",
  },
  {
    id: "panel",
    title: "Panel & transformator",
    caption: "Ilustrasi jenis peralatan. Bukan foto unit yang dikontrak.",
    image: "/images/documented-work/transformer.svg",
    fallbackImage: "/images/documented-work/transformer.svg",
  },
] as const;

export const ABOUT_FACTS = [
  { label: "Akta pendirian", value: "15 September 2014 · profil slide 7" },
  { label: "Alamat tertera", value: "Palembang & Karawang · profil slide 5, 45" },
  { label: "Fokus yang dinyatakan", value: "Elektrikal dan sipil · profil slide 4–6" },
  { label: "Rujukan NIB", value: "0220104260475 · status perlu diverifikasi" },
] as const;

export const OFFICES = [
  {
    city: "Palembang",
    role: "Kantor pusat · menurut profil",
    line: "Komp. Kedamaian Permai II-1 / Jl. Anggrek Blok II No. 1, RT 010 RW 002, Kel. Bukitsangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114",
    phone: COMPANY.phoneDisplay,
  },
  {
    city: "Karawang",
    role: "Kantor cabang · menurut profil",
    line: "Sentraland Residence II No. 09, Perumnas Bumi Telukjambe, Telukjambe Timur, Karawang, Jawa Barat 41360",
    // Slides 5 and 45 disagree on the branch telephone. Never guess.
    phone: null,
  },
] as const;

export const TESTIMONIALS = [] as const;

export const CAMPAIGN_CHECKS = [
  "Ruang lingkup elektrikal dibahas berdasarkan kebutuhan proyek",
  "Alamat perusahaan tercantum di Palembang dan Karawang",
  "Jadwal peninjauan lokasi dibicarakan setelah brief diterima",
  "Rincian penawaran mengikuti lingkup dan data teknis yang disepakati",
] as const;

export const PROJECT_TYPES = ["Rumah Sakit", "Pabrik", "Gedung Komersial", "Lainnya"] as const;
export const CONTACT_INTENTS = [
  { id: "tender", label: "Kelengkapan tender / vendor" },
  { id: "survey", label: "Peninjauan lokasi / instalasi baru" },
  { id: "maintenance", label: "Maintenance / perbaikan" },
  { id: "lainnya", label: "Lainnya" },
] as const;

export const PROFILE_PDF = "/company-profile-public-2026.pdf";
export const PROFILE_FILENAME = "BSM_Profil_Publik_2026.pdf";
export const PROFILE_PAGES = [
  { src: "/images/profile/p1.jpg", title: "Sampul", note: "Ringkasan publik · edisi 2026" },
  {
    src: "/images/profile/p2.jpg",
    title: "Perusahaan",
    note: "Identitas dan fokus yang dinyatakan",
  },
  { src: "/images/profile/p3.jpg", title: "Lingkup", note: "Elektrikal, mekanikal, dan pengadaan" },
  {
    src: "/images/profile/p4.jpg",
    title: "Pekerjaan",
    note: "Kategori berdasarkan dokumentasi sumber",
  },
  { src: "/images/profile/p5.jpg", title: "Kontak", note: "Saluran dan batas verifikasi" },
] as const;

export const FAQ = [
  {
    id: "lingkup",
    q: "Pekerjaan apa yang tercantum dalam profil BSM?",
    a: "Profil bersampul 2026 memuat pekerjaan instalasi listrik fasilitas kesehatan, jaringan perumahan dan SKTM/SUTM, panel serta transformator. Ada pula dokumentasi mekanikal/perpipaan dan entri pengadaan. Lingkup terbaru untuk kebutuhan Anda perlu dikonfirmasi langsung.",
  },
  {
    id: "mulai",
    q: "Bagaimana mengajukan kebutuhan pekerjaan?",
    a: "Siapkan jenis pekerjaan, lokasi, target jadwal, dan dokumen teknis yang tersedia. Formulir situs menyiapkan pesan di browser; Anda tetap perlu menekan tautan WhatsApp dan mengirim pesannya. Jadwal peninjauan serta penawaran dibahas langsung dengan tim.",
  },
  {
    id: "vendor",
    q: "Dokumen apa yang dapat diminta untuk proses vendor?",
    a: "Nomor NIB 0220104260475 tertulis pada profil 2026. Presentasi juga menampilkan pindai perizinan dan sertifikat, tetapi status maupun masa berlakunya belum diverifikasi di situs. Mintalah salinan terbaru dan lakukan pemeriksaan pada sumber resmi sebelum menggunakannya untuk tender.",
  },
  {
    id: "wilayah",
    q: "Di mana alamat kantor BSM?",
    a: "Profil mencantumkan kantor pusat di Palembang dan kantor cabang di Karawang. Kemungkinan layanan di lokasi lain dan kebutuhan mobilisasi dibahas saat pengajuan brief.",
  },
  {
    id: "profil",
    q: "Apakah ringkasan company profile bisa diunduh?",
    a: "Ya. Ringkasan publik edisi 2026 tersedia sebagai PDF di halaman profil. Dokumen ini disusun ulang dari presentasi yang bersampul 2026; bukan salinan dokumen hukum atau izin publikasi foto.",
  },
  {
    id: "garansi",
    q: "Bagaimana dengan hasil uji dan serah terima?",
    a: "Cakupan pengujian, dokumen serah terima, dan garansi bergantung pada perjanjian tiap proyek. Tanyakan rincian tertulis saat meminta penawaran; situs tidak menyatakan hasil uji untuk proyek tertentu.",
  },
] as const;

/** A suggested inquiry flow, not a claim about every historic project. */
export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Kirim brief",
    body: "Jelaskan kebutuhan, lokasi, target jadwal, dan dokumen awal melalui WhatsApp.",
  },
  {
    step: "02",
    title: "Bahas lingkup",
    body: "Konfirmasi data teknis dan perlunya peninjauan lokasi bersama tim.",
  },
  {
    step: "03",
    title: "Sepakati penawaran",
    body: "Lingkup, biaya, dan jadwal ditetapkan dalam dokumen penawaran.",
  },
  {
    step: "04",
    title: "Tetapkan serah terima",
    body: "Dokumen dan pengujian yang diperlukan mengikuti kesepakatan proyek.",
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
    eyebrow: "Lingkup dalam profil · slide 5, 20–30",
    lead: "Instalasi listrik fasilitas kesehatan, jaringan perumahan, dan SKTM/SUTM disebut dalam profil 2026.",
    paragraphs: [
      "Presentasi perusahaan memperlihatkan pekerjaan elektrikal di fasilitas kesehatan, lingkungan perumahan, dan jaringan tegangan menengah. Sebagian foto adalah dokumentasi umum, bukan penanda sebuah kontrak yang telah diverifikasi.",
      "Untuk kebutuhan baru, kirim lokasi dan gambar atau uraian beban yang tersedia. Kapasitas, metode pekerjaan, jadwal, serta tahap pengujian disepakati pada penawaran, bukan disimpulkan dari foto.",
    ],
    steps: [
      "Sampaikan lokasi dan kebutuhan",
      "Diskusikan gambar serta spesifikasi",
      "Sepakati lingkup dan jadwal",
      "Tentukan kebutuhan pengujian dan dokumentasi",
    ],
    description:
      "Ruang lingkup instalasi listrik dan jaringan elektrikal yang tercantum dalam profil BSM bersampul 2026.",
  },
  panel: {
    slug: "panel",
    title: "Panel, Cubicle & Transformator",
    eyebrow: "Lingkup dalam profil · slide 23–25, 29",
    lead: "Dokumentasi profil memuat panel distribusi, cubicle, dan pekerjaan transformator.",
    paragraphs: [
      "Materi sumber menampilkan sejumlah panel serta peralatan distribusi. Foto tersebut belum dicocokkan dengan rincian kontrak individual, termasuk merek dan kapasitasnya.",
      "Sampaikan jenis panel atau transformator, spesifikasi, dan lokasi agar lingkup pekerjaan bisa ditinjau dan dirumuskan secara tertulis.",
    ],
    steps: [
      "Uraikan kebutuhan peralatan",
      "Kirim gambar atau spesifikasi",
      "Konfirmasi pekerjaan yang diminta",
      "Sepakati pemeriksaan dan serah terima",
    ],
    description:
      "Panel LV/MV, cubicle, dan transformator dalam dokumentasi Company Profile BSM 2026.",
  },
  grounding: {
    slug: "grounding",
    title: "Grounding & Perbaikan Elektrikal",
    eyebrow: "Lingkup dalam profil · slide 17–18",
    lead: "Daftar pengalaman perusahaan memuat grounding, analisis gangguan, dan perbaikan elektrikal.",
    paragraphs: [
      "Tabel pengalaman dalam profil mencakup pekerjaan perbaikan jaringan dan grounding system. Entri tabel adalah campuran jasa serta pengadaan, bukan jumlah proyek konstruksi unik.",
      "Kondisi instalasi dan kebutuhan pengukuran harus ditinjau untuk menentukan apakah pekerjaan ini sesuai dengan kebutuhan fasilitas Anda.",
    ],
    steps: [
      "Jelaskan gejala dan lokasi",
      "Bagikan data pemeriksaan yang ada",
      "Diskusikan ruang lingkup peninjauan",
      "Sepakati rekomendasi dan tindak lanjut",
    ],
    description: "Grounding dan perbaikan jaringan yang tercantum pada daftar pengalaman BSM 2026.",
  },
  commissioning: {
    slug: "commissioning",
    title: "Pengujian, Energize & Maintenance",
    eyebrow: "Lingkup dalam profil · slide 38–44",
    lead: "Profil 2026 menampilkan dokumentasi aktivitas FAT, pengujian, dan pekerjaan peralatan pendukung.",
    paragraphs: [
      "Caption dalam materi sumber menyebut FAT pada peralatan tertentu dan kegiatan pengujian. Ketersediaan prosedur maupun hasil pengujian tiap kontrak belum diverifikasi secara independen.",
      "Untuk commissioning atau maintenance, tentukan sistem, kondisi peralatan, persyaratan keselamatan, dan keluaran dokumen yang diharapkan sebelum menyepakati pekerjaan.",
    ],
    steps: [
      "Jelaskan peralatan dan tujuannya",
      "Kirim spesifikasi yang tersedia",
      "Sepakati cakupan pengujian",
      "Tentukan keluaran dokumentasi",
    ],
    description: "Kegiatan pengujian dan perawatan yang didokumentasikan dalam profil BSM 2026.",
  },
};

export const SEO = {
  homeTitle: "PT Berjaya Sukses Makmur | Elektrikal & Kontraktor",
  homeDescription:
    "PT Berjaya Sukses Makmur: profil perusahaan dan lingkup pekerjaan elektrikal yang tercantum dalam materi 2026. Palembang & Karawang; hubungi melalui WhatsApp yang dikonfirmasi.",
  profileTitle: "Profil Publik 2026 & Dokumen | PT Berjaya Sukses Makmur",
  profileDescription:
    "Ringkasan publik dari Company Profile BSM bersampul 2026: identitas, lingkup pekerjaan, nomor NIB yang tercantum, dan kontak WhatsApp. Dokumen asli diverifikasi terpisah.",
} as const;
