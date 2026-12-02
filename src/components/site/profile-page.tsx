import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  Download,
  FileCheck2,
  Handshake,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/cta";
import { PageHero, SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  ABOUT_FACTS,
  COMPANY_CHAPTERS,
  FOREWORD_PARAGRAPHS,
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
      <PageHero
        eyebrow="Company Profile Edisi 2026 • Sejak 15 September 2014"
        title="Profil, Kata Pengantar, Visi Misi & Legalitas PT Berjaya Sukses Makmur"
        lead={PROFILE_HERO_LEAD}
        breadcrumb={{ label: "Profil & Visi Misi" }}
        image="/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.webp"
        fallbackImage="/images/enhanced/proyek-fat-panel-mv-pendopo-enhanced.jpg"
        imageAlt="Factory Acceptance Test (FAT) Panel MV oleh tim PT Berjaya Sukses Makmur"
        imageBadge="Factory Acceptance Test (FAT) Panel MV — Pendopo Field"
      />

      {/* BAB 01: DAFTAR ISI BUKU COMPANY PROFILE */}
      <section id="daftar-isi" className="scroll-mt-24 border-b border-line bg-page py-12 md:py-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 01 • Daftar Isi Resmi
              </p>
              <h2 className="display mt-1.5 text-2xl text-navy md:text-3xl">
                Struktur 10 Bab Company Profile PT Berjaya Sukses Makmur
              </h2>
            </div>
            <Button asChild size="sm">
              <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                <Download className="size-4" />
                Unduh Buku Profil PDF (10 Hal.)
              </a>
            </Button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {COMPANY_CHAPTERS.map((chap) => (
              <a
                key={chap.code}
                href={chap.href}
                className="group flex flex-col justify-between border border-line bg-paper p-4 shadow-card transition-colors hover:border-brand"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-navy px-2 py-0.5 text-xs font-extrabold text-paper tabular group-hover:bg-brand">
                      BAB {chap.code}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-extrabold text-navy group-hover:text-brand">
                    {chap.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{chap.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BAB 02 KATA PENGANTAR, BAB 03 PROFIL & BAB 06 DATA PERUSAHAAN */}
      <section id="pengantar" className="scroll-mt-24 bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionHeading
                eyebrow="Bab 02 • Kata Pengantar Manajemen"
                title="Komitmen Manajemen Konstruksi, Standar K3 & Sinergi Kemitraan"
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft md:text-base">
                {FOREWORD_PARAGRAPHS.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>

              <div id="profil" className="mt-10 scroll-mt-24 border-t border-line pt-8">
                <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                  Bab 03 • Profil Perusahaan & Kemitraan Prinsipal
                </p>
                <h3 className="display mt-2 text-2xl text-navy">
                  General Supplier & Kontraktor Teknik untuk Sektor Swasta, BUMN & Pemerintah
                </h3>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft md:text-base">
                  <p>{bundle.identity.summary}</p>
                  <p>{bundle.identity.operationalApproach}</p>
                  <div className="flex items-start gap-3 border-l-4 border-brand bg-page-warm p-4 text-sm text-ink">
                    <Handshake className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    <p>
                      <strong className="font-extrabold text-navy">
                        Kemitraan Pemasaran & Dukungan Workshop (PT Triguna Mandala):{" "}
                      </strong>
                      {PARTNERSHIP_SUPPORT_NOTE}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="data-perusahaan"
              className="scroll-mt-24 self-start border border-line bg-page p-6 shadow-card md:p-8"
            >
              <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 06 • Data Pokok Perusahaan
              </p>
              <h3 className="display mt-2 text-2xl text-navy">Identitas & Akta Badan Hukum</h3>
              <dl className="mt-6 divide-y divide-line">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3.5">
                    <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-ink">{fact.value}</dd>
                  </div>
                ))}
                <div className="py-3.5">
                  <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                    Status Perpajakan
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {bundle.legal.taxStatus}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* BAB 04 VISI & MISI + BAB 05 NILAI PERUSAHAAN */}
      <section
        id="visi-misi"
        className="scroll-mt-24 border-y border-line bg-page py-16 md:py-22"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Visi & Prinsip */}
            <div className="blueprint flex flex-col justify-between p-8 text-on-navy shadow-card md:p-10">
              <div>
                <span className="inline-block bg-brand px-2.5 py-1 text-[0.68rem] font-extrabold tracking-widest text-paper uppercase">
                  Bab 04 • Visi Perusahaan
                </span>
                <h2 className="display-quote mt-5 text-xl text-paper md:text-2xl">
                  “{bundle.visionMission.vision}”
                </h2>
              </div>

              <div className="mt-8 border-t border-paper/16 pt-5">
                <p className="text-xs font-extrabold tracking-wider text-hero-accent uppercase">
                  Prinsip Kerja Operasional
                </p>
                <p className="mt-1.5 text-sm font-semibold text-paper">
                  {bundle.visionMission.workPrinciple}
                </p>
              </div>
            </div>

            {/* Misi */}
            <div className="border border-line bg-paper p-8 shadow-card md:p-10">
              <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Bab 04 • Misi Perusahaan
              </p>
              <h2 className="display mt-2 text-2xl text-navy md:text-3xl">
                Empat Fokus Pertumbuhan & Pelayanan
              </h2>
              <ul className="mt-6 space-y-4">
                {bundle.visionMission.missions.map((m, idx) => (
                  <li key={m} className="flex items-start gap-3.5">
                    <span className="flex size-7 shrink-0 items-center justify-center bg-navy text-xs font-extrabold text-paper tabular">
                      0{idx + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-ink-soft md:text-base">{m}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nilai Budaya Kerja AKHLAK + Profesionalitas & Disiplin */}
          <div id="nilai-perusahaan" className="mt-14 scroll-mt-24">
            <SectionHeading
              eyebrow="Bab 05 • Nilai Perusahaan"
              title="Nilai Inti AKHLAK, Profesionalitas & Disiplin"
              description="Nilai kerja yang menjadi pedoman tim manajemen, engineering, dan pelaksana lapangan dalam setiap kontrak kerja."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {bundle.coreValues.map((v) => (
                <div key={v.name} className="border border-line bg-paper p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center bg-brand text-base font-extrabold text-paper">
                      {v.code}
                    </span>
                    <h3 className="text-base font-extrabold text-navy">{v.name}</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-soft">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAB 07: DOKUMEN PERUSAHAAN, SERTIFIKAT & 21 KBLI */}
      <section id="dokumen-perusahaan" className="scroll-mt-24 bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bab 07 • Dokumen Perusahaan, K3 & Perizinan"
            title="Kualifikasi e-CHSEMS Hulu Migas, Sistem Manajemen ISO & Izin Usaha"
            description="Dirangkum dari dokumen legalitas resmi PT Berjaya Sukses Makmur dengan tetap menjaga kerahasiaan data pribadi personel di ruang publik."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bundle.legal.certificates.map((cert) => (
              <article
                key={cert.code}
                className="flex flex-col justify-between border border-line bg-page-warm p-6 shadow-card"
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

          {/* 21 KBLI Codes Box */}
          <div className="mt-10 border border-line bg-page p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="size-5 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-extrabold text-navy">
                    21 Kode KBLI Terdaftar pada Lampiran NIB ({bundle.legal.nib})
                  </h3>
                  <p className="text-xs text-muted">
                    Dikelompokkan berdasarkan cakupan izin operasional untuk memudahkan verifikasi
                    tim pengadaan & registrasi vendor.
                  </p>
                </div>
              </div>
              <Link
                to="/kontak"
                className="text-xs font-extrabold tracking-wider text-brand uppercase hover:underline"
              >
                Minta Salinan Dokumen Prakualifikasi →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {KBLI_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="flex flex-col justify-between border border-line bg-paper p-5"
                >
                  <div>
                    <h4 className="text-sm font-extrabold text-navy">{group.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">{group.subtitle}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3.5">
                    {group.codes.map((code) => (
                      <span
                        key={code}
                        className="border border-line-strong bg-page px-2.5 py-1 text-[0.72rem] font-extrabold text-navy tabular"
                      >
                        KBLI {code}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DIVISI & KOMPETENSI TIM */}
      <section className="border-t border-line bg-page-warm py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Sumber Daya Manusia & Kompetensi"
            title="Dukungan Tenaga Teknik Bersertifikat & Pelaksana K3"
            description="Sesuai kebijakan perlindungan privasi personel, rincian NIK/nomor sertifikat individu disampaikan khusus dalam paket dokumen prakualifikasi resmi kepada pemberi kerja."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {bundle.team.map((div) => (
              <div key={div.id} className="border border-line bg-paper p-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <Users className="size-5 text-brand" aria-hidden="true" />
                  <span className="text-xs font-extrabold tracking-wider text-brand uppercase">
                    {div.category}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-navy">{div.name}</h3>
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

      {/* SECTION 5: RINGKASAN COMPANY PROFILE PDF */}
      <section className="border-t border-line bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Unduhan Dokumen Publik"
            title="Buku Company Profile Edisi 2026 (10 Halaman PDF)"
            description="Unduh dokumen Company Profile 10 halaman lengkap yang mencakup seluruh 10 bab resmi (Daftar Isi, Kata Pengantar, Profil, Visi-Misi, Nilai AKHLAK, Data & Sertifikasi, Pengalaman, Our Product, serta Dokumentasi Proyek)."
            rightSlot={
              <Button asChild>
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Unduh PDF ({PROFILE_FILENAME})
                </a>
              </Button>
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
                    alt={`Halaman ${i + 1} — ${page.title}`}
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

      <CtaBand
        title="Membutuhkan Paket Dokumen Prakualifikasi Lengkap untuk Registrasi Vendor?"
        note="Hubungi tim administrasi tender kami untuk mendapatkan salinan NIB, Akta, SPPKP, Sertifikat ISO, SIUJPTL, dan e-CHSEMS sesuai persyaratan perusahaan Anda."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Hubungi Tim Tender & Vendor
          </Link>
        </Button>
      </CtaBand>
    </SiteShell>
  );
}
