import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Hammer, MessageCircle } from "lucide-react";
import { SiteShell } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/cta";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { PageHero, SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { FABRICATION_ITEMS, OUR_PRODUCT_SHOWCASE, type SiteBundle } from "@/lib/site-data";

export function ServicesPage({ bundle }: { bundle: SiteBundle }) {
  const fabItems =
    bundle.services.find((s) => s.slug === "fabrikasi-karoseri")?.fabricationItems ??
    FABRICATION_ITEMS;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Bidang Usaha & Solusi Teknis"
        title="Layanan Kontraktor Elektrikal, Mekanikal, Fabrikasi & General Supplier"
        lead="Menangani pekerjaan hulu-ke-hilir mulai dari pengadaan suku cadang spesifik, fabrikasi bengkel, konstruksi jaringan 6–20 kV, instalasi mekanikal perpipaan migas, hingga pengujian FAT dan pengurusan SLO."
        breadcrumb={{ label: "Layanan" }}
        image="/images/enhanced/proyek-panel-kubikel-mv-enhanced.webp"
        fallbackImage="/images/enhanced/proyek-panel-kubikel-mv-enhanced.jpg"
        imageAlt="Instalasi Panel & Kubikel Tegangan Menengah PT Berjaya Sukses Makmur"
        imageBadge="Ruang Panel & Kubikel MV Switchgear"
      />

      {/* ALL SERVICES DETAILED CARDS */}
      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl space-y-12 px-5 md:px-8">
          {bundle.services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid items-center gap-8 border border-line bg-page-warm p-6 shadow-card md:p-8 lg:grid-cols-12 lg:gap-10"
              >
                <div
                  className={
                    reversed
                      ? "lg:order-2 lg:col-span-5"
                      : "lg:col-span-5"
                  }
                >
                  <div className="overflow-hidden border border-line bg-navy">
                    <div className="aspect-[4/3] overflow-hidden">
                      <EnhancedPicture
                        webp={service.image}
                        jpg={service.fallbackImage}
                        alt={service.title}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={
                    reversed
                      ? "lg:order-1 lg:col-span-7"
                      : "lg:col-span-7"
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <span className="bg-navy px-2.5 py-1 text-xs font-extrabold tracking-wider text-paper tabular">
                      LAYANAN {service.pillarCode}
                    </span>
                    <span className="text-xs font-bold text-brand">{service.eyebrow}</span>
                  </div>

                  <h2 className="display mt-3 text-2xl text-navy md:text-3xl">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
                    {service.lead}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 border border-line bg-paper p-3 text-xs font-semibold text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button asChild size="sm">
                      <Link to="/layanan/$slug" params={{ slug: service.slug }}>
                        Buka Detail Layanan
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link to="/kontak">Minta Penawaran / BoQ</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BAB 09 OUR PRODUCT: 16 FABRICATION & KAROSERI CATALOG */}
      <section id="our-product" className="scroll-mt-24 border-t border-line bg-page py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Bab 09 • Our Product (Katalog Bengkel & Karoseri)"
            title="16 Produk Fabrikasi Logam, Tangki, Peralatan Pabrik & Cetakan Sipil"
            description="Daftar lengkap produk hasil pengerjaan fabrikasi presisi dan rekondisi karoseri di bengkel operasional PT Berjaya Sukses Makmur."
            rightSlot={
              <Button asChild variant="outline">
                <Link to="/galeri">Lihat Foto Produk di Galeri →</Link>
              </Button>
            }
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_PRODUCT_SHOWCASE.map((prod) => (
              <article
                key={prod.name}
                className="flex flex-col overflow-hidden border border-line bg-paper shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <EnhancedPicture webp={prod.image} jpg={prod.fallbackImage} alt={prod.name} />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {prod.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-navy">{prod.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{prod.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-xs font-extrabold tracking-[0.14em] text-navy uppercase">
            Indeks Lengkap 16 Item Katalog Our Product
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fabItems.map((item, idx) => (
              <div
                key={item.name}
                className="flex flex-col justify-between border border-line bg-paper p-4 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between text-[0.68rem] font-extrabold tracking-wider uppercase">
                    <span className="text-brand">{item.category}</span>
                    <span className="text-muted tabular">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 flex items-start gap-2 text-sm font-extrabold text-navy">
                    <Hammer className="mt-0.5 size-4 shrink-0 text-navy" aria-hidden="true" />
                    <span>{item.name}</span>
                  </p>
                </div>
                <span className="mt-3 text-[0.68rem] font-semibold text-muted tabular">
                  Katalog Bengkel BSM
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Konsultasikan Spesifikasi Teknis atau Kebutuhan Material Proyek Anda"
        note="Sampaikan lingkup pekerjaan elektrikal, mekanikal, fabrikasi, atau daftar part number pengadaan untuk kami pelajari."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Kirim RFQ / Diskusi Proyek
          </Link>
        </Button>
      </CtaBand>
    </SiteShell>
  );
}
