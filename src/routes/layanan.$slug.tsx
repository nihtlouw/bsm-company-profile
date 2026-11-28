import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { MarketingShell, PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { COMPANY, PROFILE_FILENAME, PROFILE_PDF, SERVICE_PAGES, SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/layanan/$slug")({
  loader: ({ params }) => {
    if (!SERVICE_PAGES[params.slug]) throw notFound();
  },
  notFoundComponent: () => (
    <MarketingShell>
      <main id="main" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h1 className="display text-3xl">Layanan tidak ditemukan</h1>
        <Link to="/" className="link-rule mt-5 inline-flex text-sm text-navy-bright">
          Kembali ke beranda
        </Link>
      </main>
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
          content: page?.description ?? "Layanan elektrikal PT Berjaya Sukses Makmur.",
        },
      ],
    };
  },
});

function ServiceRoute() {
  const { slug } = Route.useParams();
  const page = SERVICE_PAGES[slug];

  if (!page) {
    return (
      <MarketingShell>
        <main id="main" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <h1 className="display text-3xl">Layanan tidak ditemukan</h1>
          <Link to="/" className="link-rule mt-5 inline-flex text-sm text-navy-bright">
            Kembali ke beranda
          </Link>
        </main>
      </MarketingShell>
    );
  }

  return (
    <MarketingShell>
      <main id="main">
        <JsonLd data={serviceJsonLd(page.title, page.description, page.slug)} />
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: page.title, path: `/layanan/${page.slug}` },
          ])}
        />
        <PageHero
          eyebrow={page.eyebrow}
          title={page.title}
          lead={page.lead}
          breadcrumb={{ label: "Beranda" }}
        />

        <section className="bg-page py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <article>
              {page.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mb-5 max-w-[64ch] text-[0.95rem] leading-relaxed text-ink-soft"
                >
                  {p}
                </p>
              ))}

              <h2 className="display mt-9 text-2xl">Langkah untuk membahas lingkup</h2>
              <ol className="mt-4 border-t border-line">
                {page.steps.map((step, i) => (
                  <li key={step} className="flex gap-4 border-b border-line py-4">
                    <span className="display-tight w-8 shrink-0 text-lg text-brand tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-0.5 text-sm font-semibold text-ink">{step}</span>
                  </li>
                ))}
              </ol>
            </article>

            <aside className="h-fit lg:sticky lg:top-28">
              <div className="border border-line bg-card p-6">
                <p className="eyebrow text-muted">Layanan lain</p>
                <ul className="mt-3 divide-y divide-line">
                  {SERVICES.filter((s) => s.id !== slug).map((s) => (
                    <li key={s.id}>
                      <Link
                        to="/layanan/$slug"
                        params={{ slug: s.id }}
                        className="group flex items-center justify-between gap-3 py-3 text-sm font-bold hover:text-navy-bright"
                      >
                        {s.title}
                        <ArrowRight className="size-4 shrink-0 text-line-strong group-hover:text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <a
                  href={PROFILE_PDF}
                  download={PROFILE_FILENAME}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand"
                >
                  <Download className="size-4" />
                  Unduh company profile
                </a>
              </div>
            </aside>
          </div>
        </section>

        <CtaBand
          title="Ingin membahas pekerjaan ini?"
          note="Siapkan brief singkat dan kirim melalui WhatsApp. Jadwal serta biaya peninjauan dibicarakan bersama tim."
        >
          <Button asChild>
            <Link to="/kampanye-instalasi-listrik">Siapkan brief</Link>
          </Button>
          <Button asChild variant="outline-light">
            <a href="/#contact">Kirim brief</a>
          </Button>
        </CtaBand>
      </main>
    </MarketingShell>
  );
}
