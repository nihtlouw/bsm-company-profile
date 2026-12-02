import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SiteShell } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/cta";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  ABOUT_FACTS,
  CATEGORY_LABEL,
  COMPANY,
  COMPANY_CHAPTERS,
  FOREWORD_PARAGRAPHS,
  GALLERY_CATEGORY_LABEL,
  HOW_IT_WORKS,
  OUR_PRODUCT_SHOWCASE,
  PARTNERSHIP_SUPPORT_NOTE,
  PROFILE_FILENAME,
  PROFILE_PDF,
  STATS,
  type SiteBundle,
} from "@/lib/site-data";
import { waLink } from "@/lib/utils";

export function HomePage({ bundle }: { bundle: SiteBundle }) {
  const primaryPillars = bundle.services.slice(0, 5);
  const featuredClusters = bundle.clusters.filter((c) => c.isFeatured).slice(0, 6);
  const recentExperiences = bundle.experiences.slice(0, 6);
  const featuredGallery = bundle.gallery.slice(0, 6);

  return (
    <SiteShell>
      {/* SECTION 1: OPSI A NAVY INDUSTRIAL EPC HERO */}
      <section className="blueprint relative overflow-hidden border-b border-paper/10 pt-12 pb-16 text-on-navy md:pt-18 md:pb-24">
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2.5 border border-paper/18 bg-paper/6 px-3.5 py-1.5 text-[0.72rem] font-extrabold tracking-[0.14em] text-paper uppercase">
                <span className="size-2 bg-brand" />
                General Contractor & Supplier • Sejak {bundle.identity.foundedYear}
              </div>

              <h1 className="display mt-5 text-[clamp(2.15rem,4.7vw,3.65rem)] leading-[1.08] text-paper">
                Solusi Elektrikal, Mekanikal, Sipil & Pengadaan untuk{" "}
                <span className="text-hero-accent">Industri & Migas.</span>
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-on-navy-muted md:text-[1.06rem]">
                {bundle.identity.name} menangani konstruksi jaringan listrik 6–20 kV & SLO, gardu
                panel/trafo, perpipaan lapangan migas, sistem hydrant, fabrikasi logam, hingga
                suplai suku cadang operasional dengan dukungan kantor di{" "}
                <strong className="font-semibold text-paper">Palembang</strong> dan{" "}
                <strong className="font-semibold text-paper">Karawang</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/kontak">
                    <MessageCircle className="size-4" />
                    Ajukan Penawaran / RFQ
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg">
                  <Link to="/portofolio">
                    Lihat 34+ Rekam Proyek
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="text-on-navy-muted hover:bg-paper/10 hover:text-paper">
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Profil PDF
                  </a>
                </Button>
              </div>

              {/* HSE & ISO Trust Badges */}
              <div className="mt-9 grid gap-3 border-t border-paper/14 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-paper uppercase">
                      Lulus e-CHSEMS Pertamina EP
                    </p>
                    <p className="mt-0.5 text-xs text-on-navy-muted">
                      No. {COMPANY.echsemsNo} • Kategori Risiko Sedang & Tinggi (s.d. Des 2027)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-paper uppercase">
                      Standar Manajemen Terintegrasi
                    </p>
                    <p className="mt-0.5 text-xs text-on-navy-muted">
                      ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018 & Personel SKTTK
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Visual Showcase */}
            <div className="relative">
              <div className="overflow-hidden border border-paper/20 bg-navy-deep shadow-lift">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <EnhancedPicture
                    webp="/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp"
                    jpg="/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg"
                    alt="Upgrading Gardu Listrik 13,8 kV PT Pertamina EP Pendopo Field oleh PT Berjaya Sukses Makmur"
                    width={1920}
                    height={1080}
                    priority
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-paper/12 bg-navy-deep px-4 py-3 text-xs">
                  <div>
                    <p className="font-bold text-paper">
                      Upgrading Gardu Listrik 13,8 kV — Pendopo Field
                    </p>
                    <p className="text-[0.7rem] text-on-navy-muted">
                      PT Pertamina EP Pendopo Field • Gardu Distribusi & Kubikel MV
                    </p>
                  </div>
                  <span className="shrink-0 bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    MV 13,8 kV
                  </span>
                </div>
              </div>

              {/* Secondary inset card */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="overflow-hidden border border-paper/16 bg-navy-deep">
                  <div className="aspect-[16/10] overflow-hidden">
                    <EnhancedPicture
                      webp="/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp"
                      jpg="/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg"
                      alt="Instalasi Panel & Kubikel Medium Voltage Switchgear"
                      width={960}
                      height={633}
                    />
                  </div>
                  <p className="px-3 py-2 text-[0.7rem] font-bold text-paper">
                    Switchgear & Kubikel MV
                  </p>
                </div>
                <div className="overflow-hidden border border-paper/16 bg-navy-deep">
                  <div className="aspect-[16/10] overflow-hidden">
                    <EnhancedPicture
                      webp="/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp"
                      jpg="/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg"
                      alt="Inspeksi Panel Kontrol & Heater Treater Migas"
                      width={960}
                      height={540}
                    />
                  </div>
                  <p className="px-3 py-2 text-[0.7rem] font-bold text-paper">
                    Panel Kontrol & Heater Treater FAT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: METRICS STRIP (CLEAN WHITE) */}
      <section aria-label="Ringkasan capaian perusahaan" className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STATS.map((item) => (
            <div key={item.label} className="px-6 py-7 md:px-8">
              <p className="display text-4xl font-extrabold text-navy tabular">{item.value}</p>
              <p className="mt-1.5 text-sm font-extrabold text-ink">{item.label}</p>
              <p className="mt-0.5 text-xs text-muted">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2B: RINGKASAN EKSEKUTIF COMPANY PROFILE (BAB 01–07 DAFTAR ISI) */}
      <section id="ringkasan-profil" className="border-b border-line bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Company Profile Edisi 2026 • Bab 01–07"
            title="Kata Pengantar, Profil, Visi Misi, Nilai AKHLAK & Legalitas Korporasi"
            description="Rangkuman eksekutif seluruh bab utama buku Company Profile PT Berjaya Sukses Makmur untuk memudahkan evaluasi awal oleh tim pengadaan, engineering, dan pemberi kerja."
            rightSlot={
              <div className="flex flex-wrap gap-2.5">
                <Button asChild variant="outline" size="sm">
                  <Link to="/profil-perusahaan">
                    Profil & Legalitas Lengkap
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Buku Profil PDF (10 Hal.)
                  </a>
                </Button>
              </div>
            }
          />

          {/* Bab 01: Interactive 10-Chapter Daftar Isi Strip */}
          <div className="mt-8 border border-line bg-page p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
              <p className="text-xs font-extrabold tracking-[0.14em] text-navy uppercase">
                Bab 01 • Indeks 10 Bab Resmi Company Profile
              </p>
              <span className="text-xs text-muted">
                Klik bab untuk menelusuri bagian terkait secara langsung
              </span>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {COMPANY_CHAPTERS.map((chap) => (
                <a
                  key={chap.code}
                  href={chap.href}
                  className="group flex items-start gap-2.5 border border-line bg-paper p-3 transition-colors hover:border-brand"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center bg-navy text-[0.68rem] font-extrabold text-paper tabular group-hover:bg-brand">
                    {chap.code}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-navy group-hover:text-brand">
                      {chap.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[0.68rem] leading-snug text-muted">
                      {chap.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Bab 02-03 (Kata Pengantar & Profil) + Bab 06-07 (Data & Dokumen Perusahaan) */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="border border-line bg-page-warm p-6 shadow-card md:p-8">
              <span className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 02 & 03 • Kata Pengantar & Profil Perusahaan
              </span>
              <h3 className="display mt-2 text-2xl text-navy">
                Komitmen Manajemen Konstruksi, K3 & Kemitraan Terintegrasi
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                <p>{FOREWORD_PARAGRAPHS[0]}</p>
                <p>{FOREWORD_PARAGRAPHS[2]}</p>
                <p>{bundle.identity.summary}</p>
              </div>
              <div className="mt-5 border-l-4 border-brand bg-paper p-4 text-xs leading-relaxed text-ink">
                <strong className="font-extrabold text-navy">
                  Sinergi Prinsipal & Dukungan Workshop:{" "}
                </strong>
                {PARTNERSHIP_SUPPORT_NOTE}
              </div>
            </div>

            <div className="border border-line bg-page p-6 shadow-card md:p-8">
              <span className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 06 & 07 • Data & Dokumen Perusahaan
              </span>
              <h3 className="display mt-2 text-2xl text-navy">
                Identitas Badan Hukum & Kualifikasi K3
              </h3>
              <dl className="mt-4 divide-y divide-line">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="py-2.5">
                    <dt className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-extrabold text-ink md:text-sm">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018", "SIUJPTL / IUJPTL", "4 SKTTK APEI"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="border border-line-strong bg-paper px-2.5 py-1 text-[0.68rem] font-extrabold text-navy"
                    >
                      {badge}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Bab 04 (Visi & Misi) + Bab 05 (Nilai Perusahaan AKHLAK) */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="blueprint flex flex-col justify-between p-7 text-on-navy shadow-card md:p-8">
              <div>
                <span className="inline-block bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-widest text-paper uppercase">
                  Bab 04 • Visi Perusahaan
                </span>
                <p className="display-quote mt-4 text-lg text-paper md:text-xl">
                  “{bundle.visionMission.vision}”
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-paper/15 pt-4 text-xs leading-relaxed text-on-navy-muted md:text-sm">
                  {bundle.visionMission.missions.map((mission, idx) => (
                    <li key={mission} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-extrabold text-hero-accent tabular">
                        0{idx + 1}.
                      </span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 border-t border-paper/15 pt-4">
                <p className="text-[0.68rem] font-extrabold tracking-wider text-hero-accent uppercase">
                  Prinsip Operasional
                </p>
                <p className="mt-1 text-xs font-semibold text-paper md:text-sm">
                  {bundle.visionMission.workPrinciple}
                </p>
              </div>
            </div>

            <div className="border border-line bg-paper p-7 shadow-card md:p-8">
              <span className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 05 • Nilai Inti Perusahaan
              </span>
              <h3 className="display mt-2 text-2xl text-navy">
                Budaya Kerja AKHLAK, Profesionalitas & Disiplin
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {bundle.coreValues.map((val) => (
                  <div key={val.name} className="border border-line bg-page-warm p-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 shrink-0 items-center justify-center bg-brand text-xs font-extrabold text-paper">
                        {val.code}
                      </span>
                      <p className="text-sm font-extrabold text-navy">{val.name}</p>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 5 PILAR LAYANAN TERINTEGRASI */}
      <section className="bg-page py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bidang Usaha & Kapabilitas"
            title="Lima Pilar Layanan Konstruksi, Fabrikasi & Pengadaan"
            description="Dirancang untuk memenuhi kebutuhan proyek hulu migas, pabrik manufaktur, kawasan industri, hingga fasilitas layanan kesehatan secara menyeluruh."
            rightSlot={
              <Button asChild variant="outline">
                <Link to="/layanan">
                  Lihat Semua Layanan
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {primaryPillars.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden border border-line bg-card shadow-card transition-shadow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture
                    webp={service.image}
                    jpg={service.fallbackImage}
                    alt={service.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-xs font-extrabold tracking-wider text-paper tabular">
                    PILAR {service.pillarCode}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold leading-snug text-navy group-hover:text-brand">
                    <Link to="/layanan/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-soft">
                    {service.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <Link
                      to="/layanan/$slug"
                      params={{ slug: service.slug }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-navy uppercase hover:text-brand"
                    >
                      Rincian Teknis Layanan
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {/* Specialist Support Card */}
            <div className="blueprint flex flex-col justify-between p-6 text-on-navy shadow-card">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                  <Wrench className="size-3.5" /> Layanan Spesialis
                </span>
                <h3 className="display mt-4 text-2xl text-paper">
                  FAT, Commissioning, Proteksi & Pemeliharaan
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-on-navy-muted">
                  Mendukung Factory Acceptance Test (FAT) panel MV/valve/heater treater, treatment
                  oil trafo, normalisasi SKTM, hingga pemasangan proteksi Auto Recloser.
                </p>
                <div className="mt-5 space-y-2 border-t border-paper/14 pt-4 text-xs">
                  <Link
                    to="/layanan/$slug"
                    params={{ slug: "commissioning" }}
                    className="flex items-center justify-between py-1 font-bold text-paper hover:text-brand-soft"
                  >
                    <span>→ FAT, Pengujian & Pemeliharaan</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <Link
                    to="/layanan/$slug"
                    params={{ slug: "grounding" }}
                    className="flex items-center justify-between py-1 font-bold text-paper hover:text-brand-soft"
                  >
                    <span>→ Proteksi Jaringan & Grounding</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>

              <Button asChild className="mt-6 w-full">
                <Link to="/kontak">Konsultasikan Kebutuhan Teknis</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE BSM & VERIFIED CLIENT ECOSYSTEM */}
      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Mengapa PT Berjaya Sukses Makmur"
                title="Standar Keselamatan Migas, Ketepatan Spesifikasi & Eksekusi Terukur"
                description={bundle.identity.operationalApproach}
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {bundle.advantages.map((adv, idx) => (
                  <div
                    key={adv.title}
                    className="border border-line bg-page-warm p-5 transition-colors hover:border-navy/40"
                  >
                    <span className="text-xs font-extrabold tracking-widest text-brand tabular">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-navy">{adv.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">{adv.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Clients & Ecosystem Box */}
            <div className="border border-line bg-page p-6 md:p-8">
              <div className="flex items-center gap-2.5">
                <Building2 className="size-5 text-brand" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-navy">
                  Rekam Jejak Pemberi Kerja & Kemitraan
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Disajikan secara transparan berdasarkan rekam kontrak proyek terverifikasi
                (2017–2026) serta daftar relasi korporasi dan kemitraan pemasaran resmi perusahaan.
              </p>

              <div className="mt-6">
                <p className="text-[0.7rem] font-extrabold tracking-[0.12em] text-navy uppercase">
                  Tercatat pada Tabel Pengalaman Proyek (2017–2026)
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {bundle.clientsPartners.verifiedFromExperienceTable.map((c) => (
                    <span
                      key={c}
                      className="border border-line-strong bg-paper px-3 py-1.5 text-xs font-bold text-ink"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[0.7rem] font-extrabold tracking-[0.12em] text-muted uppercase">
                  Entitas & Mitra Pemasaran Tercantum di Buku Profil
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {bundle.clientsPartners.listedInProfileBook.map((p) => (
                    <span
                      key={p}
                      className="border border-line bg-paper/75 px-2.5 py-1 text-xs font-semibold text-ink-soft"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <Link
                  to="/profil-perusahaan"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-brand uppercase hover:underline"
                >
                  Lihat Legalitas, NIB, 21 KBLI & Sertifikat Lengkap
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PORTFOLIO CLUSTERS & RECENT CONTRACTS */}
      <section className="border-y border-line bg-page-warm py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Portofolio & Bukti Lapangan"
            title="Dokumentasi Proyek Utama & Kontrak Terbaru"
            description="Rangkuman klaster dokumentasi lapangan beserta cuplikan kontrak kerja terbaru hingga tahun 2026."
            rightSlot={
              <Button asChild>
                <Link to="/portofolio">
                  Buka 34 Riwayat Pekerjaan
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
          />

          {/* Sector Quick Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-extrabold tracking-wider text-muted uppercase">
              Fokus Sektor:
            </span>
            {(
              [
                ["migas-energi", "Migas & Energi"],
                ["industri-jaringan", "Industri & Jaringan MV"],
                ["rumah-sakit", "Fasilitas Kesehatan"],
                ["perumahan-gedung", "Perumahan & Kawasan"],
              ] as const
            ).map(([code, label]) => (
              <Link
                key={code}
                to="/portofolio"
                className="border border-line-strong bg-paper px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:border-brand hover:text-brand"
              >
                {label} →
              </Link>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredClusters.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden border border-line bg-paper shadow-card transition-shadow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture
                    webp={project.image}
                    jpg={project.fallbackImage}
                    alt={project.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-bold tracking-wider text-paper uppercase">
                    {CATEGORY_LABEL[project.category]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold text-brand">{project.clientOrLocation}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-navy group-hover:text-brand">
                    <Link to="/proyek/$id" params={{ id: project.id }}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                    {project.background}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs">
                    <span className="font-semibold text-muted tabular">{project.dateLabel}</span>
                    <Link
                      to="/proyek/$id"
                      params={{ id: project.id }}
                      className="inline-flex items-center gap-1 font-extrabold text-navy hover:text-brand"
                    >
                      Studi Proyek <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Recent Contracts Preview Strip */}
          <div className="mt-10 border border-line bg-paper p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div>
                <p className="text-xs font-extrabold tracking-wider text-brand uppercase">
                  Rekam Kontrak Terkini (2024–2026)
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-navy">
                  Cuplikan Daftar Pengalaman Kerja Tercatat
                </h3>
              </div>
              <Link
                to="/portofolio"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-navy uppercase hover:text-brand"
              >
                Cari & Filter Semua 34 Proyek <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-line">
              {recentExperiences.map((exp) => (
                <div
                  key={exp.id}
                  className="grid gap-2 py-3.5 text-sm md:grid-cols-[110px_1fr_210px] md:items-center md:gap-4"
                >
                  <span className="text-xs font-bold text-muted tabular">{exp.dateLabel}</span>
                  <span className="font-semibold text-ink">{exp.title}</span>
                  <span className="text-xs font-extrabold text-navy md:text-right">
                    {exp.clientOrLocation}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5B: BAB 09 OUR PRODUCT — 16 PRODUK FABRIKASI & KAROSERI */}
      <section className="border-b border-line bg-page py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bab 09 • Our Product (Katalog Bengkel)"
            title="16 Produk Fabrikasi Logam, Tangki Industri, Mesin Pabrik & Karoseri"
            description="Selain layanan kontraktor lapangan, bengkel fabrikasi PT Berjaya Sukses Makmur memproduksi tangki kapasitas 7.000–10.000 L, karoseri armada, komponen pabrik kelapa sawit, rekondisi bucket alat berat, hingga cetakan U-Ditch."
            rightSlot={
              <Button asChild variant="outline">
                <a href="/layanan#our-product">
                  Lihat Katalog 16 Produk
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_PRODUCT_SHOWCASE.map((prod) => (
              <article
                key={prod.name}
                className="group flex flex-col overflow-hidden border border-line bg-paper shadow-card transition-shadow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture
                    webp={prod.image}
                    jpg={prod.fallbackImage}
                    alt={prod.name}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {prod.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-extrabold text-navy">{prod.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{prod.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: GALLERY & FABRICATION PREVIEW */}
      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bab 10 • Dokumentasi Pekerjaan & FAT"
            title="Bukti Visual Lapangan, Transmisi RIG, FAT & Produk Fabrikasi"
            description="Seluruh foto merupakan dokumentasi asli dari Company Profile PT Berjaya Sukses Makmur yang telah ditingkatkan kejernihannya."
            rightSlot={
              <Button asChild variant="outline">
                <Link to="/galeri">
                  Buka Galeri {bundle.gallery.length} Foto
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGallery.map((item) => (
              <Link
                key={item.id}
                to="/galeri"
                className="group relative overflow-hidden border border-line bg-navy"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <EnhancedPicture
                    webp={item.image}
                    jpg={item.fallbackImage}
                    alt={item.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-line bg-paper p-4">
                  <div className="flex items-center justify-between gap-2 text-[0.68rem] font-bold tracking-wider text-brand uppercase">
                    <span>{GALLERY_CATEGORY_LABEL[item.category]}</span>
                    <span>Lihat Detail →</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-navy">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WORKFLOW & FAQ */}
      <section className="border-t border-line bg-page py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Alur Koordinasi Proyek"
            title="Tahapan Kerja dari RFQ hingga Serah Terima"
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((w) => (
              <div key={w.step} className="border border-line bg-paper p-6 shadow-card">
                <span className="display text-3xl font-extrabold text-brand tabular">{w.step}</span>
                <h3 className="mt-3 text-base font-extrabold text-navy">{w.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{w.body}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-brand">Pertanyaan Umum (FAQ)</p>
              <h2 className="display mt-2.5 text-2xl text-navy md:text-3xl">
                Informasi Prakualifikasi, Lingkup Teknis & Wilayah Kerja
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Jawaban ringkas bagi tim procurement, project engineer, dan pemilik fasilitas
                sebelum mengirimkan dokumen undangan tender atau RFQ.
              </p>
            </div>

            <div className="divide-y divide-line border border-line bg-paper shadow-card">
              {bundle.faqs.map((item) => (
                <details key={item.id} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-navy">
                    <span>{item.q}</span>
                    <ChevronDown
                      className="size-4 shrink-0 text-brand transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: DUAL OFFICE CONTACTS & FINAL CTA */}
      <section id="contact" className="border-t border-line bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Kantor Operasional Resmi"
            title="Hubungi Kantor Pusat Palembang & Cabang Karawang"
            description="Siap melayani koordinasi tender, peninjauan lokasi proyek, dan pengadaan barang untuk wilayah Sumatera maupun Jawa."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {bundle.offices.map((office) => (
              <div
                key={office.id}
                className="flex flex-col justify-between border border-line bg-page-warm p-6 shadow-card md:p-8"
              >
                <div>
                  <span className="inline-block bg-navy px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {office.role}
                  </span>
                  <h3 className="display mt-3 text-2xl text-navy">{office.city}</h3>
                  <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{office.line}</span>
                  </p>
                  <p className="mt-3 text-xs text-muted">{office.notes}</p>

                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                    {office.phone && office.phoneNumber ? (
                      <a
                        href={`tel:+${office.phoneNumber}`}
                        className="flex items-center gap-2.5 font-bold text-ink tabular hover:text-brand"
                      >
                        <Phone className="size-4 text-brand" aria-hidden="true" />
                        Telepon Kantor: {office.phone}
                      </a>
                    ) : null}
                    <a
                      href={waLink(
                        `Halo PT Berjaya Sukses Makmur (${office.city}), saya ingin mendiskusikan kebutuhan proyek / pengadaan.`,
                        office.whatsappNumber,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 font-bold text-ink tabular hover:text-wa"
                    >
                      <MessageCircle className="size-4 text-wa" aria-hidden="true" />
                      WhatsApp Proyek: {office.whatsappDisplay}
                    </a>
                    {office.email ? (
                      <a
                        href={`mailto:${office.email}`}
                        className="flex items-center gap-2.5 font-bold text-ink hover:text-brand"
                      >
                        <Mail className="size-4 text-brand" aria-hidden="true" />
                        {office.email}
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 pt-2">
                  <Button asChild size="sm">
                    <Link to="/kontak">Kirim Brief RFQ</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={office.mapsUrl} target="_blank" rel="noreferrer">
                      Google Maps <ExternalLink className="size-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Siap Mengundang PT Berjaya Sukses Makmur untuk Tender atau Kebutuhan Proyek Anda?"
        note="Kirimkan spesifikasi singkat, lokasi fasilitas, atau daftar material melalui halaman Kontak untuk ditindaklanjuti oleh tim engineering dan pengadaan kami."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Buka Formulir RFQ & Kontak
          </Link>
        </Button>
        <Button asChild variant="outline-light" size="lg">
          <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
            <Download className="size-4" />
            Unduh Ringkasan PDF
          </a>
        </Button>
      </CtaBand>
    </SiteShell>
  );
}
