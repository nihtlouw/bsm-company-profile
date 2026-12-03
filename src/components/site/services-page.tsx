import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Hammer,
  MessageCircle,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { Button } from "@/components/ui/button";
import {
  FABRICATION_ITEMS,
  OUR_PRODUCT_SHOWCASE,
  type SiteBundle,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

const SERVICE_RFQ_SCOPE: Record<string, string> = {
  instalasi: "Instalasi / Upgrade Daya & Jaringan MV (6–20 kV)",
  panel: "Panel Switchgear, RMU & Transformator",
  "mekanikal-perpipaan": "Mekanikal, Perpipaan Migas & Sistem Hydrant",
  "general-supplier": "General Supplier / Suku Cadang Industri & Migas",
  "fabrikasi-karoseri": "Fabrikasi Logam, Tangki & Karoseri",
  commissioning: "FAT, Commissioning & Pemeliharaan",
  grounding: "Instalasi / Upgrade Daya & Jaringan MV (6–20 kV)",
};

const PRODUCT_FILTERS = [
  { id: "semua", label: "Semua (16 Item)" },
  { id: "Tangki & Bejana", label: "Tangki & Bejana" },
  { id: "Karoseri Armada", label: "Karoseri Armada" },
  { id: "Mesin Proses", label: "Mesin Proses Pabrik" },
  { id: "lainnya", label: "Alat Berat & Sipil" },
] as const;

export function ServicesPage({ bundle }: { bundle: SiteBundle }) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    bundle.services[0]?.slug ?? "instalasi",
  );
  const [prodFilter, setProdFilter] = useState<string>("semua");

  const activeService =
    bundle.services.find((s) => s.slug === selectedSlug) ?? bundle.services[0];

  const fabItems =
    bundle.services.find((s) => s.slug === "fabrikasi-karoseri")?.fabricationItems ??
    FABRICATION_ITEMS;

  const filteredProducts = useMemo(() => {
    if (prodFilter === "semua") return fabItems;
    if (prodFilter === "lainnya") {
      return fabItems.filter(
        (i) =>
          i.category !== "Tangki & Bejana" &&
          i.category !== "Karoseri Armada" &&
          i.category !== "Mesin Proses",
      );
    }
    return fabItems.filter((i) => i.category === prodFilter);
  }, [fabItems, prodFilter]);

  return (
    <SiteShell>
      {/* DISTINCT COMPACT CAPABILITY HEADER (NO GENERIC PHOTO HERO!) */}
      <section className="border-b border-line bg-paper pt-10 pb-10 md:pt-14 md:pb-12">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-muted"
          >
            <Link to="/" className="hover:text-navy">
              Beranda
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="font-bold text-navy">Layanan & Katalog Produk</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-brand">Matriks Kapabilitas Teknis & Produksi Bengkel</p>
              <h1 className="display mt-2.5 text-[clamp(2rem,4.2vw,3.15rem)] text-navy">
                Pilih Lingkup Jasa Engineering atau Produk Fabrikasi
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
                Halaman ini dirancang bagi tim engineering dan pengadaan untuk memeriksa rincian
                spesifikasi kerja, tahapan pengujian (FAT/SLO), serta katalog 16 produk bengkel
                sebelum meminta penawaran harga (BoQ/RFQ).
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href="#matriks-jasa"
                className="inline-flex items-center gap-2 bg-navy px-4 py-2.5 text-xs font-extrabold tracking-wider text-paper uppercase hover:bg-navy-deep"
              >
                <Wrench className="size-3.5 text-hero-accent" />
                7 Spesialisasi Jasa
              </a>
              <a
                href="#our-product"
                className="inline-flex items-center gap-2 border border-line-strong bg-page px-4 py-2.5 text-xs font-extrabold tracking-wider text-navy uppercase hover:border-brand hover:text-brand"
              >
                <Hammer className="size-3.5 text-brand" />
                16 Produk Bengkel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE MASTER-DETAIL ENGINEERING SPEC EXPLORER */}
      <section id="matriks-jasa" className="scroll-mt-24 bg-page py-12 md:py-18">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Master Selector (4 cols) */}
            <div className="border border-line bg-paper shadow-card lg:sticky lg:top-24 lg:col-span-4">
              <div className="border-b border-line bg-navy px-5 py-4 text-paper">
                <p className="text-[0.68rem] font-extrabold tracking-widest text-hero-accent uppercase">
                  Pilih Bidang Pekerjaan
                </p>
                <p className="mt-0.5 text-sm font-bold">7 Spesialisasi Konstruksi & Supply</p>
              </div>

              <div role="tablist" aria-label="Daftar spesialisasi layanan" className="divide-y divide-line">
                {bundle.services.map((svc) => {
                  const isSelected = svc.slug === activeService.slug;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedSlug(svc.slug)}
                      className={cn(
                        "flex w-full items-start gap-3.5 px-5 py-4 text-left transition-colors",
                        isSelected
                          ? "border-l-4 border-brand bg-page-warm"
                          : "hover:bg-page",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-6 shrink-0 items-center justify-center text-[0.68rem] font-extrabold tabular",
                          isSelected ? "bg-brand text-paper" : "bg-page text-navy",
                        )}
                      >
                        {svc.pillarCode}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "text-sm font-extrabold leading-snug",
                            isSelected ? "text-brand" : "text-navy",
                          )}
                        >
                          {svc.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[0.72rem] text-muted">
                          {svc.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Live Technical Specification Sheet (8 cols) */}
            {activeService ? (
              <article
                role="tabpanel"
                className="border border-line bg-paper shadow-lift lg:col-span-8"
              >
                {/* Spec Sheet Top Banner */}
                <div className="grid border-b border-line md:grid-cols-12">
                  <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-navy px-2.5 py-0.5 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase tabular">
                          KODE {activeService.pillarCode}
                        </span>
                        <span className="text-xs font-bold text-brand">
                          {activeService.eyebrow}
                        </span>
                      </div>
                      <h2 className="display mt-3 text-2xl text-navy md:text-3xl">
                        {activeService.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {activeService.lead}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Button asChild size="sm">
                        <a
                          href={`/kontak?scope=${encodeURIComponent(
                            SERVICE_RFQ_SCOPE[activeService.slug] ?? activeService.title,
                          )}`}
                        >
                          <MessageCircle className="size-4" />
                          Minta Penawaran / BoQ
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link to="/layanan/$slug" params={{ slug: activeService.slug }}>
                          Halaman Spesifikasi Penuh
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="relative min-h-[220px] bg-navy md:col-span-5">
                    <EnhancedPicture
                      webp={activeService.image}
                      jpg={activeService.fallbackImage}
                      alt={activeService.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Spec Sheet Body: Scope + Execution Steps */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xs font-extrabold tracking-[0.14em] text-navy uppercase">
                    Cakupan Pekerjaan & Spesifikasi Teknis
                  </h3>
                  <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {activeService.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 border border-line bg-page-warm p-3.5 text-xs font-semibold text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-line pt-6">
                    <h3 className="text-xs font-extrabold tracking-[0.14em] text-navy uppercase">
                      Standar Tahapan Pelaksanaan & Kendali Mutu
                    </h3>
                    <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                      {activeService.steps.map((st, idx) => (
                        <li
                          key={st}
                          className="flex items-start gap-3 border border-line bg-page p-3.5 text-xs"
                        >
                          <span className="font-extrabold text-brand tabular">
                            0{idx + 1}.
                          </span>
                          <span className="font-semibold text-ink">{st}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTERABLE WORKSHOP PRODUCT CATALOG (OUR PRODUCT) */}
      <section id="our-product" className="scroll-mt-24 border-t border-line bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-brand">Katalog Produksi Bengkel & Rekondisi</p>
              <h2 className="display mt-2 text-[clamp(1.75rem,3vw,2.45rem)] text-navy">
                16 Lini Produk Fabrikasi Logam, Tangki & Karoseri
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                Pemesanan unit fabrikasi baru maupun rekondisi peralatan pabrik dan armada dengan
                spesifikasi dimensi sesuai gambar kerja Anda.
              </p>
            </div>

            <Button asChild>
              <a
                href={`/kontak?scope=${encodeURIComponent("Fabrikasi Logam, Tangki & Karoseri")}&intent=${encodeURIComponent("Permintaan Harga Material / Fabrikasi (RFQ)")}`}
              >
                <Hammer className="size-4" />
                Pesan Fabrikasi Custom
              </a>
            </Button>
          </div>

          {/* 6 Visual Product Highlights */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_PRODUCT_SHOWCASE.map((prod) => (
              <article
                key={prod.name}
                className="flex flex-col overflow-hidden border border-line bg-page-warm shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture webp={prod.image} jpg={prod.fallbackImage} alt={prod.name} />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {prod.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-extrabold text-navy">{prod.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{prod.desc}</p>
                  </div>
                  <div className="mt-4 border-t border-line pt-3">
                    <a
                      href={`/kontak?scope=${encodeURIComponent("Fabrikasi Logam, Tangki & Karoseri")}`}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand uppercase hover:underline"
                    >
                      Minta Spesifikasi & Harga <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Filterable 16-Item Spec Table */}
          <div className="mt-12 border border-line bg-page p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-brand" aria-hidden="true" />
                <h3 className="text-sm font-extrabold tracking-wider text-navy uppercase">
                  Filter Daftar 16 Item Katalog Bengkel
                </h3>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
                {PRODUCT_FILTERS.map((pf) => {
                  const active = prodFilter === pf.id;
                  return (
                    <button
                      key={pf.id}
                      type="button"
                      onClick={() => setProdFilter(pf.id)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-extrabold uppercase transition-colors",
                        active
                          ? "bg-navy text-paper"
                          : "border border-line-strong bg-paper text-ink-soft hover:border-navy hover:text-navy",
                      )}
                    >
                      {pf.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <a
                  key={item.name}
                  href={`/kontak?scope=${encodeURIComponent("Fabrikasi Logam, Tangki & Karoseri")}`}
                  className="group flex items-center justify-between gap-3 border border-line bg-paper p-3.5 transition-colors hover:border-brand"
                >
                  <div>
                    <span className="text-[0.65rem] font-extrabold tracking-wider text-brand uppercase">
                      {item.category}
                    </span>
                    <p className="mt-0.5 text-xs font-extrabold text-navy group-hover:text-brand md:text-sm">
                      {item.name}
                    </p>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted group-hover:text-brand" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
