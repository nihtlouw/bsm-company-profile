/*
 * PT Berjaya Sukses Makmur — Structured Company Profile Data & Fallback Store
 * Sourced from the 45-slide Company Profile (2026 cover, experience records up to Feb 2026).
 * Synchronized with PostgreSQL schema & seed in `migrations/0001_company_profile.sql`.
 */

export interface CoreValueItem {
  code: string;
  name: string;
  desc: string;
}

export interface AdvantageItem {
  title: string;
  desc: string;
}

export interface CertificateItem {
  code: string;
  name: string;
  meta: string;
  detail: string;
}

export interface FabricationItem {
  name: string;
  category: string;
  slide: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  sortOrder: number;
  pillarCode: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  lead: string;
  description: string;
  image: string;
  fallbackImage: string;
  highlights: string[];
  paragraphs: string[];
  steps: string[];
  fabricationItems: FabricationItem[];
}

export type ProjectCategory =
  | "migas-energi"
  | "industri-jaringan"
  | "rumah-sakit"
  | "perumahan-gedung";

export interface PortfolioCluster {
  id: string;
  sortOrder: number;
  title: string;
  category: ProjectCategory;
  workType: string;
  clientOrLocation: string;
  dateLabel: string;
  year: number;
  sourceRef: string;
  subtitle: string;
  background: string;
  scope: string[];
  solution: string;
  result: string;
  image: string;
  fallbackImage: string;
  isFeatured: boolean;
}

export interface ExperienceRecord {
  id: string;
  no: number;
  dateLabel: string;
  year: number;
  title: string;
  clientOrLocation: string;
  workType: string;
  category: string;
  sourceRef: string;
  isFeatured: boolean;
}

export interface GalleryItem {
  id: string;
  sortOrder: number;
  category:
    | "elektrikal-mv"
    | "rumah-sakit-perumahan"
    | "mekanikal-hydrant"
    | "fat-commissioning"
    | "fabrikasi-produk";
  title: string;
  caption: string;
  sourceSlide: number;
  image: string;
  fallbackImage: string;
  width: number;
  height: number;
  isFeatured: boolean;
}

export interface TeamCapability {
  id: string;
  sortOrder: number;
  name: string;
  role: string;
  qualification: string;
  category: string;
  note: string;
}

export interface OfficeContact {
  id: string;
  officeType: "head_office" | "branch_office";
  city: string;
  role: string;
  line: string;
  phone: string | null;
  phoneNumber: string | null;
  whatsappDisplay: string;
  whatsappNumber: string;
  email: string;
  mapsUrl: string;
  notes: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string | null;
  company: string | null;
  quote: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  category: string;
}

