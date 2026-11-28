import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Download } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { MarketingShell, PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import {
  CATEGORY_LABEL,
  COMPANY,
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROJECTS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";

export const Route = createFileRoute("/proyek/$id")({
  loader: ({ params }) => {
    if (!PROJECTS.some((project) => project.id === params.id)) throw notFound();
  },
  notFoundComponent: () => (
    <MarketingShell>
      <main id="main" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h1 className="display text-3xl">Pekerjaan tidak ditemukan</h1>
        <p className="mt-3 text-sm text-muted">
          Rujukan tersebut tidak tersedia dalam profil publik saat ini.
        </p>
        <Link to="/" className="link-rule mt-5 inline-flex text-sm text-navy-bright">
          Kembali ke beranda
        </Link>
      </main>
    </MarketingShell>
  ),
  component: ProjectRoute,
  head: ({ params }) => {
    const p = PROJECTS.find((x) => x.id === params.id);
    return {
      meta: [
        {
          title: p ? `${p.title} — ${p.subtitle} | ${COMPANY.short}` : COMPANY.name,
        },
        {
          name: "description",
          content: p
            ? `${p.title}: ${p.subtitle}. ${p.solution}`
            : "Dokumentasi pekerjaan elektrikal PT Berjaya Sukses Makmur.",
        },
      ],
    };
  },
});

function ProjectRoute() {
  const { id } = Route.useParams();
  const p = PROJECTS.find((x) => x.id === id);

  if (!p) {
    return (
      <MarketingShell>
        <main id="main" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <h1 className="display text-3xl">Pekerjaan tidak ditemukan</h1>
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
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: p.title, path: `/proyek/${p.id}` },
          ])}
        />
        <PageHero
          eyebrow={CATEGORY_LABEL[p.category]}
          title={p.title}
          lead={p.background}
          breadcrumb={{ label: "Beranda" }}
        />

        <section className="bg-page py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <article>
              <figure>
                <img
                  src={p.image}
                  alt={`Ilustrasi ${p.title.toLowerCase()}, bukan foto proyek`}
                  width="1200"
                  height="800"
                  className="aspect-[4/3] w-full object-cover outline outline-1 -outline-offset-1 outline-line"
                />
                <figcaption className="mt-2 text-xs text-muted">
                  Ilustrasi jenis pekerjaan · bukan foto proyek. Rujukan teks: {p.sourceRef}.
                </figcaption>
              </figure>

              <h2 className="display mt-9 text-2xl">Apa yang tercantum</h2>
              <p className="mt-2.5 max-w-[62ch] text-[0.95rem] leading-relaxed text-ink-soft">
                {p.solution}
              </p>

              <h2 className="display mt-8 text-2xl">Catatan</h2>
              <p className="mt-2.5 max-w-[62ch] text-[0.95rem] leading-relaxed text-muted">
                {p.result}
              </p>
            </article>

            <aside className="h-fit border border-line bg-card p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-brand">{CATEGORY_LABEL[p.category]}</p>
              <h2 className="display-tight mt-2 text-2xl">{p.title}</h2>
              <p className="mt-1 text-sm text-muted">{p.subtitle}</p>

              <p className="eyebrow mt-6 text-muted">Lingkup</p>
              <ul className="mt-2.5 space-y-2 text-sm">
                {p.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <dl className="mt-6 border-t border-line pt-4 text-sm">
                <dt className="eyebrow text-muted">Rujukan</dt>
                <dd className="mt-1 font-semibold text-ink">{p.sourceRef}</dd>
              </dl>

              <Button asChild className="mt-6" size="block">
                <Link to="/kampanye-instalasi-listrik">
                  Diskusikan kebutuhan
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="mt-2.5" size="block">
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Unduh company profile
                </a>
              </Button>
              <p className="mt-4 text-xs leading-relaxed text-muted">{WORK_FOOTNOTE}</p>
            </aside>
          </div>
        </section>

        <CtaBand
          title="Punya fasilitas dengan kebutuhan serupa?"
          note="Sampaikan jenis pekerjaan, lokasi, dan target jadwal. Anda perlu mengirim pesan WhatsApp secara manual; rincian penawaran dibahas setelah itu."
        >
          <Button asChild>
            <a href="/#contact">Kirim brief</a>
          </Button>
        </CtaBand>
      </main>
    </MarketingShell>
  );
}
