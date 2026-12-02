import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Download, Hammer, MessageCircle } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { MarketingShell, PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { COMPANY, PROFILE_FILENAME, PROFILE_PDF, SERVICE_PAGES } from "@/lib/site-data";

export const Route = createFileRoute("/layanan/$slug")({
  loader: async ({ params }) => {
    const bundle = await getCompanyProfileBundle();
    const service = bundle.services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service, allServices: bundle.services };
  },
  notFoundComponent: () => (
    <MarketingShell>
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h1 className="display text-3xl text-navy">Layanan tidak ditemukan</h1>
        <Link
          to="/layanan"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
        >
          Lihat seluruh layanan PT Berjaya Sukses Makmur →
        </Link>
      </div>
    </MarketingShell>
  ),
  component: ServiceRoute,
  head: ({ params }) => {
    const page = SERVICE_PAGES[params.slug];
    return {
      meta: [
        { title: page ? `${page.title} | ${COMPANY.short}` : COMPANY.name },
        {
          name: "description",
          content:
            page?.description ?? "Layanan kontraktor teknik dan pengadaan PT Berjaya Sukses Makmur.",
        },
      ],
    };
  },
});

function ServiceRoute() {
  const { service: page, allServices } = Route.useLoaderData();

  return (
    <MarketingShell>
      <JsonLd data={serviceJsonLd(page.title, page.description, page.slug)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Layanan", path: "/layanan" },
          { name: page.title, path: `/layanan/${page.slug}` },
        ])}
      />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        breadcrumb={{ label: "Layanan", to: "/layanan" }}
        image={page.image}
        fallbackImage={page.fallbackImage}
        imageAlt={page.title}
        imageBadge={`Layanan ${page.pillarCode} — ${COMPANY.name}`}
      />

      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <article>
            <h2 className="display text-2xl text-navy">Cakupan Pekerjaan Utama</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {page.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 border border-line bg-page-warm p-4 text-sm font-semibold text-ink"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-4">
              {page.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="max-w-[66ch] text-[0.96rem] leading-relaxed text-ink-soft"
                >
                  {p}
                </p>
              ))}
            </div>

            {page.fabricationItems.length > 0 ? (
              <div className="mt-10">
                <h2 className="display text-2xl text-navy">
                  16 Produk Fabrikasi & Karoseri Bengkel BSM
                </h2>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {page.fabricationItems.map((item, idx) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 border border-line bg-page p-3 text-xs"
                    >
                      <span className="flex items-center gap-2 font-bold text-navy">
                        <Hammer className="size-3.5 shrink-0 text-brand" />
                        {item.name}
                      </span>
                      <span className="shrink-0 font-semibold text-muted tabular">
                        #{String(idx + 1).padStart(2, "0")} · {item.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <h2 className="display mt-10 text-2xl text-navy">Tahapan Pelaksanaan & Pengadaan</h2>
            <ol className="mt-4 border-t border-line">
              {page.steps.map((step, i) => (
                <li key={step} className="flex gap-4 border-b border-line py-4">
                  <span className="display w-8 shrink-0 text-xl font-extrabold text-brand tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-0.5 text-sm font-semibold text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <aside className="h-fit lg:sticky lg:top-28">
            <div className="border border-line bg-page p-6 shadow-card">
              <p className="eyebrow text-brand">Bidang Layanan Lainnya</p>
              <ul className="mt-4 divide-y divide-line">
                {allServices
                  .filter((s) => s.slug !== page.slug)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link
                        to="/layanan/$slug"
                        params={{ slug: s.slug }}
                        className="group flex items-center justify-between gap-3 py-3 text-sm font-bold text-navy hover:text-brand"
                      >
                        <span>{s.title}</span>
                        <ArrowRight className="size-4 shrink-0 text-muted group-hover:text-brand" />
                      </Link>
                    </li>
                  ))}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                <Button asChild className="w-full">
                  <Link to="/kontak">
                    <MessageCircle className="size-4" />
                    Ajukan RFQ Layanan Ini
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Unduh Company Profile
                  </a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Diskusikan Kebutuhan ${page.title}`}
        note="Sampaikan spesifikasi teknis, lokasi fasilitas, atau BoQ Anda kepada tim engineering kami."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Buka Halaman Kontak & RFQ
          </Link>
        </Button>
      </CtaBand>
    </MarketingShell>
  );
}