export interface SiteBundle {
  source: "database" | "fallback";
  identity: {
    name: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    foundedYear: number;
    foundedDate: string;
    focus: string;
    summary: string;
    operationalApproach: string;
    strategicPartner: string;
  };
  visionMission: {
    vision: string;
    visionShort: string;
    missions: string[];
    workPrinciple: string;
  };
  coreValues: CoreValueItem[];
  advantages: AdvantageItem[];
  legal: {
    deedEstablishment: string;
    deedAmendment: string;
    nib: string;
    taxStatus: string;
    kbliCodes: string[];
    certificates: CertificateItem[];
  };
  clientsPartners: {
    verifiedFromExperienceTable: string[];
    listedInProfileBook: string[];
  };
  services: ServiceItem[];
  clusters: PortfolioCluster[];
  experiences: ExperienceRecord[];
  gallery: GalleryItem[];
  team: TeamCapability[];
  offices: OfficeContact[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}

export const COMPANY = {
  name: "PT Berjaya Sukses Makmur",
  short: "Berjaya Sukses Makmur",
  shortCode: "BSM",
  tagline: "General Contractor & Supplier",
  subTagline: "Mekanikal • Elektrikal • Kontraktor • General Supplier • Sipil & Trading",
  focus: "Elektrikal, Mekanikal, Sipil & General Supplier",
  founded: 2014,
  foundedDate: "15 September 2014",
  // Slide 5, 7, 45: central office telephone. Distinct from user-confirmed WhatsApp.
  phoneDisplay: "0821-8396-5979",
  phoneNumber: "6282183965979",
  // User-confirmed WhatsApp line.
  waDisplay: "0812-1265-9303",
  waNumber: "6281212659303",
  emailHq: "ptbsm.inc@gmail.com",
  emailBranch: "ptbsmjakarta.inc@gmail.com",
  nib: "0220104260475",
  ahuNo: "AHU-10.04738.PENDIRIAN-PT.2014",
  sppkpNo: "S-2743PKP/WPJ.03/KP.0203/2015",
  echsemsNo: "9179/PEP/2026",
} as const;

export const NAV = [
  { id: "home", label: "Beranda", to: "/" as const },
  { id: "company", label: "Tentang Kami", to: "/profil-perusahaan" as const },
  { id: "services", label: "Layanan & Produk", to: "/layanan" as const },
  { id: "work", label: "Portofolio", to: "/portofolio" as const },
  { id: "gallery", label: "Galeri", to: "/galeri" as const },
  { id: "contact", label: "Kontak", to: "/kontak" as const },
] as const;

export const SECTOR_SOLUTIONS = [
  {
    id: "industri",
    label: "Pabrik & Kawasan Industri",
    badge: "Manufaktur • Cikarang • Karawang • Sumatera",
    headline: "Upgrade Daya Listrik Pabrik, Panel Distribusi & Utilitas Mekanikal Tanpa Mengganggu Target Produksi",
    painPoint:
      "Ekspansi lini produksi membutuhkan penambahan kapasitas daya MVA, penarikan kabel primer 20 kV, panel SDP/kubikel baru, hingga pengurusan SLO yang cepat dan sesuai regulasi.",
    deliverables: [
      "Upgrade daya listrik hingga 10.390 kVA lengkap perizinan & terbit SLO",
      "Instalasi kabel primer 20 kV single-core, trafo distribusi & treatment oil trafo",
      "Perakitan panel SDP, COS, Capacitor Bank, jalur cable tray & sistem grounding",
      "Instalasi pompa hydrant pemadam, panel MCFA fire alarm & jaringan pipa kompresor",
    ],
    proofLabel: "Bukti Proyek Terkini (Februari 2026)",
    proofText:
      "PT Yili Indonesia Dairy — Upgrade daya 7.500 kVA ke 10.390 kVA, instalasi kabel primer 20 kV trafo 3.150 kVA & penerbitan SLO; serta proyek di GIIC, KITIC Deltamas & PT Motive Mulia.",
    image: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg",
    serviceSlug: "instalasi",
    rfqScope: "Instalasi / Upgrade Daya & Jaringan MV (6–20 kV)",
  },
  {
    id: "migas",
    label: "Lapangan Hulu Migas & Energi",
    badge: "e-CHSEMS Risiko Tinggi • Pertamina EP & PHR",
    headline: "Eksekusi Elektrikal Gardu MV, Perpipaan Injeksi & Fasilitas Produksi Berstandar K3 Hulu Migas",
    painPoint:
      "Pekerjaan di wilayah kerja migas aktif menuntut kontraktor bersertifikat CSMS risiko tinggi, disiplin APD ketat, serta pengalaman menangani fasilitas kritikal di lapangan.",
    deliverables: [
      "Upgrading gardu distribusi 13,8 kV, pemasangan RMU & proteksi Auto Recloser",
      "Konstruksi pipa air injeksi bertekanan, penyisipan trunkline & booster station",
      "Rekondisi transmisi mekanis RIG, fabrikasi fire tube & perbaikan Heater Treater",
      "Suplai suku cadang kontrol instrumen, BigJoe Fisher, valve & material WOWS",
    ],
    proofLabel: "Rekam Jejak Terverifikasi (2017–2024)",
    proofText:
      "25+ kontrak di PT Pertamina EP (Pendopo, Prabumulih, Jambi / PHR Zona 1, Ramba, Limau) didukung kualifikasi e-CHSEMS No. 9179/PEP/2026.",
    image: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg",
    serviceSlug: "mekanikal-perpipaan",
    rfqScope: "Mekanikal, Perpipaan Migas & Sistem Hydrant",
  },
  {
    id: "gedung-rs",
    label: "Rumah Sakit & Kawasan Hunian",
    badge: "Fasilitas Medis • Gedung • Infrastruktur Kawasan",
    headline: "Distribusi Kelistrikan Andal, Rapi & Aman untuk Fasilitas Layanan Kesehatan serta Kawasan",
    painPoint:
      "Rumah sakit dan gedung pelayanan publik membutuhkan distribusi daya tanpa kedip, penataan jalur konduit plafon yang bersih, serta keamanan instalasi ruang rawat inap.",
    deliverables: [
      "Instalasi panel distribusi utama/sub-panel, kabel feeder & konduit fasilitas medis",
      "Kelistrikan ruang rawat inap, koridor pelayanan, lobi & pencahayaan arsitektural",
      "Pemasangan outdoor feeder pillar & jaringan distribusi kawasan perumahan",
      "Instalasi tiang Penerangan Jalan Umum (PJU) & sistem proteksi petir/grounding",
    ],
    proofLabel: "Bukti Dokumentasi Lapangan",
    proofText:
      "Penyelesaian instalasi kelistrikan fasilitas rumah sakit (ruang rawat, koridor & lobi utama), gedung instansi Kemenkumham Jakarta, serta distribusi listrik perumahan.",
    image: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.jpg",
    serviceSlug: "panel",
    rfqScope: "Panel Switchgear, RMU & Transformator",
  },
  {
    id: "fabrikasi",
    label: "Fabrikasi Logam & Karoseri",
    badge: "Workshop BSM • Custom Build & Rekondisi",
    headline: "Produksi Tangki Industri, Komponen Mesin Pabrik, Karoseri Armada & Cetakan Sipil Presisi",
    painPoint:
      "Kebutuhan fabrikasi tangki, penggantian komponen conveyor/blower pabrik yang aus, maupun rekondisi karoseri truk dan bucket alat berat dengan spesifikasi custom.",
    deliverables: [
      "Fabrikasi tangki solar/air/CPO kapasitas 7.000 L – 10.000 L & tangki gandeng",
      "Pembuatan & rekondisi karoseri tangki mobil, bak truk operasional & bak dump",
      "Perakitan body screw conveyor, thrusher drum, ID fan blower & shell cyclone",
      "Rekondisi bucket excavator SK 200, lori 2,75 ton & cetakan baja U-Ditch",
    ],
    proofLabel: "16 Lini Produk Bengkel Siap Pesan",
    proofText:
      "Dikerjakan oleh tim pengelasan dan fabrikasi berpengalaman dengan kontrol dimensi presisi serta opsi inspeksi bersama (FAT) sebelum pengiriman.",
    image: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg",
    serviceSlug: "fabrikasi-karoseri",
    rfqScope: "Fabrikasi Logam, Tangki & Karoseri",
  },
] as const;

export const COMPANY_CHAPTERS = [
  {
    code: "01",
    title: "Daftar Isi",
    desc: "Struktur 10 bab resmi buku Company Profile PT Berjaya Sukses Makmur",
    href: "/profil-perusahaan#daftar-isi",
  },
  {
    code: "02",
    title: "Kata Pengantar",
    desc: "Komitmen manajemen konstruksi efektif-efisien, K3, lingkungan kerja & sinergi mitra",
    href: "/profil-perusahaan#pengantar",
  },
  {
    code: "03",
    title: "Profil Perusahaan",
    desc: "Identitas korporasi, fokus elektrikal & sipil, kemitraan PT Triguna Mandala & 2 kantor",
    href: "/profil-perusahaan#profil",
  },
  {
    code: "04",
    title: "Visi dan Misi",
    desc: "Visi perusahaan nasional beretika bisnis & 4 fokus misi untuk dunia migas dan industri",
    href: "/profil-perusahaan#visi-misi",
  },
  {
    code: "05",
    title: "Nilai Perusahaan",
    desc: "Teknologi Industri 4.5, nilai inti AKHLAK, Profesionalitas & Disiplin tepat waktu",
    href: "/profil-perusahaan#nilai-perusahaan",
  },
  {
    code: "06",
    title: "Data Perusahaan",
    desc: "Akta 2014 & 2020, SK AHU, NIB, SPPKP, 21 Kode KBLI, jangkauan & relasi pemberi kerja",
    href: "/profil-perusahaan#data-perusahaan",
  },
  {
    code: "07",
    title: "Dokumen Perusahaan",
    desc: "Sertifikat e-CHSEMS Pertamina EP, ISO 9001/14001/45001, SIUJPTL/IUJPTL & SKTTK APEI",
    href: "/profil-perusahaan#dokumen-perusahaan",
  },
  {
    code: "08",
    title: "Daftar Pengalaman",
    desc: "34 catatan kontrak konstruksi & pengadaan terverifikasi periode 2017–Februari 2026",
    href: "/portofolio#daftar-pengalaman",
  },
  {
    code: "09",
    title: "Our Product",
    desc: "Katalog 16 produk fabrikasi tangki, karoseri armada, mesin pabrik, alat berat & sipil",
    href: "/layanan#our-product",
  },
  {
    code: "10",
    title: "Dokumentasi Pekerjaan",
    desc: "9 klaster studi proyek lapangan (gardu MV, RS, pipa, RIG, hydrant) & 25 foto FAT/proyek",
    href: "/galeri",
  },
] as const;

export const FOREWORD_PARAGRAPHS = [
  "PT Berjaya Sukses Makmur merupakan perusahaan yang terus bertumbuh dan berperan aktif dalam pembangunan di tanah air melalui pengalaman serta proses pembelajaran berkelanjutan dari tahun ke tahun sesuai rencana strategis perusahaan.",
  "Melayani kebutuhan barang dan jasa konstruksi terbaik dicapai melalui komitmen penuh manajemen PT Berjaya Sukses Makmur, penerapan manajemen serta teknologi konstruksi yang efektif dan efisien, serta dukungan seluruh mitra kerja perusahaan.",
  "Komitmen BSM dalam menuntaskan setiap karya konstruksi yang dipercayakan bertumpu pada ketelitian perencanaan, pelaksanaan, dan pengendalian proyek, dengan mengutamakan standar Keselamatan dan Kesehatan Kerja (K3) serta kelestarian Lingkungan Kerja.",
  "Keberhasilan penyelesaian setiap pekerjaan juga dibangun melalui kerja sama harmonis dengan seluruh ekosistem mitra perusahaan — mulai dari penyuplai material, sub-kontraktor spesialis, dukungan perbankan, hingga Sumber Daya Manusia (SDM) berkompetensi tinggi.",
] as const;

export const PARTNERSHIP_SUPPORT_NOTE =
  "Selain eksekusi konstruksi mandiri, PT Berjaya Sukses Makmur ditunjuk sebagai local partner PT Triguna Mandala (Jakarta) untuk wilayah Sumatera Selatan hingga Jambi guna memasarkan produk merek global serta memperluas akses dukungan teknis workshop, peralatan berputar, dan sistem pembangkit industri.";

export const OUR_PRODUCT_SHOWCASE = [
  {
    name: "Tangki Gandeng & Tangki Industri (7.000 – 10.000 L)",
    category: "Tangki & Bejana",
    desc: "Fabrikasi tangki kapasitas 7.000 L, 10.000 L, tangki mobil CPO, serta unit tangki gandeng bergerak lengkap sasis dan pompa.",
    image: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg",
  },
  {
    name: "Karoseri Tangki Truk, Bak Mobil & Bak Dump",
    category: "Karoseri Armada",
    desc: "Pengerjaan karoseri baru maupun rekondisi tangki armada operasional, perbaikan bak truk, dan penguatan struktur bak dump.",
    image: "/images/enhanced/produk-karoseri-tangki-truk-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-karoseri-tangki-truk-enhanced.jpg",
  },
  {
    name: "Body Screw Conveyor & Thrusher Drum",
    category: "Mesin Proses Pabrik",
    desc: "Perakitan komponen mekanis pabrik kelapa sawit dan manufaktur meliputi body conveyor presisi serta silinder thrusher drum.",
    image: "/images/enhanced/produk-body-screw-conveyor-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-body-screw-conveyor-enhanced.jpg",
  },
  {
    name: "ID Fan Blower & Komponen Shell Cyclone",
    category: "Ventilasi & Pemisah Industri",
    desc: "Fabrikasi rumah keong & impeller kipas sentrifugal industri (ID Fan Blower) serta kerucut/silinder baja Shell Cyclone.",
    image: "/images/enhanced/produk-id-fan-blower-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-id-fan-blower-enhanced.jpg",
  },
  {
    name: "Rekondisi Bucket SK 200, Bucket Chipping & Lori 2,75 Ton",
    category: "Alat Berat & Peralatan Khusus",
    desc: "Penguatan struktur aus bucket excavator SK 200 Kobelco, bucket chipping, lori rel 2,75 ton, dan trailer gandeng UCB.",
    image: "/images/enhanced/produk-bucket-alat-berat-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-bucket-alat-berat-enhanced.jpg",
  },
  {
    name: "Cetakan Baja U-Ditch / Mal Saluran Beton",
    category: "Konstruksi Sipil",
    desc: "Pembuatan mal/cetakan baja U-Ditch dan gorong-gorong presisi tinggi untuk produksi beton pracetak infrastruktur sipil.",
    image: "/images/enhanced/produk-cetakan-uditch-sipil-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-cetakan-uditch-sipil-enhanced.jpg",
  },
] as const;

export const STATS = [
  {
    value: "2014",
    label: "Tahun Berdiri",
    note: "Akta Pendirian 15 Sep 2014",
  },
  {
    value: "34+",
    label: "Rekam Pekerjaan",
    note: "Jasa & Pengadaan 2017–2026",
  },
  {
    value: "05",
    label: "Pilar Kapabilitas",
    note: "Elektrikal • Mekanikal • Sipil • Supply • FAT",
  },
  {
    value: "02",
    label: "Kantor Operasional",
    note: "Palembang (Pusat) & Karawang",
  },
] as const;

export const VISION_MISSION = {
  vision:
    "Menjadi salah satu Perusahaan Nasional yang berkembang serta bermanfaat dan mengedepankan etika bisnis yang bisa dipertanggungjawabkan untuk memenuhi kebutuhan Dunia Migas dan Industri.",
  visionShort:
    "Menjadi Perusahaan yang berkembang dan bermanfaat untuk memenuhi kebutuhan Migas dan dunia Industri.",
  missions: [
    "Membangun bisnis yang sehat serta meningkatkan aset dan omset perusahaan secara berkelanjutan.",
    "Meluaskan jaringan kemitraan serta memberikan pelayanan terbaik di bidang Migas dan Industri.",
    "Menjalankan aktivitas bekerja sebagai bagian dari ibadah dengan integritas dan tanggung jawab.",
    "Memberikan dan meningkatkan kesejahteraan seluruh tim perusahaan.",
  ],
  workPrinciple: "Penggunaan Alat Teknologi Industri 4.5, Cepat, Tanggap dan Tanggung Jawab.",
};

export const CORE_VALUES: CoreValueItem[] = [
  {
    code: "A",
    name: "Amanah",
    desc: "Memegang teguh kepercayaan yang diberikan oleh mitra dan pemberi kerja.",
  },
  {
    code: "K",
    name: "Kompeten",
    desc: "Terus belajar dan mengembangkan kapabilitas teknis tim di lapangan.",
  },
  {
    code: "H",
    name: "Harmonis",
    desc: "Saling peduli, menjaga keselamatan bersama, dan menghargai perbedaan.",
  },
  {
    code: "L",
    name: "Loyal",
    desc: "Berdedikasi tinggi dan mengutamakan kepentingan mutu pekerjaan.",
  },
  {
    code: "A",
    name: "Adaptif",
    desc: "Terus berinovasi dan sigap menghadapi tantangan teknis di lapangan.",
  },
  {
    code: "K",
    name: "Kolaboratif",
    desc: "Membangun kerja sama sinergis dengan klien, prinsipal, dan pemasok.",
  },
  {
    code: "P",
    name: "Profesionalitas",
    desc: "Menempatkan standar kualitas, K3, dan etika bisnis di setiap kontrak.",
  },
  {
    code: "D",
    name: "Disiplin",
    desc: "Melaksanakan tahapan pekerjaan secara terukur dan tepat waktu.",
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    title: "Rekam Jejak Migas & Industri Sejak 2014",
    desc: "Berpengalaman menangani 34+ paket pekerjaan instalasi elektrikal, gardu MV, perpipaan lapangan migas, hingga upgrade daya pabrik manufaktur.",
  },
  {
    title: "Tersertifikasi e-CHSEMS Pertamina EP & Trio ISO",
    desc: "Lulus penilaian K3 kontraktor e-CHSEMS PT Pertamina EP Kategori Risiko Sedang & Tinggi (berlaku s.d. Desember 2027) serta menerapkan ISO 9001, 14001, dan 45001.",
  },
  {
    title: "Solusi Terintegrasi: Supply, Instalasi, FAT & SLO",
    desc: "Menangani pengadaan material spesifik, instalasi lapangan, Factory Acceptance Test (FAT), commissioning, hingga pengurusan Sertifikasi Laik Operasi (SLO).",
  },
  {
    title: "Jangkauan Operasional Sumatera & Jawa",
    desc: "Didukung Kantor Pusat di Palembang (Sumatera Selatan) dan Kantor Cabang di Karawang (Jawa Barat) untuk respons cepat di area hulu migas maupun kawasan industri.",
  },
];

export const FABRICATION_ITEMS: FabricationItem[] = [
  { name: "Tangki Kapasitas 10.000 Liter", category: "Tangki & Bejana", slide: 33 },
  { name: "Tangki Kapasitas 7.000 Liter", category: "Tangki & Bejana", slide: 35 },
  { name: "Tangki Gandeng Industri", category: "Tangki & Bejana", slide: 36 },
  { name: "Tangki Mobil untuk CPO", category: "Karoseri Armada", slide: 36 },
  { name: "Karoseri Perbaikan Tangki Mobil", category: "Karoseri Armada", slide: 34 },
  { name: "Karoseri Perbaikan Bak Mobil", category: "Karoseri Armada", slide: 35 },
  { name: "Struktur Bak Dump Mobil", category: "Karoseri Armada", slide: 37 },
  { name: "Trailer Gandeng UCB (Unit Cubicle Bergerak)", category: "Peralatan Khusus", slide: 33 },
  { name: "Lori Kapasitas 2,75 Ton", category: "Peralatan Khusus", slide: 33 },
  { name: "Bucket SK 200 Kobelco", category: "Alat Berat", slide: 33 },
  { name: "Bucket Chipping", category: "Alat Berat", slide: 36 },
  { name: "Body & Screw Conveyor", category: "Mesin Proses", slide: 35 },
  { name: "Thrusher Drum", category: "Mesin Proses", slide: 36 },
  { name: "ID Fan Blower", category: "Mesin Proses", slide: 36 },
  { name: "Shell Cyclone", category: "Mesin Proses", slide: 37 },
  { name: "Cetakan U-Ditch / Mal Gorong-gorong", category: "Konstruksi Sipil", slide: 37 },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "instalasi",
    slug: "instalasi",
    sortOrder: 1,
    pillarCode: "01",
    title: "Kontraktor Elektrikal & Jaringan 6–20 kV",
    subtitle:
      "Instalasi kelistrikan fasilitas kesehatan, kawasan industri, perumahan, jaringan SKTM–SUTM 6/13,8/20 kV, hingga pengurusan SLO.",
    eyebrow: "Pilar Layanan 01 • Jaringan Distribusi & SLO",
    lead: "Layanan konstruksi dan instalasi elektrikal terpadu mulai dari distribusi tegangan rendah (LV) hingga jaringan tegangan menengah (MV) 6 kV, 13,8 kV, dan 20 kV.",
    description:
      "Instalasi kelistrikan rumah sakit, kawasan industri, jaringan distribusi perumahan, serta konstruksi jaringan 6 kV, 13,8 kV, dan 20 kV SKTM–SUTM lengkap dengan perizinan SLO.",
    image: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg",
    highlights: [
      "Instalasi elektrikal rumah sakit, gedung komersial & fasilitas publik",
      "Konstruksi jaringan distribusi 6 kV, 13,8 kV & 20 kV SKTM–SUTM",
      "Pemasangan daya baru & upgrade kapasitas hingga >10.000 kVA beserta SLO",
      "Penarikan kabel primer XLPE single-core/three-core, JTR & cable tray",
    ],
    paragraphs: [
      "PT Berjaya Sukses Makmur memiliki rekam jejak kuat dalam pembangunan dan normalisasi jaringan listrik tegangan rendah maupun tegangan menengah, baik di lapangan hulu migas Sumatera maupun kawasan industri Jawa Barat.",
      "Setiap pekerjaan dilaksanakan dengan perencanaan teknis terukur, penerapan APD dan prosedur K3, serta koordinasi pengujian hingga fasilitas siap dioperasikan sesuai standar kelistrikan yang berlaku.",
    ],
    steps: [
      "Identifikasi kebutuhan beban, gambar single-line diagram & lokasi proyek",
      "Peninjauan teknis lapangan & penyusunan metode kerja berstandar K3",
      "Pengadaan material kabel/peralatan, instalasi jaringan & terminasi",
      "Pengujian kelayakan, pengurusan SLO & serah terima pekerjaan",
    ],
    fabricationItems: [],
  },
  {
    id: "panel",
    slug: "panel",
    sortOrder: 2,
    pillarCode: "02",
    title: "Panel LV/MV, Cubicle, RMU & Transformator",
    subtitle:
      "Pengadaan, pemasangan, dan upgrading gardu distribusi, Ring Main Unit (RMU), kubikel MV, panel SDP/COS, capacitor bank, dan transformator daya.",
    eyebrow: "Pilar Layanan 02 • Gardu, Switchgear & Trafo",
    lead: "Solusi gardu listrik, panel distribusi tegangan rendah-menengah, dan instalasi unit transformator daya untuk keandalan pasokan energi fasilitas.",
    description:
      "Pemasangan dan upgrading panel distribusi LV/MV, switchgear cubicle, Ring Main Unit (RMU), capacitor bank, auto recloser, dan transformator daya.",
    image: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg",
    highlights: [
      "Upgrading gardu distribusi 13,8 kV & pemasangan Ring Main Unit (RMU)",
      "Penambahan & penggantian Low Voltage Switchgear, Panel SDP & COS",
      "Pemasangan dan penggantian unit Transformator Daya hingga 3.150 kVA",
      "Instalasi Auto Recloser & Capacitor Bank untuk proteksi dan efisiensi daya",
    ],
    paragraphs: [
      "Dokumentasi dan daftar pengalaman BSM mencatat berbagai proyek krusial seperti penggantian panel distribusi LV di fasilitas Pertamina EP Prabumulih, upgrading gardu 13,8 kV Pendopo Field, pemasangan RMU di Struktur Sungai Gelam Jambi, hingga instalasi kabel primer trafo 3.150 kVA.",
      "Tim teknis kami menangani mobilisasi alat berat/crane untuk penempatan trafo, terminasi kabel tegangan menengah, hingga pemeriksaan kesiapan panel sebelum energize.",
    ],
    steps: [
      "Kajian spesifikasi kapasitas kVA, rasio tegangan & proteksi panel",
      "Pemilihan konfigurasi switchgear/cubicle, RMU, atau unit transformator",
      "Pelaksanaan Factory Acceptance Test (FAT) & mobilisasi ke tapak gardu",
      "Instalasi mekanis-elektrikal, terminasi bushing & pengujian operasi",
    ],
    fabricationItems: [],
  },
  {
    id: "mekanikal-perpipaan",
    slug: "mekanikal-perpipaan",
    sortOrder: 3,
    pillarCode: "03",
    title: "Mekanikal, Perpipaan Migas & Sistem Hydrant",
    subtitle:
      "Instalasi jalur pipa air injeksi, penyisipan trunkline, sistem hydrant & fire alarm, jaringan pipa kompresor, serta perbaikan heater treater & fire tube.",
    eyebrow: "Pilar Layanan 03 • Perpipaan Migas & Proteksi Kebakaran",
    lead: "Layanan konstruksi mekanikal lapangan migas dan utilitas pabrik: perpipaan bertekanan, proteksi kebakaran (hydrant & MCFA), kompresor, serta peralatan proses.",
    description:
      "Instalasi perpipaan air injeksi dan trunkline migas, jaringan sistem hydrant pemadam kebakaran, instalasi kompresor udara, serta perbaikan fire tube dan heater treater.",
    image: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg",
    highlights: [
      "Instalasi pipa air injeksi (water injection) & penyisipan pipa trunkline",
      "Pemasangan sistem hydrant, ruang pompa pemadam & panel MCFA fire alarm",
      "Instalasi unit kompresor udara, air receiver tank, manifold & regulator",
      "Fabrikasi fire tube, perbaikan heater treater & instalasi transmisi RIG",
    ],
    paragraphs: [
      "Selain fokus elektrikal, PT Berjaya Sukses Makmur mendokumentasikan kapabilitas mekanikal dan perpipaan untuk mendukung keandalan fasilitas produksi hulu migas dan bangunan industri.",
      "Pekerjaan mencakup pengelasan jalur pipa lapangan, perakitan ruang pompa pemadam kebakaran terintegrasi, sistem udara bertekanan, hingga rekondisi unit pemanas proses (heater treater) beserta instrumen kontrolnya.",
    ],
    steps: [
      "Review isometric drawing, spesifikasi tekanan kerja & material pipa",
      "Persiapan prosedur pengelasan, keselamatan kerja (HSE) & fabrikasi spool",
      "Instalasi perpipaan, pompa, katup, kompresor & panel kontrol terkait",
      "Hydrotest / pemeriksaan kebocoran, uji fungsi sistem & dokumentasi",
    ],
    fabricationItems: [],
  },
  {
    id: "general-supplier",
    slug: "general-supplier",
    sortOrder: 4,
    pillarCode: "04",
    title: "General Supplier & Pengadaan Suku Cadang Migas",
    subtitle:
      "Penyediaan peralatan mekanikal, elektrikal, valve, instrumentasi kontrol, dan material operasional WOWS/produksi hulu migas serta industri.",
    eyebrow: "Pilar Layanan 04 • Pengadaan & Instrumentasi Lapangan",
    lead: "Pengadaan material teknik dan suku cadang operasional industri serta lapangan migas dengan dukungan jaringan pemasok dan mitra prinsipal.",
    description:
      "General supplier dan trading suku cadang pompa, control valve, regulator BigJoe, flow/chart recorder, instrumentasi level/pressure, dan material WOWS migas.",
    image: "/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.jpg",
    highlights: [
      "Control valve, BigJoe Fisher regulator, connector, fitting & tube instrument",
      "Liquid level controller, pressure controller, flow recorder & chart recorder",
      "Suku cadang pompa chemical, elmot pompa IDP, gas cooler & scraper disc",
      "Material operasional WOWS migas: sucker rod, tubing swab cup & FCI inserts",
    ],
    paragraphs: [
      "Daftar pengalaman BSM pada tahun 2017–2026 mencatat puluhan kontrak pengadaan barang teknik untuk mendukung kelangsungan operasi lapangan produksi PT Pertamina EP di Prabumulih, Jambi, Pendopo, dan Limau.",
      "Melalui kemitraan pemasaran strategis termasuk bersama PT Triguna Mandala untuk wilayah Sumatera Selatan hingga Jambi, kami memastikan ketepatan spesifikasi part number, kelengkapan dokumen barang, dan ketepatan pengiriman.",
    ],
    steps: [
      "Penerimaan daftar kebutuhan material (RFQ / BoQ / spesifikasi part number)",
      "Verifikasi ketersediaan teknis, merek, datasheet & lead time pengiriman",
      "Proses pengadaan, inspeksi fisik/FAT bila dipersyaratkan & pengiriman",
      "Serah terima material di gudang/site beserta dokumen kelengkapan",
    ],
    fabricationItems: [],
  },
  {
    id: "fabrikasi-karoseri",
    slug: "fabrikasi-karoseri",
    sortOrder: 5,
    pillarCode: "05",
    title: "Sipil, Fabrikasi Logam & Karoseri Industri",
    subtitle:
      "Pekerjaan sipil penunjang, cetakan beton U-Ditch, fabrikasi tangki kapasitas 7.000–10.000 L, conveyor, cyclone, fan blower, serta karoseri armada industri.",
    eyebrow: "Pilar Layanan 05 • Konstruksi Sipil, Bengkel & Karoseri",
    lead: "Kapabilitas pekerjaan sipil dan bengkel fabrikasi baja untuk kebutuhan tangki penyimpanan, peralatan pabrik pengolahan, konstruksi saluran, dan karoseri kendaraan kerja.",
    description:
      "Pekerjaan sipil, fabrikasi tangki industri 7.000–10.000 liter, tangki CPO, karoseri truk tangki/bak dump, screw conveyor, ID fan blower, shell cyclone, dan mal U-Ditch.",
    image: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp",
    fallbackImage: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg",
    highlights: [
      "Fabrikasi tangki 7.000 L, 10.000 L, tangki gandeng & tangki mobil CPO",
      "Karoseri perbaikan tangki mobil, bak truk operasional & bak dump mobil",
      "Fabrikasi peralatan pabrik: body screw conveyor, thrusher drum, ID fan blower & shell cyclone",
      "Fabrikasi cetakan U-Ditch / mal gorong-gorong sipil, lori 2,75 ton, trailer UCB & bucket alat berat",
    ],
    paragraphs: [
      "Melalui fasilitas bengkel fabrikasi, PT Berjaya Sukses Makmur menangani 16 kelompok pengerjaan konstruksi logam, peralatan mekanis pabrik, cetakan beton pracetak sipil, hingga rekondisi karoseri kendaraan kerja.",
      "Layanan ini mendukung kebutuhan kustomisasi peralatan lapangan di sektor perkebunan/CPO, pertambangan, kelistrikan bergerak (trailer UCB), maupun infrastruktur saluran drainase.",
    ],
    steps: [
      "Diskusi dimensi, kapasitas muatan, ketebalan plat & gambar kerja",
      "Pemotongan, pembentukan (rolling/forming) & perakitan las di bengkel",
      "Finishing sandblasting/cat anti-karat & pemeriksaan dimensi/kebocoran",
      "Pengiriman unit ke lokasi operasional pemberi kerja",
    ],
    fabricationItems: FABRICATION_ITEMS,
  },
  {
    id: "commissioning",
    slug: "commissioning",
    sortOrder: 6,
    pillarCode: "06",
    title: "FAT, Pengujian, Energize & Pemeliharaan",
    subtitle:
      "Pelaksanaan Factory Acceptance Test (FAT), inspeksi panel & instrumen, treatment oil trafo, serta pemeliharaan komponen listrik TM/TR.",
    eyebrow: "Layanan Spesialis • Inspeksi Pabrikasi & Pemeliharaan",
    lead: "Pendampingan pengujian pabrikasi (FAT), commissioning peralatan baru, hingga pemeliharaan preventif dan korektif instalasi eksisting.",
    description:
      "Layanan Factory Acceptance Test (FAT) valve/panel MV/battery charger, pengujian heater treater, treatment oil trafo, dan maintenance listrik TM/TR.",
    image: "/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.jpg",
    highlights: [
      "Factory Acceptance Test (FAT) panel MV, battery charger, kabel & valve injeksi",
      "Pengujian panel kontrol & instrumentasi unit Heater Treater",
      "Penggantian packing & treatment oil transformator daya",
      "Pemeliharaan berkala komponen listrik Tegangan Menengah, Tegangan Rendah & instrumentasi",
    ],
    paragraphs: [
      "Sebelum peralatan utama dikirim dan diintegrasikan ke fasilitas operasi, pelaksanaan Factory Acceptance Test (FAT) memastikan seluruh fungsi mekanis, proteksi relai, dan instrumentasi bekerja sesuai spesifikasi.",
      "Kami juga melayani pekerjaan pemeliharaan terencana seperti pengecekan komponen TM/TR di kawasan industri, pemeliharaan instrumentasi stasiun pengumpul migas, serta rekondisi oli dan perapat transformator.",
    ],
    steps: [
      "Penyusunan protokol uji (ITP / FAT procedure) atau daftar periksa maintenance",
      "Pelaksanaan inspeksi visual, uji fungsi proteksi & pengukuran parameter",
      "Tindak lanjut korektif, kalibrasi/treatment peralatan bila ditemukan anomali",
      "Penerbitan berita acara pemeriksaan & rekomendasi keandalan operasi",
    ],
    fabricationItems: [],
  },
  {
    id: "grounding",
    slug: "grounding",
    sortOrder: 7,
    pillarCode: "07",
    title: "Proteksi Jaringan, Grounding & Normalisasi Listrik",
    subtitle:
      "Segmentasi proteksi jaringan tegangan menengah, normalisasi kabel SKTM, perbaikan distribusi, dan sistem pembumian (grounding) fasilitas.",
    eyebrow: "Layanan Spesialis • Keandalan & Proteksi Distribusi",
    lead: "Peningkatan keandalan dan keselamatan instalasi kelistrikan melalui sistem proteksi jaringan, grounding peralatan, dan normalisasi jalur distribusi.",
    description:
      "Instalasi proteksi jaringan listrik tegangan menengah, normalisasi SKTM, perbaikan sistem kelistrikan, dan pembumian peralatan gardu/industri.",
    image: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg",
    highlights: [
      "Segmentasi proteksi jaringan tegangan menengah dengan Auto Recloser",
      "Normalisasi jaringan SKTM temporary & perbaikan jalur distribusi",
      "Pembumian (grounding) panel, kubikel gardu & unit transformator",
      "Pemeriksaan sambungan terminasi, beban fasa & peremajaan komponen",
    ],
    paragraphs: [
      "Gangguan pada sistem pembumian dan koordinasi proteksi berisiko menghentikan operasi pabrik maupun fasilitas lapangan. BSM menangani pekerjaan normalisasi jaringan SKTM, segmentasi proteksi, hingga peremajaan panel distribusi.",
      "Setiap intervensi perbaikan direncanakan agar waktu padam (outage) seminimal mungkin dan keselamatan kerja teknisi serta fasilitas tetap terjaga.",
    ],
    steps: [
      "Evaluasi kondisi jaringan eksisting, titik gangguan & sistem proteksi",
      "Perencanaan jadwal kerja aman (LOTO / izin kerja K3) bersama pemilik fasilitas",
      "Eksekusi normalisasi kabel, terminasi ulang, proteksi & pembumian",
      "Pengukuran akhir dan pengoperasian kembali jaringan secara bertahap",
    ],
    fabricationItems: [],
  },
];

