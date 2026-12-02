import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FileCheck2,
  Handshake,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/site/chrome";
import { SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  ABOUT_FACTS,
  KBLI_GROUPS,
  PARTNERSHIP_SUPPORT_NOTE,
  PROFILE_FILENAME,
  PROFILE_HERO_LEAD,
  PROFILE_PAGES,
  PROFILE_PDF,
  type SiteBundle,
} from "@/lib/site-data";

export function ProfilePage({ bundle }: { bundle: SiteBundle }) {
  return (
    <SiteShell>
      {/* DISTINCT CORPORATE DOSSIER HEADER */}
      <section className="border-b border-line bg-page-warm pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-muted"
          >
            <Link to="/" className="hover:text-navy">
              Beranda
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="font-bold text-navy">Tentang Kami & Legalitas</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow text-brand">Dossier Kredensial & Prakualifikasi Vendor</p>
              <h1 className="display mt-2.5 text-[clamp(2rem,4.3vw,3.25rem)] text-navy">
                Profil Korporasi, Sertifikasi K3 & Legalitas PT Berjaya Sukses Makmur
              </h1>
              <p className="mt-3.5 text-sm leading-relaxed text-ink-soft md:text-base">
                {PROFILE_HERO_LEAD}
              </p>
            </div>

            <div className="flex flex-col gap-3 border border-line bg-paper p-5 shadow-card">
              <p className="text-xs font-extrabold tracking-wider text-navy uppercase">
                Butuh Lampiran Registrasi Vendor / CIVD?
              </p>
              <p className="text-xs leading-relaxed text-ink-soft">
                Unduh Company Profile resmi 2026 atau hubungi tim admin tender untuk paket salinan
                Akta, SK AHU, NIB, SPPKP, ISO & e-CHSEMS.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button asChild size="sm">
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Unduh Company Profile PDF
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={`/kontak?intent=${encodeURIComponent("Undangan Tender / Prakualifikasi Vendor")}`}
                  >
                    Minta Dokumen Vendor
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Jump Anchor Bar */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-5 text-xs font-extrabold uppercase">
            {[
              ["#identitas", "Identitas & Visi-Misi"],
              ["#sertifikasi", "Sertifikasi ISO & e-CHSEMS"],
              ["#legalitas-kbli", "Akta, NIB & 21 KBLI"],
              ["#tim-kompetensi", "Kompetensi Tim"],
              ["#unduh-pdf", "Buku Profil PDF"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="border border-line-strong bg-paper px-3.5 py-1.5 text-navy transition-colors hover:border-brand hover:text-brand"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: CONCISE CORPORATE STORY, VISION-MISSION & CULTURE STRIP */}
      <section id="identitas" className="scroll-mt-24 bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Concise 2-Paragraph Story + Partnership */}
            <div className="lg:col-span-6">
              <p className="eyebrow text-brand">Jati Diri & Pendekatan Kerja</p>
              <h2 className="display mt-2 text-2xl text-navy md:text-3xl">
                Tumbuh Bersama Sektor Energi, Manufaktur & Infrastruktur Sejak 2014
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft md:text-[0.96rem]">
                <p>{bundle.identity.summary}</p>
                <p>{bundle.identity.operationalApproach}</p>
              </div>

              <div className="mt-6 flex items-start gap-3 border-l-4 border-brand bg-page-warm p-4 text-xs leading-relaxed text-ink md:text-sm">
                <Handshake className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <p>
                  <strong className="font-extrabold text-navy">
                    Sinergi Prinsipal (PT Triguna Mandala):{" "}
                  </strong>
                  {PARTNERSHIP_SUPPORT_NOTE}
                </p>
              </div>
            </div>

            {/* Compact Vision + 4 Missions Box */}
            <div className="blueprint flex flex-col justify-between p-7 text-on-navy shadow-card md:p-8 lg:col-span-6">
              <div>
                <span className="inline-block bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-widest text-paper uppercase">
                  Visi Perusahaan
                </span>
                <p className="display-quote mt-4 text-lg text-paper md:text-xl">
                  “{bundle.visionMission.vision}”
                </p>

                <p className="mt-6 text-[0.7rem] font-extrabold tracking-widest text-hero-accent uppercase">
                  Empat Fokus Misi
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-on-navy-muted md:text-sm">
                  {bundle.visionMission.missions.map((m, idx) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="font-extrabold text-hero-accent tabular">0{idx + 1}.</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-paper/14 pt-4 text-xs font-semibold text-paper">
                Prinsip Eksekusi: {bundle.visionMission.workPrinciple}
              </p>
            </div>
          </div>

          {/* Sleek Compact Culture Ribbon (Instead of 8 Giant Cards!) */}
          <div className="mt-10 border border-line bg-page p-5 md:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <p className="text-[0.7rem] font-extrabold tracking-widest text-brand uppercase">
                  Budaya & Etika Kerja Tim
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-navy">
                  Nilai Inti AKHLAK, Profesionalitas & Disiplin Tepat Waktu
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {bundle.coreValues.map((v) => (
                  <span
                    key={v.name}
                    title={v.desc}
                    className="inline-flex items-center gap-1.5 border border-line-strong bg-paper px-3 py-1.5 text-xs font-bold text-navy"
                  >
                    <span className="font-extrabold text-brand">{v.code}</span>
                    <span>{v.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SERTIFIKAT HSE & MANAJEMEN */}
      <section
        id="sertifikasi"
        className="scroll-mt-24 border-y border-line bg-page py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Kepatuhan K3LL, Mutu & Izin Teknis"
            title="Sertifikasi e-CHSEMS Hulu Migas, Sistem ISO & Izin Ketenagalistrikan"
            description="Kualifikasi resmi perusahaan untuk pekerjaan berisiko sedang hingga tinggi di sektor migas dan kawasan industri."
          />

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bundle.legal.certificates.map((cert) => (
              <article
                key={cert.code}
                className="flex flex-col justify-between border border-line bg-paper p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-navy px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                      {cert.code}
                    </span>
                    {cert.code === "e-CHSEMS" ? (
                      <ShieldCheck className="size-5 text-brand" aria-hidden="true" />
                    ) : (
                      <Award className="size-5 text-navy" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-navy">{cert.name}</h3>
                  <p className="mt-1 text-xs font-bold text-brand">{cert.meta}</p>
                  <p className="mt-3 text-xs leading-relaxed text-ink-soft">{cert.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: DATA BADAN HUKUM & COLLAPSIBLE 21 KBLI ACCORDION */}
      <section id="legalitas-kbli" className="scroll-mt-24 bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Corporate Registry Table (5 cols) */}
            <div className="border border-line bg-page-warm p-6 shadow-card md:p-8 lg:col-span-5">
              <p className="eyebrow text-brand">Administrasi Badan Usaha</p>
              <h2 className="display mt-2 text-2xl text-navy">Data Akta, NIB & Perpajakan</h2>
              <dl className="mt-5 divide-y divide-line">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3">
                    <dt className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-extrabold text-ink md:text-sm">
                      {fact.value}
                    </dd>
                  </div>
                ))}
                <div className="py-3">
                  <dt className="text-[0.68rem] font-bold tracking-wider text-muted uppercase">
                    Status Perpajakan
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink">
                    {bundle.legal.taxStatus}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Clean Collapsible 21 KBLI Accordion + Ecosystem (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="size-5 text-brand" aria-hidden="true" />
                <div>
                  <h2 className="display text-2xl text-navy">
                    Cakupan 21 Kode KBLI pada NIB ({bundle.legal.nib})
                  </h2>
                  <p className="text-xs text-muted">
                    Klik kelompok bidang usaha untuk memeriksa kecocokan kode KBLI dengan paket
                    pengadaan Anda.
                  </p>
                </div>
              </div>

              <div className="mt-5 divide-y divide-line border border-line bg-page shadow-card">
                {KBLI_GROUPS.map((group, idx) => (
                  <details key={group.title} open={idx === 0} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-extrabold text-navy">{group.title}</h3>
                        <p className="mt-0.5 text-xs text-ink-soft">{group.subtitle}</p>
                      </div>
                      <ChevronDown
                        className="size-4 shrink-0 text-brand transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3.5">
                      {group.codes.map((code) => (
                        <span
                          key={code}
                          className="border border-line-strong bg-paper px-2.5 py-1 text-xs font-extrabold text-navy tabular"
                        >
                          KBLI {code}
                        </span>
                      ))}
                    </div>
                  </details>
                ))}
              </div>

              {/* Verified Clients vs Ecosystem */}
              <div className="mt-6 border border-line bg-paper p-5">
                <p className="text-[0.7rem] font-extrabold tracking-wider text-navy uppercase">
                  Pemberi Kerja Tercatat pada Kontrak (2017–2026)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {bundle.clientsPartners.verifiedFromExperienceTable.map((c) => (
                    <span
                      key={c}
                      className="border border-line bg-page px-2.5 py-1 text-xs font-bold text-ink"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DIVISI & KOMPETENSI TIM */}
      <section
        id="tim-kompetensi"
        className="scroll-mt-24 border-t border-line bg-page-warm py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Sumber Daya Manusia & Kompetensi"
            title="Dukungan Tenaga Teknik Bersertifikat & Pelaksana K3"
            description="Sesuai perlindungan privasi personel, sertifikat kompetensi individu (SKTTK/K3) disampaikan khusus dalam bundel dokumen prakualifikasi resmi."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {bundle.team.map((div) => (
              <div key={div.id} className="border border-line bg-paper p-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <Users className="size-4 text-brand" aria-hidden="true" />
                  <span className="text-xs font-extrabold tracking-wider text-brand uppercase">
                    {div.category}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-extrabold text-navy">{div.name}</h3>
                <p className="mt-1 text-xs font-bold text-ink">{div.role}</p>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
                  {div.note}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-[0.7rem] font-bold text-navy">
                  <CheckCircle2 className="size-3.5 text-ok" aria-hidden="true" />
                  {div.qualification}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DOWNLOADABLE PDF SHELF */}
      <section
        id="unduh-pdf"
        className="scroll-mt-24 border-t border-line bg-paper py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Dokumen Lampiran Evaluasi Vendor"
            title="Unduh Buku Company Profile Edisi 2026 (PDF)"
            description="Versi dokumen cetak A4 yang merangkum profil, legalitas, KBLI, katalog produk, dan rekam pengalaman kerja untuk dibagikan secara internal di perusahaan Anda."
            rightSlot={
              <div className="flex flex-wrap gap-2.5">
                <Button asChild>
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Unduh PDF ({PROFILE_FILENAME})
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/kontak">
                    <MessageCircle className="size-4" />
                    Hubungi Tim Tender
                  </Link>
                </Button>
              </div>
            }
          />

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PROFILE_PAGES.map((page, i) => (
              <a
                key={page.src}
                href={PROFILE_PDF}
                download={PROFILE_FILENAME}
                className="group overflow-hidden border border-line bg-page transition-shadow hover:shadow-card"
              >
                <div className="aspect-[210/297] overflow-hidden bg-navy">
                  <img
                    src={page.src}
                    alt={`Pratinjau ${i + 1} — ${page.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs font-extrabold text-navy">
                    0{i + 1}. {page.title}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-muted">{page.note}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
