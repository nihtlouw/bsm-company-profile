import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Download, FileCheck2, Images, MessageCircle } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { MarketingShell, PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import {
  CATEGORY_LABEL,
  COMPANY,
  GALLERY_CATEGORY_LABEL,
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROJECTS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";

const CLUSTER_GALLERY_MAP: Record<string, string[]> = {
  "pendopo-13kv-substation": ["gal-07", "gal-01", "gal-10"],
  "mv-network": ["gal-06", "gal-11", "gal-02"],
  "transformer-panels": ["gal-06", "gal-10", "gal-09"],
  "hospital-electrical": ["gal-12", "gal-13"],
  "water-injection-piping": ["gal-05", "gal-25", "gal-04"],
  "fat-heater-treater": ["gal-04", "gal-07"],
  "hydrant-compressor-system": ["gal-16", "gal-17"],
  "residential-electrical": ["gal-11", "gal-09"],
  "rig-transmission-ramba": ["gal-08", "gal-05"],
};

const CLUSTER_EXPERIENCE_MAP: Record<string, string[]> = {
  "pendopo-13kv-substation": ["exp-24", "exp-10", "exp-05"],
  "mv-network": ["exp-34", "exp-33", "exp-30", "exp-05"],
  "transformer-panels": ["exp-26", "exp-28", "exp-23", "exp-29"],
  "hospital-electrical": ["exp-31", "exp-27"],
  "water-injection-piping": ["exp-16", "exp-01", "exp-15"],
  "fat-heater-treater": ["exp-08", "exp-24", "exp-13"],
  "hydrant-compressor-system": ["exp-02", "exp-06"],
  "residential-electrical": ["exp-31", "exp-32"],
  "rig-transmission-ramba": ["exp-05", "exp-25", "exp-21"],
};

export const Route = createFileRoute("/proyek/$id")({
  loader: async ({ params }) => {
    const bundle = await getCompanyProfileBundle();
    const project = bundle.clusters.find((c) => c.id === params.id);
    if (!project) throw notFound();
    const related = bundle.clusters.filter((c) => c.id !== params.id).slice(0, 3);

    const galleryIds = CLUSTER_GALLERY_MAP[project.id] ?? [];
    const supportingPhotos = galleryIds
      .map((gid) => bundle.gallery.find((g) => g.id === gid))
      .filter((g): g is NonNullable<typeof g> => g !== undefined && g.image !== project.image);

    const expIds = CLUSTER_EXPERIENCE_MAP[project.id] ?? [];
    const relatedExperiences = expIds
      .map((eid) => bundle.experiences.find((e) => e.id === eid))
      .filter((e): e is NonNullable<typeof e> => e !== undefined);

    return { project, related, supportingPhotos, relatedExperiences };
  },
  notFoundComponent: () => (
    <MarketingShell>
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h1 className="display text-3xl text-navy">Studi proyek tidak ditemukan</h1>
        <p className="mt-3 text-sm text-muted">
          Rujukan pekerjaan tersebut tidak tersedia pada portofolio saat ini.
        </p>
        <Link
          to="/portofolio"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
        >
          Buka seluruh Portofolio & 34 Pengalaman Kerja →
        </Link>
      </div>
    </MarketingShell>
  ),
  component: ProjectRoute,
  head: ({ params }) => {
    const p = PROJECTS.find((x) => x.id === params.id);
    return {
      meta: [
        {
          title: p ? `${p.title} | ${COMPANY.short}` : COMPANY.name,
        },
        {
          name: "description",
          content: p
            ? `${p.title} (${p.clientOrLocation}): ${p.subtitle}.`
            : "Dokumentasi proyek PT Berjaya Sukses Makmur.",
        },
      ],
    };
  },
});

function ProjectRoute() {
  const { project: p, related, supportingPhotos, relatedExperiences } = Route.useLoaderData();

  return (
    <MarketingShell>
      <JsonLd
        data={projectJsonLd({
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          result: p.result,
          year: p.year,
          location: p.clientOrLocation,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Portofolio", path: "/portofolio" },
          { name: p.title, path: `/proyek/${p.id}` },
        ])}
      />

      <PageHero
        eyebrow={`${CATEGORY_LABEL[p.category]} • ${p.workType}`}
        title={p.title}
        lead={p.background}
        breadcrumb={{ label: "Portofolio", to: "/portofolio" }}
        image={p.image}
        fallbackImage={p.fallbackImage}
        imageAlt={p.title}
        imageBadge={`${p.clientOrLocation} • ${p.dateLabel}`}
      />

      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <article>
            {/* Scope Breakdown Cards */}
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Rincian Lingkup Teknis
              </p>
              <h2 className="display mt-1.5 text-2xl text-navy">
                Tahapan & Cakupan Pelaksanaan Pekerjaan
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.scope.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 border border-line bg-page-warm p-4"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center bg-navy text-[0.7rem] font-extrabold text-paper tabular">
                      0{idx + 1}
                    </span>
                    <p className="text-xs leading-relaxed font-semibold text-ink md:text-sm">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <h2 className="display mt-10 text-2xl text-navy">Pendekatan Teknis & Eksekusi</h2>
            <p className="mt-3 max-w-[64ch] text-[0.96rem] leading-relaxed text-ink-soft">
              {p.solution}
            </p>

            <h2 className="display mt-8 text-2xl text-navy">Catatan Dokumentasi & Hasil</h2>
            <p className="mt-3 max-w-[64ch] text-[0.96rem] leading-relaxed text-ink-soft">
              {p.result}
            </p>

            {/* Complementary Field & FAT Photos (no duplicate hero image) */}
            {supportingPhotos.length > 0 ? (
              <div className="mt-10 border-t border-line pt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Images className="size-4 text-brand" aria-hidden="true" />
                    <h3 className="text-sm font-extrabold tracking-wider text-navy uppercase">
                      Dokumentasi Lapangan & FAT Terkait
                    </h3>
                  </div>
                  <Link
                    to="/galeri"
                    className="text-xs font-extrabold text-brand hover:underline"
                  >
                    Buka Galeri 25 Foto →
                  </Link>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {supportingPhotos.map((photo) => (
                    <figure
                      key={photo.id}
                      className="overflow-hidden border border-line bg-page shadow-card"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-navy">
                        <EnhancedPicture
                          webp={photo.image}
                          jpg={photo.fallbackImage}
                          alt={photo.title}
                          width={photo.width}
                          height={photo.height}
                        />
                      </div>
                      <figcaption className="p-3.5">
                        <span className="text-[0.65rem] font-extrabold tracking-wider text-brand uppercase">
                          {GALLERY_CATEGORY_LABEL[photo.category]}
                        </span>
                        <p className="mt-0.5 text-xs font-extrabold text-navy">{photo.title}</p>
                        <p className="mt-1 text-[0.72rem] leading-relaxed text-ink-soft">
                          {photo.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Matching Contracts from Experience Table */}
            {relatedExperiences.length > 0 ? (
              <div className="mt-10 border-t border-line pt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="size-4 text-brand" aria-hidden="true" />
                    <h3 className="text-sm font-extrabold tracking-wider text-navy uppercase">
                      Referensi Kontrak Sejenis pada Daftar Pengalaman
                    </h3>
                  </div>
                  <a
                    href="/portofolio#daftar-pengalaman"
                    className="text-xs font-extrabold text-brand hover:underline"
                  >
                    Lihat Semua 34 Kontrak →
                  </a>
                </div>
                <div className="mt-4 divide-y divide-line border border-line bg-page">
                  {relatedExperiences.map((exp) => (
                    <div key={exp.id} className="p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extrabold text-brand">{exp.clientOrLocation}</span>
                        <span className="font-semibold text-muted tabular">
                          {exp.dateLabel} • {exp.sourceRef}
                        </span>
                      </div>
                      <p className="mt-1 font-bold text-ink">{exp.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Related Clusters */}
            <div className="mt-10 border-t border-line pt-8">
              <h3 className="text-sm font-extrabold tracking-wider text-navy uppercase">
                Studi Proyek Lainnya
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to="/proyek/$id"
                    params={{ id: item.id }}
                    className="group border border-line bg-page p-4 transition-colors hover:border-navy"
                  >
                    <p className="text-[0.68rem] font-bold text-brand uppercase">
                      {CATEGORY_LABEL[item.category]}
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-navy group-hover:text-brand">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </article>

          <aside className="h-fit border border-line bg-page p-6 shadow-card lg:sticky lg:top-28">
            <p className="eyebrow text-brand">Lembar Data Proyek</p>
            <h2 className="display mt-2 text-xl text-navy">Ringkasan Spesifikasi & Lingkup</h2>
            <p className="mt-1.5 text-xs font-semibold text-muted">{p.subtitle}</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-line py-4 text-xs">
              <div>
                <dt className="font-bold text-muted uppercase">Lokasi / Klien</dt>
                <dd className="mt-1 font-extrabold text-navy">{p.clientOrLocation}</dd>
              </div>
              <div>
                <dt className="font-bold text-muted uppercase">Periode / Tahun</dt>
                <dd className="mt-1 font-extrabold text-navy tabular">{p.dateLabel}</dd>
              </div>
            </dl>

            <p className="eyebrow mt-5 text-navy">Cakupan Teknis</p>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-ink">
              {p.scope.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 border-t border-line pt-4 text-xs">
              <dt className="font-bold text-muted uppercase">Rujukan Dokumen</dt>
              <dd className="mt-1 font-semibold text-ink">{p.sourceRef}</dd>
            </dl>

            <div className="mt-6 space-y-2.5">
              <Button asChild className="w-full">
                <Link to="/kontak">
                  <MessageCircle className="size-4" />
                  Diskusikan Proyek Serupa
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/portofolio">
                  Lihat 34 Pengalaman Kerja
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Buku Profil PDF (10 Hal.)
                </a>
              </Button>
            </div>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-muted">{WORK_FOOTNOTE}</p>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Memiliki Fasilitas dengan Kebutuhan Pekerjaan Serupa?"
        note="Sampaikan kapasitas beban, gambar teknis, atau jadwal survei melalui halaman Kontak."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Kirim Brief Proyek
          </Link>
        </Button>
      </CtaBand>
    </MarketingShell>
  );
}
