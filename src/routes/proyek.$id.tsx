import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Download, MessageCircle } from "lucide-react";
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
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROJECTS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";

export const Route = createFileRoute("/proyek/$id")({
  loader: async ({ params }) => {
    const bundle = await getCompanyProfileBundle();
    const project = bundle.clusters.find((c) => c.id === params.id);
    if (!project) throw notFound();
    const related = bundle.clusters.filter((c) => c.id !== params.id).slice(0, 3);
    return { project, related };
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
  const { project: p, related } = Route.useLoaderData();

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
            <figure className="overflow-hidden border border-line bg-navy shadow-card">
              <div className="aspect-[16/10] overflow-hidden">
                <EnhancedPicture
                  webp={p.image}
                  jpg={p.fallbackImage}
                  alt={p.title}
                  width={1920}
                  height={1080}
                  priority
                />
              </div>
              <figcaption className="border-t border-line bg-page-warm px-4 py-3 text-xs text-muted">
                Dokumentasi Proyek PT Berjaya Sukses Makmur • Arsip:{" "}
                <strong className="font-semibold text-ink">{p.sourceRef}</strong>
              </figcaption>
            </figure>

            <h2 className="display mt-9 text-2xl text-navy">Pendekatan Teknis & Eksekusi</h2>
            <p className="mt-3 max-w-[64ch] text-[0.96rem] leading-relaxed text-ink-soft">
              {p.solution}
            </p>

            <h2 className="display mt-8 text-2xl text-navy">Catatan Dokumentasi & Hasil</h2>
            <p className="mt-3 max-w-[64ch] text-[0.96rem] leading-relaxed text-ink-soft">
              {p.result}
            </p>

            {/* Related Clusters */}
            <div className="mt-12 border-t border-line pt-8">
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
                  Unduh Ringkasan PDF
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