export const SERVICE_PAGES: Record<string, ServiceItem> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s]),
);

export const CATEGORIES: { id: "semua" | ProjectCategory; label: string }[] = [
  { id: "semua", label: "Semua Sektor" },
  { id: "migas-energi", label: "Hulu Migas & Energi" },
  { id: "industri-jaringan", label: "Industri & Jaringan MV" },
  { id: "rumah-sakit", label: "Fasilitas Kesehatan" },
  { id: "perumahan-gedung", label: "Perumahan & Kawasan" },
];

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  "migas-energi": "Hulu Migas & Energi",
  "industri-jaringan": "Industri & Jaringan MV",
  "rumah-sakit": "Fasilitas Kesehatan",
  "perumahan-gedung": "Perumahan & Kawasan",
};

export const WORK_FOOTNOTE =
  "Seluruh dokumentasi proyek dan daftar pengalaman kontrak dihimpun dari arsip resmi PT Berjaya Sukses Makmur edisi 2026. Untuk rincian referensi kontrak, berita acara serah terima, atau dokumen prakualifikasi tender, silakan hubungi tim pengadaan kami.";

export const PROJECTS: PortfolioCluster[] = [
  {
    id: "pendopo-13kv-substation",
    sortOrder: 1,
    title: "Upgrading Gardu Listrik 13,8 kV Pendopo Field",
    category: "migas-energi",
    workType: "Jasa Elektrikal MV",
    clientOrLocation: "PT Pertamina EP Pendopo Field",
    dateLabel: "25 Okt 2023",
    year: 2023,
    sourceRef: "Kontrak Tercatat #24 & Arsip FAT Gardu MV",
    subtitle: "Upgrading gardu distribusi tegangan menengah 13,8 kV, kubikel MV, battery charger & FAT",
    background:
      "Pekerjaan pengadaan jasa upgrading gardu listrik tegangan menengah 13,8 kV di lingkungan PT Pertamina EP Pendopo Field, mencakup pekerjaan ruang gardu, deret kubikel MV, hingga rangkaian Factory Acceptance Test (FAT).",
    scope: [
      "Pekerjaan bangunan & ruang panel gardu distribusi 13,8 kV",
      "Instalasi deret kubikel Medium Voltage & panel kontrol",
      "Pelaksanaan FAT panel MV, battery charger & gulungan kabel",
      "Penerapan prosedur K3 lapangan hulu migas",
    ],
    solution:
      "Mengintegrasikan tahapan pengujian awal di workshop (FAT panel MV, battery charger, dan inspeksi kabel) sebelum instalasi serta penyambungan di gardu lapangan Pendopo Field.",
    result:
      "Pekerjaan upgrading ruang gardu 13,8 kV, pemasangan deret kubikel MV, serta rangkaian pengujian FAT bersama pemberi kerja tercatat tuntas sesuai prosedur K3 lapangan hulu migas.",
    image: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "mv-network",
    sortOrder: 2,
    title: "Jaringan Elektrikal 6 kV, 13,8 kV & 20 kV SKTM–SUTM",
    category: "industri-jaringan",
    workType: "Jasa Elektrikal MV",
    clientOrLocation: "Kawasan Industri & Lapangan Migas",
    dateLabel: "2020 – 2026",
    year: 2026,
    sourceRef: "Arsip Kontrak Jaringan MV & SLO 2020–2026",
    subtitle: "Konstruksi jaringan kabel tanah (SKTM), saluran udara (SUTM), terminasi MV & pengurusan SLO",
    background:
      "Pembangunan, normalisasi, dan peningkatan kapasitas daya jaringan distribusi tegangan menengah 6 kV, 13,8 kV, hingga 20 kV untuk kawasan industri dan fasilitas produksi.",
    scope: [
      "Pemasangan tiang jaringan, penarikan kabel SKTM/SUTM & cable tray",
      "Terminasi kabel primer 20 kV tiga fasa & single-core",
      "Upgrade kapasitas daya hingga 10.390 kVA & sertifikasi SLO",
      "Normalisasi jaringan SKTM temporary & pemasangan auto recloser",
    ],
    solution:
      "Menyediakan eksekusi menyeluruh mulai dari penarikan jalur kabel tanah dan udara, pemasangan kubikel distribusi, hingga pengujian dan perizinan Sertifikasi Laik Operasi (SLO).",
    result:
      "Mencakup proyek normalisasi jaringan SKTM, instalasi kabel primer trafo 20 kV, serta kontrak terbaru tahun 2025–2026 termasuk upgrade daya pabrik dari 7.500 kVA ke 10.390 kVA pada PT Yili Indonesia Dairy.",
    image: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "transformer-panels",
    sortOrder: 3,
    title: "Instalasi Panel Switchgear, RMU & Transformator Daya",
    category: "industri-jaringan",
    workType: "Panel & Transformator",
    clientOrLocation: "Prabumulih, Jambi, Cikarang & Jakarta",
    dateLabel: "2019 – 2026",
    year: 2025,
    sourceRef: "Arsip Kontrak Gardu RMU, Panel & Transformator",
    subtitle: "Pemasangan LV/MV switchgear, Ring Main Unit (RMU), unit trafo daya & oil treatment",
    background:
      "Rangkaian proyek pengadaan, penggantian, dan pemeliharaan panel distribusi LV/MV, gardu Ring Main Unit (RMU), serta unit transformator daya pada fasilitas industri dan migas.",
    scope: [
      "Penggantian unit transformator area Talang Jimar, Tanjung Tiga & Ogan",
      "Pemasangan gardu Ring Main Unit (RMU) Struktur Sungai Gelam Jambi",
      "Penambahan & penggantian LV Switchgear, Panel SDP, COS & Capacitor Bank",
      "Penggantian packing & treatment oil transformator daya",
    ],
    solution:
      "Menggabungkan kemampuan rigging/mobilisasi crane untuk penempatan unit transformator dengan keahlian perakitan koneksi busbar, kabel kontrol, dan proteksi kubikel.",
    result:
      "Didukung dokumentasi lapangan pengangkatan trafo, instalasi ruang kubikel, dan rekam jejak kontrak multi-lokasi di Sumatera Selatan, Jambi, Cikarang, dan Jakarta.",
    image: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "hospital-electrical",
    sortOrder: 4,
    title: "Instalasi Elektrikal Fasilitas Kesehatan & Rumah Sakit",
    category: "rumah-sakit",
    workType: "Instalasi Gedung",
    clientOrLocation: "Fasilitas Layanan Kesehatan",
    dateLabel: "Arsip Dokumentasi Proyek",
    year: 2025,
    sourceRef: "Dokumentasi Konstruksi & Interior Elektrikal Medis",
    subtitle: "Instalasi jalur distribusi plafon, pencahayaan koridor/lobi & kelistrikan ruang rawat inap",
    background:
      "Dokumentasi pekerjaan instalasi sistem kelistrikan pada bangunan rumah sakit, meliputi penataan jalur konduit dan kabel plafon, pencahayaan area pelayanan publik, hingga kelistrikan ruang perawatan.",
    scope: [
      "Pemasangan jalur kabel distribusi dan konduit di atas plafon",
      "Instalasi kelistrikan ruang rawat inap & area panel headwall",
      "Sistem pencahayaan dan distribusi daya lobi, resepsionis & koridor",
      "Kerapian instalasi interior sesuai fungsi ruang pelayanan medis",
    ],
    solution:
      "Penataan jalur distribusi elektrikal dilakukan bertahap mengikuti progres interior bangunan medis agar akses perawatan dan keandalan titik daya di setiap ruang rawat terjaga.",
    result:
      "Terdokumentasi dari tahap penarikan jalur konduit plafon hingga penyelesaian pencahayaan lobi dan ruang rawat inap fungsional.",
    image: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "water-injection-piping",
    sortOrder: 5,
    title: "Perpipaan Air Injeksi & Trunkline Lapangan Migas",
    category: "migas-energi",
    workType: "Mekanikal & Perpipaan",
    clientOrLocation: "PT Pertamina EP Prabumulih & Jambi Field",
    dateLabel: "2017 – 2023",
    year: 2023,
    sourceRef: "Kontrak Tercatat #01, #16 & Dokumentasi FAT Valve",
    subtitle: "Pengelasan jalur pipa air injeksi, penyisipan pipa trunkline & FAT valve injeksi",
    background:
      "Pekerjaan konstruksi mekanikal perpipaan fasilitas produksi migas, meliputi instalasi pipa air injeksi di Prabumulih Field, penyisipan trunkline Bajubang–Tempino, serta upgrading fasilitas Booster Station.",
    scope: [
      "Fabrikasi & pengelasan jalur perpipaan air injeksi di lapangan",
      "Penyisipan pipa trunkline Bajubang – Tempino (Jambi Field)",
      "FAT valve untuk pekerjaan pipa air injeksi Zona 4 Prabumulih Field",
      "Upgrading fasilitas produksi lengkap material valve, flange & fitting",
    ],
    solution:
      "Melaksanakan pekerjaan pengelasan pipa bertekanan dan pemasangan valve dengan pengawasan K3 migas serta verifikasi FAT sebelum instalasi lapangan.",
    result:
      "Terverifikasi melalui kontrak pekerjaan lapangan di Prabumulih Field, Limau Field, dan Jambi Field beserta dokumentasi inspeksi FAT valve.",
    image: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "fat-heater-treater",
    sortOrder: 6,
    title: "Fabrikasi Fire Tube & Perbaikan Heater Treater",
    category: "migas-energi",
    workType: "Fabrikasi & Instrumentasi",
    clientOrLocation: "Pertamina EP Ramba Field / SP Tanjung Laban",
    dateLabel: "Workshop & FAT 2025",
    year: 2025,
    sourceRef: "Dokumentasi Fabrikasi & Inspeksi SP Tanjung Laban",
    subtitle: "Fabrikasi unit fire tube, perakitan panel kontrol instrumen & inspeksi heater treater",
    background:
      "Pekerjaan fabrikasi fire tube dan rekondisi/perbaikan sistem Heater Treater beserta panel kendali instrumen (modul kontrol Honeywell) untuk fasilitas pengolahan migas Ramba Field / SP Tanjung Laban.",
    scope: [
      "Fabrikasi dan pengujian tekanan unit Fire Tube di workshop",
      "Perakitan & pengkabelan panel kontrol Heater Treater",
      "Integrasi modul kontrol temperatur/proses & indikator lapangan",
      "Inspeksi dan pengujian fungsi bersama sebelum pengiriman ke site",
    ],
    solution:
      "Mengombinasikan ketelitian fabrikasi bejana/pipa pemanas dengan integrasi panel kontrol instrumentasi industri agar siap dipasang di stasiun pengumpul.",
    result:
      "Unit fire tube dan panel kontrol Heater Treater telah melalui tahapan pemeriksaan fisik serta uji fungsi instrumen sebelum pengiriman ke lapangan.",
    image: "/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg",
    isFeatured: true,
  },
  {
    id: "hydrant-compressor-system",
    sortOrder: 7,
    title: "Instalasi Sistem Hydrant Pemadam & Jaringan Kompresor",
    category: "industri-jaringan",
    workType: "Mekanikal & Proteksi",
    clientOrLocation: "Fasilitas Gedung & Utilitas Industri",
    dateLabel: "Arsip Dokumentasi Proyek",
    year: 2025,
    sourceRef: "Dokumentasi Utilitas Proteksi Kebakaran & Udara Tekan",
    subtitle: "Pemasangan pompa hydrant, pillar/box hydrant, panel MCFA fire alarm & unit kompresor udara",
    background:
      "Pekerjaan mekanikal-elektrikal utilitas keselamatan dan udara tekan bangunan, mencakup ruang pompa pemadam kebakaran, jaringan hydrant luar/dalam ruang, panel alarm kebakaran, serta instalasi kompresor.",
    scope: [
      "Instalasi pompa pemadam kebakaran, pressure tank & panel kontrol pompa",
      "Pemasangan box hydrant dalam ruang, hose reel & pillar hydrant eksterior",
      "Instalasi panel Master Control Fire Alarm (MCFA) & jalur kabel detektor",
      "Pemasangan kompresor udara, receiver tank, regulator & manifold pipa",
    ],
    solution:
      "Menyatukan instalasi perpipaan mekanikal bertekanan dengan panel kendali otomatis sehingga sistem proteksi kebakaran dan suplai udara tekan bekerja andal.",
    result:
      "Mencakup perakitan ruang pompa pemadam terintegrasi, jaringan pillar/box hydrant, panel MCFA fire alarm, dan jalur distribusi udara bertekanan.",
    image: "/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.jpg",
    isFeatured: false,
  },
  {
    id: "residential-electrical",
    sortOrder: 8,
    title: "Instalasi Jaringan Distribusi Listrik Perumahan",
    category: "perumahan-gedung",
    workType: "Distribusi Kawasan",
    clientOrLocation: "Kawasan Hunian & Perumahan",
    dateLabel: "Arsip Dokumentasi Proyek",
    year: 2024,
    sourceRef: "Dokumentasi Distribusi Listrik & PJU Kawasan",
    subtitle: "Pemasangan kabinet distribusi kawasan, jalur kabel bawah tanah & penerangan jalan umum",
    background:
      "Pembangunan infrastruktur distribusi kelistrikan kawasan hunian, mencakup pemasangan panel/kabinet pembagi di tepi jalur lingkungan, jaringan kabel kawasan, dan tiang penerangan jalan.",
    scope: [
      "Pemasangan kabinet distribusi listrik luar ruang (outdoor feeder pillar)",
      "Penarikan jalur distribusi listrik deret hunian",
      "Instalasi tiang dan armatur penerangan jalan lingkungan",
      "Penataan titik distribusi yang rapi dan aman bagi penghuni",
    ],
    solution:
      "Menyediakan tata letak kabinet distribusi dan jalur penerangan kawasan yang terintegrasi sejak tahap pembangunan infrastruktur jalan perumahan.",
    result:
      "Infrastruktur panel distribusi luar ruang dan jaringan penerangan jalan kawasan terpasang rapi mengikuti kontur jalan perumahan.",
    image: "/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.jpg",
    isFeatured: false,
  },
  {
    id: "rig-transmission-ramba",
    sortOrder: 9,
    title: "Instalasi Transmisi RIG Pertamina EP Ramba Field",
    category: "migas-energi",
    workType: "Mekanikal & Perpipaan",
    clientOrLocation: "PT Pertamina EP Ramba Field",
    dateLabel: "Arsip Dokumentasi Lapangan",
    year: 2024,
    sourceRef: "Dokumentasi Mekanikal & Sistem Transmisi RIG Ramba Field",
    subtitle: "Perakitan, rekondisi & instalasi unit transmisi penggerak RIG beserta sistem hidromatik",
    background:
      "Pekerjaan mekanikal pada fasilitas pemboran/workover rig di wilayah kerja PT Pertamina EP Ramba Field, mencakup pemeriksaan komponen transmisi di bengkel hingga instalasi pada sasis carrier RIG lapangan.",
    scope: [
      "Pemeriksaan & rekondisi unit transmisi mekanis penggerak RIG",
      "Instalasi mesin penggerak, jalur hidrolik & konektor sistem transmisi",
      "Integrasi tangki pendukung (Hydraulic & Hydromatic Tank) pada unit carrier",
      "Uji fungsi kesiapan mekanis unit RIG sebelum mobilisasi operasi lapangan",
    ],
    solution:
      "Mengombinasikan pengerjaan pemeriksaan komponen transmisi berat di area workshop dengan pemasangan presisi pada unit mobile rig sesuai standar keselamatan operasi hulu migas.",
    result:
      "Unit transmisi penggerak beserta sistem hidrolik dan tangki pendukung terpasang pada armada mobile RIG untuk mendukung keandalan operasi lapangan Ramba Field.",
    image: "/images/enhanced/proyek-transmisi-rig-ramba-enhanced.webp",
    fallbackImage: "/images/enhanced/proyek-transmisi-rig-ramba-enhanced.jpg",
    isFeatured: false,
  },
];

