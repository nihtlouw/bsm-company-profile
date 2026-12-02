import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  Factory,
  Flame,
  Hammer,
  Hospital,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  CATEGORY_LABEL,
  COMPANY,
  HOW_IT_WORKS,
  PROFILE_FILENAME,
  PROFILE_PDF,
  SECTOR_SOLUTIONS,
  type SiteBundle,
} from "@/lib/site-data";
import { cn, waLink } from "@/lib/utils";

const SECTOR_ICONS = {
  industri: Factory,
  migas: Flame,
  "gedung-rs": Hospital,
  fabrikasi: Hammer,
} as const;

export function HomePage({ bundle }: { bundle: SiteBundle }) {
  const [activeSectorId, setActiveSectorId] = useState<string>(SECTOR_SOLUTIONS[0].id);

  const activeSector =
    SECTOR_SOLUTIONS.find((s) => s.id === activeSectorId) ?? SECTOR_SOLUTIONS[0];

  const flagship =
    bundle.clusters.find((c) => c.id === "pendopo-13kv-substation") ?? bundle.clusters[0];
  const secondaryWins = bundle.clusters
    .filter((c) => c.id === "mv-network" || c.id === "water-injection-piping")
    .slice(0, 2);

  return (
    <SiteShell>
      {/* ACT 1: EXECUTIVE B2B PITCH HERO */}
      <section className="blueprint relative overflow-hidden border-b border-paper/10 pt-12 pb-16 text-on-navy md:pt-18 md:pb-24">
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2.5 border border-paper/18 bg-paper/6 px-3.5 py-1.5 text-[0.72rem] font-extrabold tracking-[0.14em] text-paper uppercase">
                <span className="size-2 bg-brand" />
                Mitra Kontraktor & Pengadaan B2B • Sejak {bundle.identity.foundedYear}
              </div>

              <h1 className="display mt-5 text-[clamp(2.15rem,4.7vw,3.65rem)] leading-[1.08] text-paper">
                Eksekusi Elektrikal 6–20 kV, Mekanikal Migas & Fabrikasi{" "}
                <span className="text-hero-accent">Siap Tender & Tepat Jadwal.</span>
              </h1>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-on-navy-muted md:text-[1.06rem]">
                Kami membantu pabrik manufaktur, lapangan hulu migas, dan pengelola fasilitas
                menuntaskan instalasi gardu & jaringan MV, perpipaan bertekanan, fabrikasi bengkel,
                hingga pengurusan SLO melalui tim bersertifikat di{" "}
                <strong className="font-semibold text-paper">Palembang</strong> &{" "}
                <strong className="font-semibold text-paper">Karawang</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/kontak">
                    <MessageCircle className="size-4" />
                    Konsultasi & Minta Penawaran
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg">
                  <Link to="/portofolio">
                    Telusuri Bukti Proyek
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>

              {/* Instant Qualification Strip */}
              <div className="mt-9 grid gap-3 border-t border-paper/14 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-paper uppercase">
                      Kualifikasi K3 Risiko Tinggi
                    </p>
                    <p className="mt-0.5 text-xs text-on-navy-muted">
                      e-CHSEMS Pertamina EP ({COMPANY.echsemsNo}) • Berlaku s.d. Des 2027
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold tracking-wide text-paper uppercase">
                      Tersertifikasi & Siap Prakualifikasi
                    </p>
                    <p className="mt-0.5 text-xs text-on-navy-muted">
                      ISO 9001 • 14001 • 45001, SIUJPTL, SKTTK & 21 Kode KBLI
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Flagship Composition */}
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
                      PT Pertamina EP • Konstruksi Gardu, Kubikel MV & Uji FAT
                    </p>
                  </div>
                  <span className="shrink-0 bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    MV 13,8 kV
                  </span>
                </div>
              </div>

              {/* Key Numbers Floating Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                <div className="border border-paper/16 bg-navy-deep px-3 py-3">
                  <p className="display text-2xl font-extrabold text-hero-accent tabular">34+</p>
                  <p className="mt-0.5 text-[0.68rem] font-bold text-on-navy-muted uppercase">
                    Kontrak Tercatat
                  </p>
                </div>
                <div className="border border-paper/16 bg-navy-deep px-3 py-3">
                  <p className="display text-2xl font-extrabold text-paper tabular">10,39 MVA</p>
                  <p className="mt-0.5 text-[0.68rem] font-bold text-on-navy-muted uppercase">
                    Rekor Upgrade & SLO
                  </p>
                </div>
                <div className="border border-paper/16 bg-navy-deep px-3 py-3">
                  <p className="display text-2xl font-extrabold text-paper tabular">2 Wilayah</p>
                  <p className="mt-0.5 text-[0.68rem] font-bold text-on-navy-muted uppercase">
                    Sumatera & Jawa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: TRUSTED CLIENT ROSTER RIBBON */}
      <section aria-label="Pemberi kerja terverifikasi" className="border-b border-line bg-paper py-6">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="shrink-0 text-xs font-extrabold tracking-[0.12em] text-muted uppercase">
              Dipercaya pada Proyek & Pengadaan:
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold text-navy md:text-[0.8rem]">
              <span>PT Pertamina EP (5 Field)</span>
              <span className="text-line-strong">•</span>
              <span>PHR Zona 1 Jambi</span>
              <span className="text-line-strong">•</span>
              <span>PT Yili Indonesia Dairy</span>
              <span className="text-line-strong">•</span>
              <span>PT Leighton Contractors</span>
              <span className="text-line-strong">•</span>
              <span>PT Motive Mulia</span>
              <span className="text-line-strong">•</span>
              <span>Kemenkumham</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 3: INTERACTIVE CLIENT-NEED SOLUTION SWITCHER (UNIQUE TO BERANDA!) */}
      <section className="bg-page py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Solusi Berbasis Kebutuhan Klien"
            title="Apa Tantangan Fasilitas yang Sedang Anda Siapkan?"
            description="Pilih sektor fasilitas Anda untuk melihat cakupan teknis, deliverables nyata, dan bukti pekerjaan relevan yang langsung siap kami tangani."
          />

          {/* Interactive Sector Tabs */}
          <div
            role="tablist"
            aria-label="Pilih sektor kebutuhan proyek"
            className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
          >
            {SECTOR_SOLUTIONS.map((sec) => {
              const active = sec.id === activeSector.id;
              const Icon = SECTOR_ICONS[sec.id];
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSectorId(sec.id)}
                  className={cn(
                    "flex items-center gap-3 border p-4 text-left transition-all",
                    active
                      ? "border-navy bg-navy text-paper shadow-card"
                      : "border-line-strong bg-paper text-navy hover:border-navy",
                  )}
                >
                  <Icon
                    className={cn("size-5 shrink-0", active ? "text-hero-accent" : "text-brand")}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-extrabold tracking-wide uppercase md:text-[0.8rem]">
                    {sec.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Solution Split Panel */}
          <div
            role="tabpanel"
            className="mt-6 grid overflow-hidden border border-line bg-paper shadow-lift lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-6 md:p-9 lg:col-span-7">
              <div>
                <span className="inline-block bg-page-warm px-3 py-1 text-[0.7rem] font-extrabold tracking-wider text-brand uppercase">
                  {activeSector.badge}
                </span>
                <h3 className="display mt-3.5 text-2xl leading-snug text-navy md:text-[1.75rem]">
                  {activeSector.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {activeSector.painPoint}
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {activeSector.deliverables.map((d) => (
                    <div
                      key={d}
                      className="flex items-start gap-2.5 border border-line bg-page-warm p-3 text-xs font-semibold text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <p className="text-[0.7rem] font-extrabold tracking-wider text-navy uppercase">
                  {activeSector.proofLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  {activeSector.proofText}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button asChild>
                    <a
                      href={`/kontak?scope=${encodeURIComponent(activeSector.rfqScope)}`}
                    >
                      <MessageCircle className="size-4" />
                      Minta Estimasi Sektor Ini
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/layanan/$slug" params={{ slug: activeSector.serviceSlug }}>
                      Spesifikasi Teknis Lengkap
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="relative min-h-[280px] bg-navy lg:col-span-5">
              <EnhancedPicture
                webp={activeSector.image}
                jpg={activeSector.fallbackImage}
                alt={activeSector.headline}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/70 to-transparent p-5 text-paper">
                <p className="text-[0.68rem] font-extrabold tracking-widest text-hero-accent uppercase">
                  Dokumentasi Asli BSM
                </p>
                <p className="mt-1 text-sm font-bold">{activeSector.label}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 4: ASYMMETRIC EDITORIAL SPOTLIGHT — 3 BUKTI EKSEKUSI UTAMA */}
      <section className="border-t border-line bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bukti Nyata di Lapangan"
            title="Tiga Sorotan Eksekusi Proyek Strategis"
            description="Bukan sekadar daftar layanan — berikut contoh nyata penyelesaian konstruksi gardu tegangan menengah, ekspansi daya pabrik, dan perpipaan migas."
            rightSlot={
              <Button asChild variant="outline">
                <Link to="/portofolio">
                  Buka Semua 34 Rekam Kontrak
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Primary Asymmetric Feature (7 cols) */}
            {flagship ? (
              <article className="group flex flex-col justify-between overflow-hidden border border-line bg-navy-deep text-on-navy shadow-card lg:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture
                    webp={flagship.image}
                    jpg={flagship.fallbackImage}
                    alt={flagship.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 bg-brand px-3 py-1 text-xs font-extrabold tracking-wider text-paper uppercase">
                    Studi Utama • {CATEGORY_LABEL[flagship.category]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="text-xs font-extrabold tracking-wider text-hero-accent uppercase">
                      {flagship.clientOrLocation} • {flagship.dateLabel}
                    </p>
                    <h3 className="display mt-2 text-2xl text-paper md:text-3xl">
                      <Link
                        to="/proyek/$id"
                        params={{ id: flagship.id }}
                        className="hover:text-hero-accent"
                      >
                        {flagship.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-on-navy-muted">
                      {flagship.result}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-paper/14 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {["Gardu 13,8 kV", "Kubikel MV", "Lulus FAT"].map((tag) => (
                        <span
                          key={tag}
                          className="border border-paper/20 bg-paper/8 px-2.5 py-1 text-[0.7rem] font-bold text-paper"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/proyek/$id"
                      params={{ id: flagship.id }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-hero-accent uppercase hover:underline"
                    >
                      Baca Studi Kasus <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}

            {/* Right Stacked Wins (5 cols) */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryWins.map((win) => (
                <article
                  key={win.id}
                  className="group flex flex-1 flex-col justify-between border border-line bg-page-warm p-6 shadow-card transition-colors hover:border-navy"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold text-brand uppercase">
                        {CATEGORY_LABEL[win.category]}
                      </span>
                      <span className="font-semibold text-muted tabular">{win.dateLabel}</span>
                    </div>
                    <h3 className="display mt-2 text-xl text-navy group-hover:text-brand">
                      <Link to="/proyek/$id" params={{ id: win.id }}>
                        {win.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">{win.result}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                    <span className="font-bold text-navy">{win.clientOrLocation}</span>
                    <Link
                      to="/proyek/$id"
                      params={{ id: win.id }}
                      className="inline-flex items-center gap-1 font-extrabold text-brand uppercase hover:underline"
                    >
                      Detail <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              ))}

              {/* Visual Proof Prompt to Galeri */}
              <Link
                to="/galeri"
                className="group flex items-center justify-between border border-navy bg-paper p-5 transition-colors hover:bg-navy hover:text-paper"
              >
                <div>
                  <p className="text-[0.7rem] font-extrabold tracking-wider text-brand uppercase group-hover:text-hero-accent">
                    Inspeksi Visual Tanpa Filter
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-navy group-hover:text-paper">
                    Lihat 25 Foto Lapangan, Ruang Panel & FAT →
                  </p>
                </div>
                <ArrowRight className="size-5 shrink-0 text-navy group-hover:text-paper" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 5: WHY CLIENTS CHOOSE BSM + 4-STEP EXECUTION WORKFLOW */}
      <section className="blueprint border-y border-paper/10 py-16 text-on-navy md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[2.5px] w-7 bg-brand" />
                <p className="eyebrow text-hero-accent">Keunggulan Kompetitif BSM</p>
              </div>
              <h2 className="display mt-2.5 text-[clamp(1.75rem,3.2vw,2.5rem)] text-paper">
                Mengapa Tim Engineering & Procurement Memilih Kami?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-navy-muted md:text-base">
                Kami memangkas risiko keterlambatan proyek melalui integrasi pengadaan material,
                fabrikasi bengkel, konstruksi lapangan berstandar K3 migas, hingga terbitnya izin
                operasi (SLO).
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {bundle.advantages.slice(0, 4).map((adv) => (
                  <div
                    key={adv.title}
                    className="border border-paper/14 bg-navy-deep/75 p-4"
                  >
                    <h3 className="text-sm font-extrabold text-paper">{adv.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-on-navy-muted">{adv.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button asChild variant="outline-light" size="sm">
                  <Link to="/profil-perusahaan">
                    <Building2 className="size-4" />
                    Cek Legalitas, KBLI & Sertifikat Vendor
                  </Link>
                </Button>
                <a
                  href={PROFILE_PDF}
                  download={PROFILE_FILENAME}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-hero-accent uppercase hover:underline"
                >
                  <Download className="size-3.5" />
                  Unduh Company Profile PDF
                </a>
              </div>
            </div>

            {/* 4-Step Execution Timeline */}
            <div className="border border-paper/16 bg-navy-deep p-6 md:p-8">
              <p className="text-xs font-extrabold tracking-[0.14em] text-hero-accent uppercase">
                Alur Kerja B2B yang Transparan
              </p>
              <h3 className="display mt-2 text-2xl text-paper">
                Dari Pengiriman BoQ hingga Serah Terima & SLO
              </h3>

              <ol className="mt-6 space-y-5">
                {HOW_IT_WORKS.map((w) => (
                  <li key={w.step} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center bg-brand text-sm font-extrabold text-paper tabular">
                      {w.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-extrabold text-paper">{w.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-on-navy-muted">{w.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 6: REGIONAL FAST-TRACK DISPATCH (SUMATERA VS JAWA) */}
      <section id="contact" className="bg-page-warm py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Mulai Diskusi Proyek Anda"
            title="Pilih Kantor Koordinasi Terdekat dengan Lokasi Proyek"
            description="Tim estimasi dan engineering kami di Sumatera Selatan dan Jawa Barat siap merespons undangan tender, jadwal survei lokasi, maupun permintaan harga material."
          />

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {bundle.offices.map((office) => {
              const isHq = office.officeType === "head_office";
              return (
                <div
                  key={office.id}
                  className="flex flex-col justify-between border border-line bg-paper p-6 shadow-card md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase",
                          isHq ? "bg-navy" : "bg-brand",
                        )}
                      >
                        {office.role}
                      </span>
                      <span className="text-xs font-bold text-muted">
                        {isHq ? "Sumatera & Hulu Migas" : "Jawa Barat, Cikarang & Jakarta"}
                      </span>
                    </div>

                    <h3 className="display mt-3 text-2xl text-navy">Kantor {office.city}</h3>
                    <p className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{office.line}</span>
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-bold text-ink">
                      {office.phone && office.phoneNumber ? (
                        <a
                          href={`tel:+${office.phoneNumber}`}
                          className="inline-flex items-center gap-1.5 tabular hover:text-brand"
                        >
                          <Phone className="size-3.5 text-brand" />
                          {office.phone}
                        </a>
                      ) : null}
                      {office.email ? (
                        <a href={`mailto:${office.email}`} className="hover:text-brand">
                          {office.email}
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild size="sm">
                      <a
                        href={`/kontak?region=${isHq ? "hq" : "branch"}`}
                      >
                        Kirim RFQ ke {office.city}
                      </a>
                    </Button>
                    <Button asChild variant="wa" size="sm">
                      <a
                        href={waLink(
                          `Halo PT Berjaya Sukses Makmur (${office.city}), saya ingin berkonsultasi mengenai rencana proyek / pengadaan.`,
                          office.whatsappNumber,
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="size-3.5" />
                        WhatsApp Cepat
                      </a>
                    </Button>
                    <Button asChild variant="ghost" size="sm">
                      <a href={office.mapsUrl} target="_blank" rel="noreferrer">
                        Peta <ExternalLink className="size-3.5" />
                      </a>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
