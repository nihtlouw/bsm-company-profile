import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/cta";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { ExperienceTable } from "@/components/site/experience-table";
import { PageHero, SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  WORK_FOOTNOTE,
  type ProjectCategory,
  type SiteBundle,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function PortfolioPage({ bundle }: { bundle: SiteBundle }) {
  const [activeCategory, setActiveCategory] = useState<"semua" | ProjectCategory>("semua");

  const filteredClusters =
    activeCategory === "semua"
      ? bundle.clusters
      : bundle.clusters.filter((c) => c.category === activeCategory);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Bab 08 & 10 • Rekam Jejak Proyek & Pengadaan (2017–2026)"
        title="9 Klaster Dokumentasi Lapangan & 34 Riwayat Pekerjaan"
        lead="Menghimpun 9 klaster dokumentasi teknis (gardu 13,8 kV, jaringan MV, instalasi rumah sakit, perpipaan air injeksi migas, transmisi RIG Ramba Field, sistem hydrant, dan FAT) beserta seluruh 34 kontrak pengalaman kerja yang tercatat pada Company Profile 2026."
        breadcrumb={{ label: "Portofolio" }}
        image="/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp"
        fallbackImage="/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg"
        imageAlt="Gardu Distribusi 13,8 kV Pendopo Field"
        imageBadge="Upgrading Gardu Distribusi 13,8 kV — PT Pertamina EP Pendopo Field"
      />

      {/* SECTION 1: 8 DOCUMENTARY PROJECT CLUSTERS */}
      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Studi Dokumentasi Lapangan"
            title="Klaster Pekerjaan Utama Berdasarkan Sektor"
            description="Pilih sektor untuk melihat lingkup teknis, pendekatan pelaksanaan, dan dokumentasi visual proyek."
          />

          <div
            className="mt-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter sektor portofolio"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-4 py-2 text-xs font-extrabold tracking-wider uppercase transition-colors",
                    active
                      ? "bg-navy text-paper"
                      : "border border-line-strong bg-page text-ink-soft hover:border-navy hover:text-navy",
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredClusters.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden border border-line bg-page-warm shadow-card transition-shadow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture
                    webp={project.image}
                    jpg={project.fallbackImage}
                    alt={project.title}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {CATEGORY_LABEL[project.category]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-brand">{project.clientOrLocation}</span>
                    <span className="font-semibold text-muted tabular">{project.dateLabel}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-extrabold text-navy group-hover:text-brand">
                    <Link to="/proyek/$id" params={{ id: project.id }}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {project.background}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-soft">
                    {project.scope.slice(0, 3).map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between pt-5 text-xs">
                    <span className="text-[0.7rem] text-muted">{project.sourceRef}</span>
                    <Link
                      to="/proyek/$id"
                      params={{ id: project.id }}
                      className="inline-flex items-center gap-1.5 font-extrabold tracking-wider text-navy uppercase hover:text-brand"
                    >
                      Buka Rincian <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE 34 EXPERIENCE RECORDS TABLE */}
      <section
        id="daftar-pengalaman"
        className="scroll-mt-24 border-t border-line bg-page py-16 md:py-22"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bab 08 • Daftar Pengalaman Kerja"
            title="34 Daftar Pengalaman Jasa Konstruksi & Pengadaan (2017–2026)"
            description="Gunakan kotak pencarian atau filter tahun dan kategori untuk menelusuri riwayat kontrak kerja PT Berjaya Sukses Makmur."
          />

          <div className="mt-8">
            <ExperienceTable records={bundle.experiences} initialLimit={15} />
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">{WORK_FOOTNOTE}</p>
        </div>
      </section>

      <CtaBand
        title="Ingin Memverifikasi Referensi Proyek Sejenis untuk Kebutuhan Tender?"
        note="Tim kami siap menyiapkan daftar pengalaman relevan (experience list) beserta lampiran kontrak untuk proses evaluasi vendor."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Hubungi Tim Tender BSM
          </Link>
        </Button>
      </CtaBand>
    </SiteShell>
  );
}
