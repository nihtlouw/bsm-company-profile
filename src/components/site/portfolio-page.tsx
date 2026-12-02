import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronRight,
  FileSpreadsheet,
  FolderKanban,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { ExperienceTable } from "@/components/site/experience-table";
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

  const migasCount = bundle.experiences.filter((e) => e.category === "migas-energi").length;
  const industryCount = bundle.experiences.length - migasCount;

  return (
    <SiteShell>
      {/* DISTINCT TRACK-RECORD KPI DASHBOARD HEADER (NO CLONED PHOTO HERO!) */}
      <section className="blueprint border-b border-paper/10 pt-10 pb-12 text-on-navy md:pt-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs font-semibold text-on-navy-muted"
          >
            <Link to="/" className="hover:text-paper">
              Beranda
            </Link>
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <span className="text-paper">Portofolio & Rekam Pengalaman</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-hero-accent">Bukti Kinerja & Verifikasi Tender</p>
              <h1 className="display mt-2.5 text-[clamp(2rem,4.3vw,3.25rem)] text-paper">
                Studi Kasus Proyek & 34 Riwayat Kontrak Terverifikasi
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-on-navy-muted md:text-base">
                Disusun khusus bagi panitia tender, konsultan pengawas, dan calon klien untuk
                mengevaluasi rekam jejak riil PT Berjaya Sukses Makmur berdasarkan masalah teknis
                yang diselesaikan, pemberi kerja, dan tahun kontrak.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href="#studi-kasus"
                className="inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-xs font-extrabold tracking-wider text-paper uppercase hover:bg-brand-hover"
              >
                <FolderKanban className="size-3.5" />
                {bundle.clusters.length} Studi Kasus
              </a>
              <a
                href="#daftar-pengalaman"
                className="inline-flex items-center gap-2 border border-paper/22 bg-paper/8 px-4 py-2.5 text-xs font-extrabold tracking-wider text-paper uppercase hover:bg-paper/15"
              >
                <FileSpreadsheet className="size-3.5" />
                Tabel {bundle.experiences.length} Kontrak
              </a>
            </div>
          </div>

          {/* 4 Audit KPI Cards */}
          <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="border border-paper/16 bg-navy-deep/85 p-4 md:p-5">
              <p className="display text-3xl font-extrabold text-hero-accent tabular">
                {bundle.experiences.length}
              </p>
              <p className="mt-1 text-xs font-extrabold text-paper uppercase">
                Total Kontrak Tercatat
              </p>
              <p className="mt-0.5 text-[0.7rem] text-on-navy-muted">Periode Jan 2017 – Feb 2026</p>
            </div>
            <div className="border border-paper/16 bg-navy-deep/85 p-4 md:p-5">
              <p className="display text-3xl font-extrabold text-paper tabular">{migasCount}</p>
              <p className="mt-1 text-xs font-extrabold text-paper uppercase">
                Kontrak Hulu Migas
              </p>
              <p className="mt-0.5 text-[0.7rem] text-on-navy-muted">
                Pertamina EP (5 Field) & PHR Jambi
              </p>
            </div>
            <div className="border border-paper/16 bg-navy-deep/85 p-4 md:p-5">
              <p className="display text-3xl font-extrabold text-paper tabular">{industryCount}</p>
              <p className="mt-1 text-xs font-extrabold text-paper uppercase">
                Proyek Industri & Instansi
              </p>
              <p className="mt-0.5 text-[0.7rem] text-on-navy-muted">
                Cikarang, Deltamas, GIIC & Jakarta
              </p>
            </div>
            <div className="border border-paper/16 bg-navy-deep/85 p-4 md:p-5">
              <p className="display text-3xl font-extrabold text-paper tabular">10,39 MVA</p>
              <p className="mt-1 text-xs font-extrabold text-paper uppercase">
                Kapasitas Daya Tertinggi
              </p>
              <p className="mt-0.5 text-[0.7rem] text-on-navy-muted">
                Upgrade Daya 20 kV + Terbit SLO
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: EDITORIAL HORIZONTAL CASE-STUDY ROWS (PROBLEM -> SOLUTION -> RESULT) */}
      <section id="studi-kasus" className="scroll-mt-24 bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-brand">Studi Kasus Pelaksanaan</p>
              <h2 className="display mt-1.5 text-2xl text-navy md:text-3xl">
                Bedah Lingkup Masalah, Eksekusi & Hasil Proyek
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter sektor studi kasus"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "px-3.5 py-2 text-xs font-extrabold tracking-wider uppercase transition-colors",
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
          </div>

          {/* Horizontal Case Study Rows */}
          <div className="mt-8 space-y-6">
            {filteredClusters.map((project, index) => (
              <article
                key={project.id}
                className="group grid overflow-hidden border border-line bg-page-warm shadow-card transition-colors hover:border-navy lg:grid-cols-[310px_1fr]"
              >
                <Link
                  to="/proyek/$id"
                  params={{ id: project.id }}
                  className="relative min-h-[210px] overflow-hidden bg-navy"
                >
                  <EnhancedPicture
                    webp={project.image}
                    jpg={project.fallbackImage}
                    alt={project.title}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase tabular">
                    KASUS #{String(index + 1).padStart(2, "0")}
                  </span>
                </Link>

                <div className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold tracking-wider text-brand uppercase">
                        {CATEGORY_LABEL[project.category]} • {project.clientOrLocation}
                      </span>
                      <span className="font-semibold text-muted tabular">
                        {project.workType} · {project.dateLabel}
                      </span>
                    </div>

                    <h3 className="display mt-2 text-xl text-navy group-hover:text-brand md:text-2xl">
                      <Link to="/proyek/$id" params={{ id: project.id }}>
                        {project.title}
                      </Link>
                    </h3>

                    {/* 3-Column Problem / Execution / Outcome Matrix */}
                    <div className="mt-4 grid gap-4 border-t border-line pt-4 md:grid-cols-3">
                      <div>
                        <p className="text-[0.68rem] font-extrabold tracking-wider text-navy uppercase">
                          1. Kebutuhan Lapangan
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                          {project.background}
                        </p>
                      </div>
                      <div>
                        <p className="text-[0.68rem] font-extrabold tracking-wider text-navy uppercase">
                          2. Pendekatan Teknis
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                          {project.solution}
                        </p>
                      </div>
                      <div>
                        <p className="text-[0.68rem] font-extrabold tracking-wider text-brand uppercase">
                          3. Hasil & Deliverables
                        </p>
                        <p className="mt-1 text-xs leading-relaxed font-semibold text-ink">
                          {project.result}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {project.scope.slice(0, 3).map((sc) => (
                        <span
                          key={sc}
                          className="border border-line bg-paper px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
                        >
                          {sc}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/proyek/$id"
                      params={{ id: project.id }}
                      className="inline-flex shrink-0 items-center gap-1.5 font-extrabold tracking-wider text-navy uppercase hover:text-brand"
                    >
                      Buka Lembar Studi Proyek <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE 34-CONTRACT LEDGER */}
      <section
        id="daftar-pengalaman"
        className="scroll-mt-24 border-t border-line bg-page py-16 md:py-22"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-brand">Ledger Kontrak & Pengadaan</p>
              <h2 className="display mt-2 text-2xl text-navy md:text-3xl">
                Arsip 34 Pengalaman Kerja Tercatat (2017–2026)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Cari nama pemberi kerja (mis. <em>Pertamina</em>, <em>Yili</em>, <em>Leighton</em>),
                kapasitas kVA, atau jenis material untuk memverifikasi rekam kontrak sejenis.
              </p>
            </div>

            <Button asChild>
              <a
                href={`/kontak?intent=${encodeURIComponent("Undangan Tender / Prakualifikasi Vendor")}`}
              >
                <MessageCircle className="size-4" />
                Minta Lampiran Kontrak untuk Tender
              </a>
            </Button>
          </div>

          <div className="mt-8">
            <ExperienceTable records={bundle.experiences} initialLimit={15} />
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">{WORK_FOOTNOTE}</p>
        </div>
      </section>
    </SiteShell>
  );
}