export const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  { id: "exp-34", no: 34, dateLabel: "20 Feb 2026", year: 2026, title: "Jasa Pekerjaan Perizinan, Sertifikasi Laik Operasi (SLO) Upgrade Daya 7.500 kVA ke 10.390 kVA dan Instalasi Kabel Primer Trafo 20 kV Single Core Trafo 3.150 kVA", clientOrLocation: "PT Yili Indonesia Dairy", workType: "Jasa Elektrikal MV", category: "industri-jaringan", sourceRef: "Kontrak #34 · 2026", isFeatured: true },
  { id: "exp-33", no: 33, dateLabel: "20 Feb 2026", year: 2026, title: "Material Pekerjaan Perizinan, Sertifikasi Laik Operasi (SLO) Upgrade Daya 7.500 kVA ke 10.390 kVA dan Instalasi Kabel Primer Trafo 20 kV Single Core Trafo 3.150 kVA", clientOrLocation: "PT Yili Indonesia Dairy", workType: "Pengadaan Material", category: "industri-jaringan", sourceRef: "Kontrak #33 · 2026", isFeatured: false },
  { id: "exp-31", no: 31, dateLabel: "22 Sep 2025", year: 2025, title: "Pemasangan Baru Daya 197.000 VA, Penarikan Kabel JTR 4x70mm², Tiang Panel Utama COS dan Capacitor Bank", clientOrLocation: "PT Motive Mulia", workType: "Jasa Elektrikal", category: "industri-jaringan", sourceRef: "Kontrak #31 · 2025", isFeatured: true },
  { id: "exp-30", no: 30, dateLabel: "28 Jul 2025", year: 2025, title: "Pekerjaan Normalisasi Jaringan SKTM Temporary", clientOrLocation: "PT Leighton Contractors Indonesia", workType: "Jasa Elektrikal MV", category: "industri-jaringan", sourceRef: "Kontrak #30 · 2025", isFeatured: true },
  { id: "exp-29", no: 29, dateLabel: "02 Jun 2025", year: 2025, title: "Jasa Pengadaan dan Penggantian Panel SDP High Frequency Welding", clientOrLocation: "Cikarang, Jawa Barat", workType: "Panel & Transformator", category: "industri-jaringan", sourceRef: "Kontrak #29 · 2025", isFeatured: false },
  { id: "exp-28", no: 28, dateLabel: "24 Apr 2025", year: 2025, title: "Penggantian Packing dan Treatment Oil Trafo", clientOrLocation: "Kemenkumham, Jakarta", workType: "Pemeliharaan", category: "industri-jaringan", sourceRef: "Kontrak #28 · 2025", isFeatured: true },
  { id: "exp-27", no: 27, dateLabel: "14 Apr 2025", year: 2025, title: "Jasa Pemeliharaan dan Pengecekan Komponen Listrik Tegangan Menengah dan Tegangan Rendah", clientOrLocation: "KITIC, Deltamas, Cikarang", workType: "Pemeliharaan", category: "industri-jaringan", sourceRef: "Kontrak #27 · 2025", isFeatured: false },
  { id: "exp-32", no: 32, dateLabel: "14 Jan 2025", year: 2025, title: "Jaringan Listrik Temporary 520 kVA", clientOrLocation: "GIIC Cikarang", workType: "Jasa Elektrikal", category: "industri-jaringan", sourceRef: "Kontrak #32 · 2025", isFeatured: false },
  { id: "exp-26", no: 26, dateLabel: "22 Jan 2024", year: 2024, title: "Jasa Pengadaan dan Pemasangan Gardu Ring Main Unit (RMU) di Struktur Sungai Gelam PT PHR Zona 1 Field Jambi", clientOrLocation: "PT Pertamina Jambi Field", workType: "Panel & Transformator", category: "migas-energi", sourceRef: "Kontrak #26 · 2024", isFeatured: true },
  { id: "exp-25", no: 25, dateLabel: "01 Nov 2023", year: 2023, title: "Pembelian Material Cavins FCI Inserts F/3-1/2\" TBG Sebanyak 6 Set untuk Kebutuhan Operasional Fungsi WOWS", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #25 · 2023", isFeatured: false },
  { id: "exp-24", no: 24, dateLabel: "25 Okt 2023", year: 2023, title: "Pengadaan Jasa Upgrading Gardu Listrik Tegangan Menengah 13,8 kV Pendopo Field", clientOrLocation: "PT Pertamina Pendopo Field", workType: "Jasa Elektrikal MV", category: "migas-energi", sourceRef: "Kontrak #24 · 2023", isFeatured: true },
  { id: "exp-23", no: 23, dateLabel: "25 Okt 2023", year: 2023, title: "Penggantian Unit Transformator Area Talang Jimar, Tanjung Tiga dan Ogan Field Prabumulih", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Panel & Transformator", category: "migas-energi", sourceRef: "Kontrak #23 · 2023", isFeatured: false },
  { id: "exp-22", no: 22, dateLabel: "16 Sep 2023", year: 2023, title: "Pembelian Material FCI Inserts F/2-3/8 untuk Kebutuhan Operasional Fungsi WOWS", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #22 · 2023", isFeatured: false },
  { id: "exp-21", no: 21, dateLabel: "16 Sep 2023", year: 2023, title: "Pembelian Material Sucker Rod Ukuran 3/4 x 2.1/2 In dan 7/8 x 2.1/2 untuk Kebutuhan Operasional Fungsi WOWS", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #21 · 2023", isFeatured: false },
  { id: "exp-20", no: 20, dateLabel: "16 Sep 2023", year: 2023, title: "Pembelian Material FCI Inserts F/2-7/8 untuk Kebutuhan Operasional Fungsi WOWS", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #20 · 2023", isFeatured: false },
  { id: "exp-19", no: 19, dateLabel: "05 Agu 2023", year: 2023, title: "Pembelian Paper Chart dan Pen Chart Recorder Colour Green untuk Kebutuhan Operasional Fungsi Produksi", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #19 · 2023", isFeatured: false },
  { id: "exp-18", no: 18, dateLabel: "05 Agu 2023", year: 2023, title: "Pembelian Pen Chart Recorder Colour Blue dan Colour Red untuk Kebutuhan Operasional Fungsi Produksi", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #18 · 2023", isFeatured: false },
  { id: "exp-17", no: 17, dateLabel: "03 Jun 2023", year: 2023, title: "Pembelian Material Tubing Swab Cup Size 3.1/2 In dan Swab Cup 2.7/8\" untuk Kebutuhan Operasional Fungsi WOWS", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #17 · 2023", isFeatured: false },
  { id: "exp-16", no: 16, dateLabel: "19 Mei 2023", year: 2023, title: "Biaya Jasa Pekerjaan Penyisipan Pipa Trunkline Bajubang – Tempino", clientOrLocation: "PT Pertamina Jambi Field", workType: "Mekanikal & Perpipaan", category: "migas-energi", sourceRef: "Kontrak #16 · 2023", isFeatured: false },
  { id: "exp-15", no: 15, dateLabel: "13 Feb 2023", year: 2023, title: "Pengadaan Spare Part Control Valve", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #15 · 2023", isFeatured: false },
  { id: "exp-14", no: 14, dateLabel: "30 Jan 2023", year: 2023, title: "Pengadaan Spare Part Flow Recorder", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #14 · 2023", isFeatured: false },
  { id: "exp-13", no: 13, dateLabel: "28 Nov 2022", year: 2022, title: "Pengadaan BigJoe Fisher 630 Size 2\"", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #13 · 2022", isFeatured: false },
  { id: "exp-12", no: 12, dateLabel: "24 Nov 2022", year: 2022, title: "Pengadaan Connector, Fitting, Valve & Tube Instrument", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #12 · 2022", isFeatured: false },
  { id: "exp-11", no: 11, dateLabel: "18 Nov 2022", year: 2022, title: "Penggantian Panel Distribusi Low Voltage SP PBM, SKG PBM, PPP, Perkantoran Prabumulih Aset 2 PT Pertamina EP", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Panel & Transformator", category: "migas-energi", sourceRef: "Kontrak #11 · 2022", isFeatured: false },
  { id: "exp-10", no: 10, dateLabel: "18 Agu 2022", year: 2022, title: "Pengadaan Material Scraper Disc Heavy Duty 28 In PT Pertamina Pendopo Field", clientOrLocation: "PT Pertamina Pendopo Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #10 · 2022", isFeatured: false },
  { id: "exp-09", no: 9, dateLabel: "15 Jun 2022", year: 2022, title: "Pengadaan Material BigJoe, Connector, Fitting, Valve & Tube", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #09 · 2022", isFeatured: false },
  { id: "exp-08", no: 8, dateLabel: "04 Apr 2022", year: 2022, title: "Pemeliharaan Peralatan Instrumentasi di SP Lembak, SP I GNK & SPK II GNK", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pemeliharaan", category: "migas-energi", sourceRef: "Kontrak #08 · 2022", isFeatured: false },
  { id: "exp-07", no: 7, dateLabel: "14 Mar 2022", year: 2022, title: "Penyediaan Spare Parts Liquid Level Controller dan Pressure Controller", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #07 · 2022", isFeatured: false },
  { id: "exp-06", no: 6, dateLabel: "10 Mar 2022", year: 2022, title: "Pengadaan Spare Part Pompa Chemical Series 5000", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #06 · 2022", isFeatured: false },
  { id: "exp-05", no: 5, dateLabel: "31 Des 2020", year: 2020, title: "Pengadaan dan Instalasi Auto Recloser untuk Segmentasi Proteksi Jaringan Listrik Tegangan Menengah di Area Ramba Camp", clientOrLocation: "PT Pertamina Ramba Field", workType: "Jasa Elektrikal MV", category: "migas-energi", sourceRef: "Kontrak #05 · 2020", isFeatured: false },
  { id: "exp-04", no: 4, dateLabel: "06 Feb 2020", year: 2020, title: "Penggantian Spare Part Elmot Pompa IDP dan Pemasangan Kabel Leader di SP6 Talang Jimar Prabumulih Field Aset 2", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Jasa Elektrikal", category: "migas-energi", sourceRef: "Kontrak #04 · 2020", isFeatured: false },
  { id: "exp-03", no: 3, dateLabel: "20 Sep 2019", year: 2019, title: "Jasa Penambahan Panel Low Voltage Switch Gear di SKG XI Lembak PT Pertamina EP Aset 2 Prabumulih Field", clientOrLocation: "PT Pertamina Prabumulih Field", workType: "Panel & Transformator", category: "migas-energi", sourceRef: "Kontrak #03 · 2019", isFeatured: false },
  { id: "exp-02", no: 2, dateLabel: "10 Agu 2018", year: 2018, title: "Pengadaan Gas Cooler untuk Kebutuhan Relokasi Compressor SKG Lembak ke SP Ogan (POFD Ogan Phase 2)", clientOrLocation: "PT Pertamina Jambi Field", workType: "Pengadaan Material", category: "migas-energi", sourceRef: "Kontrak #02 · 2018", isFeatured: false },
  { id: "exp-01", no: 1, dateLabel: "08 Jan 2017", year: 2017, title: "Upgrading Fasilitas Produksi Booster Station Niru c/w Material Valve, Flange dan Fitting, Limau Field Aset 2 PT Pertamina EP", clientOrLocation: "PT Pertamina Limau Field", workType: "Mekanikal & Perpipaan", category: "migas-energi", sourceRef: "Kontrak #01 · 2017", isFeatured: false },
];

export const GALLERY_CATEGORIES = [
  { id: "semua", label: "Semua Dokumentasi" },
  { id: "elektrikal-mv", label: "Elektrikal & Gardu MV" },
  { id: "rumah-sakit-perumahan", label: "Rumah Sakit & Kawasan" },
  { id: "mekanikal-hydrant", label: "Mekanikal, Pipa & Hydrant" },
  { id: "fat-commissioning", label: "FAT & Commissioning" },
  { id: "fabrikasi-produk", label: "Fabrikasi & Karoseri" },
] as const;

export const GALLERY_CATEGORY_LABEL: Record<GalleryItem["category"], string> = {
  "elektrikal-mv": "Elektrikal & Gardu MV",
  "rumah-sakit-perumahan": "Rumah Sakit & Kawasan",
  "mekanikal-hydrant": "Mekanikal, Pipa & Hydrant",
  "fat-commissioning": "FAT & Commissioning",
  "fabrikasi-produk": "Fabrikasi & Karoseri",
};

export const GALLERY: GalleryItem[] = [
  { id: "gal-01", sortOrder: 1, category: "elektrikal-mv", title: "Deret Panel & Kubikel Medium Voltage Switchgear", caption: "Dokumentasi ruang kubikel tegangan menengah beserta penataan jalur kabel MV.", sourceSlide: 23, image: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp", fallbackImage: "/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg", width: 1920, height: 1266, isFeatured: true },
  { id: "gal-02", sortOrder: 2, category: "elektrikal-mv", title: "Bangunan Gardu Distribusi 13,8 kV Pendopo Field", caption: "Fasilitas gardu listrik dan menara jaringan distribusi 13,8 kV pada pekerjaan di Pertamina EP Pendopo Field.", sourceSlide: 24, image: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp", fallbackImage: "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg", width: 1920, height: 1080, isFeatured: true },
  { id: "gal-03", sortOrder: 3, category: "rumah-sakit-perumahan", title: "Instalasi Pencahayaan & Elektrikal Lobi Rumah Sakit", caption: "Penyelesaian instalasi pencahayaan dan sistem distribusi kelistrikan interior pada lobi fasilitas kesehatan.", sourceSlide: 21, image: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.webp", fallbackImage: "/images/enhanced/proyek-instalasi-rs-lobi-enhanced.jpg", width: 3136, height: 1386, isFeatured: true },
  { id: "gal-04", sortOrder: 4, category: "fat-commissioning", title: "Inspeksi Panel Kontrol & Unit Heater Treater", caption: "Pemeriksaan panel kontrol instrumen dan unit Heater Treater di workshop sebelum mobilisasi ke lapangan.", sourceSlide: 43, image: "/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp", fallbackImage: "/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg", width: 3200, height: 1802, isFeatured: true },
  { id: "gal-05", sortOrder: 5, category: "mekanikal-hydrant", title: "Fabrikasi & Pengujian Fire Tube Produksi Migas", caption: "Unit Fire Tube hasil fabrikasi baja untuk kebutuhan fasilitas Ramba Field / SP Tanjung Laban.", sourceSlide: 42, image: "/images/enhanced/proyek-fabrikasi-fire-tube-enhanced.webp", fallbackImage: "/images/enhanced/proyek-fabrikasi-fire-tube-enhanced.jpg", width: 3200, height: 1802, isFeatured: true },
  { id: "gal-06", sortOrder: 6, category: "elektrikal-mv", title: "Mobilisasi & Pengangkatan Transformator Daya", caption: "Pengangkatan dan penempatan unit transformator distribusi menggunakan crane di tapak gardu.", sourceSlide: 29, image: "/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.webp", fallbackImage: "/images/enhanced/proyek-pengangkatan-trafo-daya-enhanced.jpg", width: 1280, height: 945, isFeatured: true },
  { id: "gal-07", sortOrder: 7, category: "fat-commissioning", title: "Factory Acceptance Test (FAT) Panel MV Pendopo", caption: "Inspeksi bersama kubikel MV pada tahapan FAT untuk proyek upgrading gardu 13,8 kV Pendopo Field.", sourceSlide: 39, image: "/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.webp", fallbackImage: "/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.jpg", width: 1280, height: 1013, isFeatured: true },
  { id: "gal-08", sortOrder: 8, category: "mekanikal-hydrant", title: "Instalasi Perpipaan Air Injeksi Prabumulih Field", caption: "Tim lapangan melaksanakan pekerjaan instalasi perpipaan air injeksi bertekanan di fasilitas produksi migas.", sourceSlide: 26, image: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.webp", fallbackImage: "/images/enhanced/proyek-perpipaan-injeksi-migas-enhanced.jpg", width: 1280, height: 816, isFeatured: true },
  { id: "gal-09", sortOrder: 9, category: "elektrikal-mv", title: "Terminasi Kabel Tiga Fasa Bushing Transformator", caption: "Detail pekerjaan terminasi kabel tegangan menengah pada bushing terminal transformator daya.", sourceSlide: 30, image: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.webp", fallbackImage: "/images/enhanced/proyek-terminasi-kabel-mv-enhanced.jpg", width: 1280, height: 1011, isFeatured: false },
  { id: "gal-10", sortOrder: 10, category: "elektrikal-mv", title: "Unit Transformator Daya & Koneksi Kabel MV", caption: "Unit transformator distribusi terpasang di ruang gardu lengkap beserta jalur penyangga kabel atas.", sourceSlide: 23, image: "/images/enhanced/proyek-instalasi-trafo-distribusi-enhanced.webp", fallbackImage: "/images/enhanced/proyek-instalasi-trafo-distribusi-enhanced.jpg", width: 1280, height: 956, isFeatured: false },
  { id: "gal-11", sortOrder: 11, category: "elektrikal-mv", title: "Instalasi Jalur Cable Tray Plafon Industri", caption: "Pemasangan sistem penyangga cable tray elektrikal di area utilitas dalam gedung.", sourceSlide: 28, image: "/images/enhanced/proyek-cable-tray-elektrikal-enhanced.webp", fallbackImage: "/images/enhanced/proyek-cable-tray-elektrikal-enhanced.jpg", width: 1280, height: 1087, isFeatured: false },
  { id: "gal-12", sortOrder: 12, category: "rumah-sakit-perumahan", title: "Jalur Kabel & Konduit Plafon Fasilitas Kesehatan", caption: "Tahap konstruksi penataan jalur konduit dan kabel distribusi pada plafon bangunan rumah sakit.", sourceSlide: 20, image: "/images/enhanced/proyek-jalur-kabel-rs-enhanced.webp", fallbackImage: "/images/enhanced/proyek-jalur-kabel-rs-enhanced.jpg", width: 1280, height: 1028, isFeatured: false },
  { id: "gal-13", sortOrder: 13, category: "rumah-sakit-perumahan", title: "Instalasi Kelistrikan Ruang Rawat Inap", caption: "Penyelesaian instalasi titik daya kelistrikan dan panel headwall pada ruang perawatan medis.", sourceSlide: 20, image: "/images/enhanced/proyek-instalasi-rs-ruang-rawat-enhanced.webp", fallbackImage: "/images/enhanced/proyek-instalasi-rs-ruang-rawat-enhanced.jpg", width: 1280, height: 839, isFeatured: false },
  { id: "gal-14", sortOrder: 14, category: "rumah-sakit-perumahan", title: "Distribusi Listrik & PJU Kawasan Perumahan", caption: "Pemasangan jaringan tiang penerangan jalan dan kabinet distribusi listrik luar ruang di kawasan hunian.", sourceSlide: 22, image: "/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.webp", fallbackImage: "/images/enhanced/proyek-distribusi-listrik-perumahan-enhanced.jpg", width: 1280, height: 956, isFeatured: false },
  { id: "gal-15", sortOrder: 15, category: "mekanikal-hydrant", title: "Ruang Panel & Pompa Sistem Hydrant Pemadam", caption: "Instalasi panel kontrol otomatis dan unit pompa pemadam kebakaran terintegrasi.", sourceSlide: 31, image: "/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.webp", fallbackImage: "/images/enhanced/proyek-pompa-hydrant-pemadam-enhanced.jpg", width: 1280, height: 789, isFeatured: false },
  { id: "gal-16", sortOrder: 16, category: "mekanikal-hydrant", title: "Panel Master Control Fire Alarm (MCFA)", caption: "Pemasangan panel pusat kendali deteksi dan alarm proteksi kebakaran bangunan.", sourceSlide: 31, image: "/images/enhanced/proyek-panel-alarm-kebakaran-enhanced.webp", fallbackImage: "/images/enhanced/proyek-panel-alarm-kebakaran-enhanced.jpg", width: 1280, height: 795, isFeatured: false },
  { id: "gal-17", sortOrder: 17, category: "mekanikal-hydrant", title: "Instalasi Unit Kompresor & Air Receiver Tank", caption: "Pemasangan kompresor udara industri lengkap beserta tangki penampung, filter regulator, dan manifold pipa.", sourceSlide: 32, image: "/images/enhanced/proyek-instalasi-pipa-kompresor-enhanced.webp", fallbackImage: "/images/enhanced/proyek-instalasi-pipa-kompresor-enhanced.jpg", width: 1280, height: 956, isFeatured: false },
  { id: "gal-18", sortOrder: 18, category: "fabrikasi-produk", title: "Fabrikasi Unit Tangki Gandeng Industri", caption: "Hasil pengerjaan fabrikasi tangki gandeng bergerak lengkap dengan sasis dan unit pompa.", sourceSlide: 36, image: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.webp", fallbackImage: "/images/enhanced/produk-tangki-gandeng-industri-enhanced.jpg", width: 2164, height: 1264, isFeatured: false },
  { id: "gal-19", sortOrder: 19, category: "fabrikasi-produk", title: "Karoseri & Rekondisi Tangki Truk Operasional", caption: "Pekerjaan karoseri rekondisi dan pengecatan pelindung tangki armada industri.", sourceSlide: 34, image: "/images/enhanced/produk-karoseri-tangki-truk-enhanced.webp", fallbackImage: "/images/enhanced/produk-karoseri-tangki-truk-enhanced.jpg", width: 1728, height: 1544, isFeatured: false },
  { id: "gal-20", sortOrder: 20, category: "fabrikasi-produk", title: "Fabrikasi Body & Screw Conveyor", caption: "Perakitan komponen screw conveyor logam presisi di bengkel fabrikasi BSM.", sourceSlide: 35, image: "/images/enhanced/produk-body-screw-conveyor-enhanced.webp", fallbackImage: "/images/enhanced/produk-body-screw-conveyor-enhanced.jpg", width: 1440, height: 1324, isFeatured: false },
  { id: "gal-21", sortOrder: 21, category: "fabrikasi-produk", title: "Fabrikasi Impeller & Housing ID Fan Blower", caption: "Unit kipas sentrifugal industri (ID Fan Blower) hasil pengerjaan bengkel fabrikasi.", sourceSlide: 36, image: "/images/enhanced/produk-id-fan-blower-enhanced.webp", fallbackImage: "/images/enhanced/produk-id-fan-blower-enhanced.jpg", width: 1344, height: 1004, isFeatured: false },
  { id: "gal-22", sortOrder: 22, category: "fabrikasi-produk", title: "Fabrikasi Komponen Shell Cyclone Baja", caption: "Pengerjaan kerucut dan silinder baja Shell Cyclone untuk fasilitas pengolahan industri.", sourceSlide: 37, image: "/images/enhanced/produk-shell-cyclone-fabrikasi-enhanced.webp", fallbackImage: "/images/enhanced/produk-shell-cyclone-fabrikasi-enhanced.jpg", width: 1590, height: 984, isFeatured: false },
  { id: "gal-23", sortOrder: 23, category: "fabrikasi-produk", title: "Cetakan U-Ditch / Mal Saluran Beton Pracetak", caption: "Fabrikasi cetakan baja U-Ditch presisi untuk kebutuhan konstruksi saluran sipil.", sourceSlide: 37, image: "/images/enhanced/produk-cetakan-uditch-sipil-enhanced.webp", fallbackImage: "/images/enhanced/produk-cetakan-uditch-sipil-enhanced.jpg", width: 1440, height: 1304, isFeatured: false },
  { id: "gal-24", sortOrder: 24, category: "fabrikasi-produk", title: "Rekondisi & Fabrikasi Bucket Alat Berat", caption: "Pekerjaan fabrikasi ulang dan penguatan struktur aus pada bucket excavator SK 200.", sourceSlide: 33, image: "/images/enhanced/produk-bucket-alat-berat-enhanced.webp", fallbackImage: "/images/enhanced/produk-bucket-alat-berat-enhanced.jpg", width: 1728, height: 1277, isFeatured: false },
  { id: "gal-25", sortOrder: 25, category: "mekanikal-hydrant", title: "Instalasi Transmisi & Sistem Hidromatik RIG Ramba Field", caption: "Instalasi unit transmisi mekanis, jalur hidrolik, dan tangki hidromatik pada mobile RIG Pertamina EP Ramba Field.", sourceSlide: 27, image: "/images/enhanced/proyek-transmisi-rig-ramba-enhanced.webp", fallbackImage: "/images/enhanced/proyek-transmisi-rig-ramba-enhanced.jpg", width: 1280, height: 557, isFeatured: false },
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    code: "e-CHSEMS",
    name: "Sertifikat e-CHSEMS PT Pertamina EP",
    meta: "No. 9179/PEP/2026 • Berlaku s.d. 22 Des 2027",
    detail:
      "Penilaian 6 Maret 2026 — Lulus Kategori Risiko Sedang dan Tinggi untuk mitra kerja hulu migas.",
  },
  {
    code: "ISO 9001",
    name: "ISO 9001:2015 — Sistem Manajemen Mutu",
    meta: "KIS Registered • Manajemen Mutu",
    detail:
      "Standar pengelolaan mutu pekerjaan konstruksi, instalasi elektrikal-mekanikal, dan pengadaan.",
  },
  {
    code: "ISO 14001",
    name: "ISO 14001:2015 — Sistem Manajemen Lingkungan",
    meta: "KIS Registered • Manajemen Lingkungan",
    detail:
      "Komitmen pengendalian dampak lingkungan kerja pada proyek lapangan dan workshop.",
  },
  {
    code: "ISO 45001",
    name: "ISO 45001:2018 — Sistem Manajemen K3",
    meta: "KIS Registered • Keselamatan & Kesehatan Kerja",
    detail:
      "Standar keselamatan dan kesehatan kerja personel pada pekerjaan berisiko menengah hingga tinggi.",
  },
  {
    code: "SIUJPTL / IUJPTL",
    name: "Perizinan Jasa Penunjang Tenaga Listrik",
    meta: "Dokumen Perizinan & Rekomendasi Teknis ESDM",
    detail:
      "Izin usaha dan rekomendasi teknis resmi untuk pelaksanaan pekerjaan instalasi serta jasa penunjang tenaga listrik.",
  },
  {
    code: "SKTTK APEI",
    name: "4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan",
    meta: "Personel Bersertifikat Kompetensi APEI",
    detail: "Dukungan tenaga teknik kelistrikan dengan unit kompetensi pelaksanaan dan pengawasan terdaftar.",
  },
];

export const KBLI_CODES = [
  "46900",
  "33122",
  "33131",
  "33141",
  "46599",
  "46693",
  "46100",
  "33121",
  "33149",
  "43120",
  "43292",
  "43901",
  "42204",
  "43299",
  "41019",
  "42101",
  "42915",
  "42916",
  "43223",
  "46620",
  "35113",
] as const;

export const KBLI_GROUPS = [
  {
    title: "Konstruksi Jaringan Listrik, Mekanikal & Sipil",
    subtitle: "Instalasi tenaga listrik, jaringan transmisi/distribusi, perpipaan utilitas, jalan & bangunan sipil",
    codes: ["35113", "42204", "43223", "43292", "43299", "41019", "42101", "42915", "42916", "43120", "43901"],
  },
  {
    title: "Reparasi & Pemeliharaan Mesin, Trafo & Elektronika",
    subtitle: "Perbaikan transformator daya, motor listrik, peralatan kontrol elektronik/optik & mesin industri",
    codes: ["33121", "33122", "33131", "33141", "33149"],
  },
  {
    title: "Perdagangan Besar Peralatan Teknik & General Supplier",
    subtitle: "Pengadaan mesin, suku cadang industri/migas, logam konstruksi & perdagangan berbagai macam barang",
    codes: ["46100", "46599", "46620", "46693", "46900"],
  },
] as const;

export const PROFILE_HERO_LEAD =
  "Mitra konstruksi teknik dan pengadaan terintegrasi sejak 2014 — melayani pekerjaan jaringan kelistrikan 6–20 kV, gardu panel/trafo, perpipaan hulu migas, fabrikasi logam, serta suplai suku cadang industri melalui kantor operasional di Palembang dan Karawang.";

export const CLIENTS_PARTNERS = {
  verifiedFromExperienceTable: [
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
    "Kawasan Industri KITIC Deltamas Cikarang",
  ],
  listedInProfileBook: [
    "PT Pertamina Patra Niaga",
    "PT Perta-Samtan Gas",
    "MedcoEnergi",
    "PT Pupuk Sriwidjaja Palembang (PUSRI)",
    "PT Semen Baturaja Tbk",
    "PT PLN (Persero)",
    "PT Triguna Mandala (Mitra Pemasaran)",
  ],
};

export const TEAM_CAPABILITIES: TeamCapability[] = [
  {
    id: "team-01",
    sortOrder: 1,
    name: "Divisi Teknik Kelistrikan Bersertifikat",
    role: "Tenaga Teknik Instalasi & Distribusi Listrik",
    qualification: "4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan (APEI)",
    category: "Kelistrikan",
    note: "Memiliki rincian unit kompetensi terdaftar untuk pelaksanaan dan pengawasan instalasi tenaga listrik.",
  },
  {
    id: "team-02",
    sortOrder: 2,
    name: "Tim Operasi K3 & Lapangan Migas",
    role: "Pelaksana Konstruksi, Perpipaan & Gardu MV",
    qualification: "Standar ISO 45001:2018 & Kualifikasi e-CHSEMS Risiko Sedang–Tinggi",
    category: "HSE & Konstruksi",
    note: "Berpengalaman bekerja di area fasilitas aktif hulu migas (Pertamina EP) dan kawasan industri manufaktur.",
  },
  {
    id: "team-03",
    sortOrder: 3,
    name: "Tim Pengadaan, Fabrikasi & Pengujian (FAT)",
    role: "Procurement, Workshop Fabrication & Commissioning Support",
    qualification: "Standar Mutu ISO 9001:2015 • Palembang & Karawang",
    category: "Engineering & Supply",
    note: "Menangani verifikasi spesifikasi suku cadang, pengawasan fabrikasi bengkel, serta pendampingan FAT bersama klien.",
  },
];

export const ABOUT_FACTS = [
  { label: "Akta Pendirian", value: "No. 33 · 15 September 2014 (Notaris Juhaedi, SH.)" },
  { label: "SK Badan Hukum (Kemenkumham)", value: "AHU-10.04738.PENDIRIAN-PT.2014" },
  { label: "Akta Perubahan", value: "No. 24.- · 09 Oktober 2020 (Notaris Bambang Ariawan, SH.)" },
  { label: "Nomor Induk Berusaha (NIB)", value: "0220104260475 · 21 Kode KBLI Terdaftar" },
  { label: "Surat Pengukuhan PKP (SPPKP)", value: "S-2743PKP/WPJ.03/KP.0203/2015" },
  { label: "Kualifikasi K3 Hulu Migas", value: "e-CHSEMS Pertamina EP No. 9179/PEP/2026 (s.d. Des 2027)" },
] as const;

export const OFFICES: OfficeContact[] = [
  {
    id: "hq-palembang",
    officeType: "head_office",
    city: "Palembang",
    role: "Kantor Pusat — Sumatera Selatan",
    line: "Komplek Kedamaian Permai Blok II No. 1, RT 010 / RW 002, Kel. Bukit Sangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114",
    phone: COMPANY.phoneDisplay,
    phoneNumber: COMPANY.phoneNumber,
    whatsappDisplay: COMPANY.waDisplay,
    whatsappNumber: COMPANY.waNumber,
    email: COMPANY.emailHq,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Komplek+Kedamaian+Permai+Bukit+Sangkal+Kalidoni+Palembang+30114",
    notes:
      "Melayani koordinasi pusat, tender korporat, serta operasional wilayah Sumatera Selatan, Jambi, dan sekitarnya.",
  },
  {
    id: "branch-karawang",
    officeType: "branch_office",
    city: "Karawang",
    role: "Kantor Cabang — Jawa Barat",
    line: "Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Telukjambe Timur, Karawang, Jawa Barat 41360",
    // Slides 5 and 45 have a 1-digit difference on the branch phone; keep null until confirmed.
    phone: null,
    phoneNumber: null,
    whatsappDisplay: COMPANY.waDisplay,
    whatsappNumber: COMPANY.waNumber,
    email: COMPANY.emailBranch,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sentraland+Residence+2+Perumnas+Bumi+Telukjambe+Karawang+41360",
    notes:
      "Melayani koordinasi proyek kawasan industri Cikarang, Karawang, Jakarta, dan Jawa Barat.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [];

export const CAMPAIGN_CHECKS = [
  "Didukung kualifikasi e-CHSEMS PT Pertamina EP & standar ISO 9001 / 14001 / 45001",
  "Rekam jejak jaringan 6–20 kV, gardu RMU/trafo, perpipaan migas, hydrant & fabrikasi",
  "Kantor operasional aktif di Palembang (Sumatera Selatan) & Karawang (Jawa Barat)",
  "Penanganan menyeluruh dari supply material, instalasi, FAT, hingga pengurusan SLO",
] as const;

export const PROJECT_TYPES = [
  "Instalasi / Upgrade Daya & Jaringan MV (6–20 kV)",
  "Panel Switchgear, RMU & Transformator",
  "Mekanikal, Perpipaan Migas & Sistem Hydrant",
  "General Supplier / Suku Cadang Industri & Migas",
  "Fabrikasi Logam, Tangki & Karoseri",
  "FAT, Commissioning & Pemeliharaan",
] as const;

export const CONTACT_INTENTS = [
  { id: "tender", label: "Undangan Tender / Prakualifikasi Vendor" },
  { id: "survey", label: "Peninjauan Lokasi / Proyek Instalasi Baru" },
  { id: "supply", label: "Permintaan Harga Material / Fabrikasi (RFQ)" },
  { id: "maintenance", label: "FAT, Commissioning / Pemeliharaan" },
] as const;

export const PROFILE_PDF = "/company-profile-public-2026.pdf";
export const PROFILE_FILENAME = "BSM_Profil_Publik_2026.pdf";
export const PROFILE_PAGES = [
  { src: "/images/profile/p1.jpg", title: "Sampul Resmi", note: "Company Profile Edisi 2026 (10 Halaman)" },
  { src: "/images/profile/p2.jpg", title: "Daftar Isi & Pengantar", note: "10 Bab Resmi & Komitmen Manajemen" },
  { src: "/images/profile/p3.jpg", title: "Visi, Misi & Nilai", note: "Visi Nasional, 4 Misi & Budaya AKHLAK" },
  { src: "/images/profile/p4.jpg", title: "Data & Sertifikasi", note: "Akta, AHU, NIB, 21 KBLI, ISO & e-CHSEMS" },
  { src: "/images/profile/p5.jpg", title: "Our Product & Proyek", note: "16 Produk Fabrikasi & 34 Rekam Kontrak" },
] as const;

export const FAQ: FaqItem[] = [
  {
    id: "faq-01",
    category: "Layanan",
    q: "Bidang pekerjaan apa saja yang ditangani oleh PT Berjaya Sukses Makmur?",
    a: "PT Berjaya Sukses Makmur melayani 5 pilar terintegrasi: (1) Kontraktor Elektrikal & Jaringan 6–20 kV SKTM/SUTM beserta pengurusan SLO, (2) Panel LV/MV, Cubicle, RMU & Transformator Daya, (3) Mekanikal, Perpipaan Migas, Sistem Hydrant & Kompresor, (4) General Supplier suku cadang industri/migas, serta (5) Sipil, Fabrikasi Logam & Karoseri.",
  },
  {
    id: "faq-02",
    category: "Tender & K3",
    q: "Apakah PT BSM memiliki kualifikasi K3 untuk proyek migas dan kawasan industri?",
    a: "Ya. Dalam Company Profile 2026 tercantum Sertifikat e-CHSEMS PT Pertamina EP Nomor 9179/PEP/2026 dengan hasil Lulus Kategori Risiko Sedang dan Tinggi (berlaku s.d. 22 Desember 2027), didukung sertifikasi sistem manajemen ISO 9001:2015, ISO 14001:2015, dan ISO 45001:2018.",
  },
  {
    id: "faq-03",
    category: "Wilayah",
    q: "Di wilayah mana saja PT BSM dapat melaksanakan pekerjaan proyek?",
    a: "Kami memiliki Kantor Pusat di Palembang (Sumatera Selatan) dan Kantor Cabang di Karawang (Jawa Barat). Rekam jejak proyek kami mencakup lapangan migas di Sumatera Selatan & Jambi (Prabumulih, Pendopo, Ramba, Limau, Sungai Gelam) hingga kawasan industri di Cikarang, Deltamas, GIIC, dan Jakarta.",
  },
  {
    id: "faq-04",
    category: "Elektrikal",
    q: "Apakah BSM melayani upgrade daya listrik pabrik sekaligus pengurusan SLO?",
    a: "Ya. Salah satu rekam jejak terbaru pada Februari 2026 adalah penyediaan material, instalasi kabel primer trafo 20 kV single-core untuk trafo 3.150 kVA, serta pengurusan perizinan dan Sertifikasi Laik Operasi (SLO) upgrade daya dari 7.500 kVA ke 10.390 kVA.",
  },
  {
    id: "faq-05",
    category: "Pengadaan",
    q: "Bagaimana prosedur mengundang PT BSM untuk tender atau permintaan penawaran (RFQ)?",
    a: "Tim pengadaan dapat mengirimkan dokumen RFQ, BoQ, atau kerangka acuan kerja melalui email resmi kantor pusat (ptbsm.inc@gmail.com), email cabang Jawa Barat (ptbsmjakarta.inc@gmail.com), atau mempercepat koordinasi awal melalui formulir brief WhatsApp di situs ini.",
  },
  {
    id: "faq-06",
    category: "Vendor",
    q: "Bagaimana cara mendapatkan dokumen legalitas lengkap untuk registrasi vendor (prakualifikasi)?",
    a: "Buku Company Profile Edisi 2026 (10 halaman lengkap sesuai struktur 10 Bab Daftar Isi) dapat langsung diunduh dalam format PDF melalui Beranda maupun halaman Profil & Visi Misi. Untuk salinan dokumen prakualifikasi lengkap (Akta, SK AHU, NIB & lampiran 21 KBLI, NPWP/SPPKP, sertifikat ISO, SIUJPTL, dan e-CHSEMS), silakan hubungi tim admin tender kami.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Konsultasi & Pengiriman RFQ",
    body: "Sampaikan kebutuhan teknis, gambar kerja/BoQ, lokasi proyek, dan target jadwal melalui WhatsApp atau email resmi.",
  },
  {
    step: "02",
    title: "Kajian Teknis & Survey Lokasi",
    body: "Tim engineering meninjau spesifikasi beban/material, kondisi tapak, serta persyaratan keselamatan kerja (K3).",
  },
  {
    step: "03",
    title: "Penawaran, Pengadaan & Eksekusi",
    body: "Penyusunan proposal komersial-teknis transparan, diikuti pengadaan barang, fabrikasi, atau instalasi terukur.",
  },
  {
    step: "04",
    title: "FAT, Pengujian, SLO & Serah Terima",
    body: "Pemeriksaan kualitas bersama (FAT/commissioning), pengurusan dokumen kelayakan, dan serah terima pekerjaan.",
  },
] as const;

export const SEO = {
  homeTitle: "PT Berjaya Sukses Makmur | Kontraktor Elektrikal, Mekanikal, Sipil & General Supplier",
  homeDescription:
    "PT Berjaya Sukses Makmur (BSM) — General Contractor & Supplier sejak 2014 di Palembang & Karawang. Spesialis jaringan listrik 6–20 kV, panel/trafo, perpipaan migas, hydrant, fabrikasi logam & pengadaan industri. Tersertifikasi ISO & e-CHSEMS Pertamina EP.",
  profileTitle: "Profil, Kata Pengantar, Visi Misi & Legalitas | PT Berjaya Sukses Makmur",
  profileDescription:
    "Profil lengkap PT Berjaya Sukses Makmur sejak 2014: Kata Pengantar, Visi, Misi, Nilai AKHLAK, SK AHU, NIB 0220104260475, SPPKP, 21 KBLI, sertifikasi ISO 9001/14001/45001, dan e-CHSEMS PT Pertamina EP.",
  servicesTitle: "Layanan Kontraktor Elektrikal, Mekanikal, Fabrikasi & Supplier | PT BSM",
  servicesDescription:
    "Lima pilar layanan PT Berjaya Sukses Makmur: Kontraktor Elektrikal 6–20 kV & SLO, Panel/RMU/Trafo, Mekanikal Perpipaan & Hydrant, General Supplier Migas, serta Katalog 16 Our Product Fabrikasi & Karoseri.",
  portfolioTitle: "9 Klaster Proyek & 34 Rekam Pengalaman Kerja (2017–2026) | PT BSM",
  portfolioDescription:
    "9 klaster dokumentasi proyek dan daftar 34 pengalaman kerja PT Berjaya Sukses Makmur pada sektor hulu migas (Pertamina EP), industri manufaktur, rumah sakit, dan kawasan industri.",
  galleryTitle: "Galeri 25 Dokumentasi Proyek, FAT & Fabrikasi | PT Berjaya Sukses Makmur",
  galleryDescription:
    "25 foto dokumentasi lapangan PT Berjaya Sukses Makmur: gardu 13,8 kV, kubikel MV, instalasi rumah sakit, perpipaan migas, transmisi RIG Ramba Field, sistem hydrant, FAT, dan produk fabrikasi.",
  contactTitle: "Hubungi Kantor Palembang & Karawang | PT Berjaya Sukses Makmur",
  contactDescription:
    "Kontak resmi PT Berjaya Sukses Makmur untuk undangan tender, registrasi vendor, dan permintaan penawaran proyek elektrikal, mekanikal, sipil, serta pengadaan.",
} as const;

export const DEFAULT_SITE_BUNDLE: SiteBundle = {
  source: "fallback",
  identity: {
    name: COMPANY.name,
    shortName: COMPANY.shortCode,
    tagline: COMPANY.tagline,
    subTagline: COMPANY.subTagline,
    foundedYear: COMPANY.founded,
    foundedDate: COMPANY.foundedDate,
    focus: COMPANY.focus,
    summary:
      "PT Berjaya Sukses Makmur berdiri sejak tahun 2014 di Palembang sebagai perusahaan General Contractor & Supplier yang melayani kebutuhan konstruksi teknik, instalasi kelistrikan tegangan rendah hingga menengah, mekanikal-perpipaan, fabrikasi logam, serta pengadaan suku cadang bagi sektor migas, industri manufaktur, fasilitas kesehatan, swasta, dan instansi pemerintah.",
    operationalApproach:
      "Mengutamakan perencanaan, pelaksanaan, dan pengendalian proyek secara efektif serta efisien dengan kepatuhan ketat terhadap Keselamatan dan Kesehatan Kerja (K3), mutu teknis, serta ketepatan jadwal kerja.",
    strategicPartner:
      "Bekerja sama dengan PT Triguna Mandala (Jakarta) sebagai mitra pemasaran lokal wilayah Sumatera Selatan hingga Jambi untuk mempercepat dukungan suplai teknis.",
  },
  visionMission: VISION_MISSION,
  coreValues: CORE_VALUES,
  advantages: ADVANTAGES,
  legal: {
    deedEstablishment: "Akta Pendirian No. 33 — Tanggal 15 September 2014 (Notaris Juhaedi, SH.)",
    deedAmendment:
      "Akta Perubahan No. 24.- — Tanggal 09 Oktober 2020 (Notaris Bambang Ariawan, SH.)",
    nib: COMPANY.nib,
    taxStatus: "PKP & NPWP Perusahaan Terdaftar (verifikasi dokumen asli untuk prakualifikasi vendor)",
    kbliCodes: [...KBLI_CODES],
    certificates: CERTIFICATIONS,
  },
  clientsPartners: CLIENTS_PARTNERS,
  services: SERVICES,
  clusters: PROJECTS,
  experiences: EXPERIENCE_RECORDS,
  gallery: GALLERY,
  team: TEAM_CAPABILITIES,
  offices: OFFICES,
  testimonials: TESTIMONIALS,
  faqs: FAQ,
};
