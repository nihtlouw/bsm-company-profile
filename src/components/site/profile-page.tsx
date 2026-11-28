import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, FileCheck, Mail, MapPin } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, profileJsonLd } from "@/lib/seo";
import {
  CATEGORY_LABEL,
  CERTIFICATIONS,
  COMPANY,
  OFFICES,
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROFILE_PAGES,
  PROJECTS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";

export function ProfilePage() {
  return (
    <main>
      <JsonLd data={profileJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Company Profile & Dokumen", path: "/profil-perusahaan" },
        ])}
      />

      <PageHero
        eyebrow="Company profile 2025"
        title="Profil & dokumen perusahaan"
        lead={`${COMPANY.name} berdiri ${COMPANY.founded} dan bergerak di bidang ${COMPANY.focus}. Halaman ini memuat profil ringkas, dokumentasi pekerjaan, dan ringkasan legalitas untuk keperluan vendor serta tender.`}
        breadcrumb={{ label: "Beranda" }}
      />

      <section className="bg-page py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow text-muted">Unduh</p>
            <h2 className="display mt-3 text-[clamp(1.7rem,3vw,2.4rem)]">
              Company profile 2025
            </h2>
            <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-muted">
              Delapan halaman: profil perusahaan, empat lingkup pekerjaan elektrikal, dokumentasi
              pekerjaan, legalitas, dan kontak dua kantor.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Unduh PDF
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Permintaan dokumen vendor BSM")}`}
                >
                  <Mail className="size-4" />
                  Minta dokumen vendor
                </a>
              </Button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Butuh salinan berstempel atau dokumen tambahan (akta, NPWP, pengalaman kerja)? Minta
              melalui email kantor — balasan dikirim pada hari kerja.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PROFILE_PAGES.map((page) => (
              <figure key={page.src} className="overflow-hidden border border-line bg-card">
                <img
                  src={page.src}
                  alt={`${page.title} — company profile BSM 2025`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="px-2.5 py-2 text-[0.68rem] leading-tight text-muted">
                  {page.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="legalitas" className="bg-page-warm py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-9 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-muted">Legalitas</p>
              <h2 className="display mt-3 text-[clamp(1.7rem,3vw,2.4rem)]">Kualifikasi vendor</h2>
            </div>
            <a href="#dokumentasi" className="link-rule hidden text-sm text-navy-bright sm:inline-flex">
              Lihat dokumentasi
              <ArrowRight className="size-4" />
            </a>
          </div>

          <dl className="grid gap-px border-t border-line sm:grid-cols-2">
            {CERTIFICATIONS.map((doc) => (
              <div key={doc.id} className="border-b border-line py-6 sm:pr-8">
                <div className="flex items-start gap-3">
                  <FileCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <dt className="text-base font-extrabold">{doc.name}</dt>
                    <dd className="mt-1 text-xs font-bold text-navy-bright">{doc.meta}</dd>
                    <dd className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">
                      {doc.description}
                    </dd>
                  </div>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
            Ringkasan ini bukan pengganti dokumen asli. Nomor, klasifikasi, dan masa berlaku
            mengikuti sertifikat yang berlaku pada saat pengadaan.
          </p>
        </div>
      </section>

      <section id="dokumentasi" className="bg-page py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow text-muted">Dokumentasi</p>
          <h2 className="display mt-3 text-[clamp(1.7rem,3vw,2.4rem)]">Pekerjaan elektrikal</h2>
          <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-muted">
            Empat kategori pekerjaan dengan dokumentasi foto dari Company Profile 2025.
          </p>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((p) => (
              <article key={p.id} className="group flex flex-col border border-line bg-card">
                <Link to="/proyek/$id" params={{ id: p.id }} className="relative block overflow-hidden bg-navy">
                  <img
                    src={p.image}
                    alt={`${p.title} — dokumentasi pekerjaan`}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = p.fallbackImage;
                    }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="eyebrow text-brand">{CATEGORY_LABEL[p.category]}</p>
                  <h3 className="mt-2 text-base font-extrabold leading-snug">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-muted">{p.sourceRef}</p>
                  <Link
                    to="/proyek/$id"
                    params={{ id: p.id }}
                    className="link-rule mt-auto pt-4 text-sm text-navy-bright"
                  >
                    Detail
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
            {WORK_FOOTNOTE}
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-card py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow text-muted">Kontak</p>
          <h2 className="display mt-3 text-[clamp(1.7rem,3vw,2.4rem)]">Dua kantor</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {OFFICES.map((office) => (
              <article key={office.city} className="border border-line bg-page p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand">{office.role}</p>
                    <h3 className="display-tight mt-2 text-2xl">{office.city}</h3>
                  </div>
                  <MapPin className="mt-1 size-5 shrink-0 text-line-strong" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{office.line}</p>
                {office.phone ? (
                  <p className="mt-4 text-sm">
                    <span className="font-semibold">Telepon:</span> {office.phone}
                  </p>
                ) : null}
                <a
                  className="mt-1 inline-block text-sm font-semibold break-all text-navy-bright"
                  href={`mailto:${office.email}`}
                >
                  {office.email}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Butuh dokumen sebelum mengirim brief?"
        note="Sebutkan jenis pekerjaan, lokasi, dan daftar dokumen vendor yang diminta agar tim dapat menindaklanjuti dengan tepat."
      >
        <Button asChild>
          <Link to="/kampanye-instalasi-listrik">Ajukan survey lokasi</Link>
        </Button>
        <Button asChild variant="outline-light">
          <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Permintaan informasi proyek BSM")}`}>
            Hubungi via email
          </a>
        </Button>
      </CtaBand>
    </main>
  );
}
