import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { CtaBand } from "@/components/site/cta";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { PageHero, SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  GALLERY_CATEGORIES,
  GALLERY_CATEGORY_LABEL,
  type SiteBundle,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function GalleryPage({ bundle }: { bundle: SiteBundle }) {
  const [category, setCategory] = useState<string>("semua");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === "semua") return bundle.gallery;
    return bundle.gallery.filter((g) => g.category === category);
  }, [bundle.gallery, category]);

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, filtered.length]);

  const currentItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Bab 10 • Dokumentasi Visual Lapangan & Bengkel"
        title="Galeri Dokumentasi Proyek, Pengujian FAT & Produk Fabrikasi"
        lead={`${bundle.gallery.length} dokumentasi foto pilihan dari kegiatan instalasi gardu 13,8 kV, ruang kubikel tegangan menengah, perpipaan migas, transmisi RIG Ramba Field, pengujian FAT bersama klien, hingga produk bengkel fabrikasi dan karoseri PT Berjaya Sukses Makmur.`}
        breadcrumb={{ label: "Galeri" }}
        image="/images/enhanced/proyek-inspeksi-heater-treater-enhanced.webp"
        fallbackImage="/images/enhanced/proyek-inspeksi-heater-treater-enhanced.jpg"
        imageAlt="Inspeksi Panel Kontrol & Heater Treater"
        imageBadge="Inspeksi Panel Kontrol & Heater Treater — Workshop FAT"
      />

      <section className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Arsip Dokumentasi Terkurasi"
            title="Telusuri Berdasarkan Bidang Pekerjaan"
            description="Klik pada foto mana pun untuk memperbesar tampilan beserta uraian kegiatan proyek dan hasil pekerjaan."
          />

          {/* Category Filter */}
          <div
            className="mt-7 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori galeri"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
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

          <p className="mt-4 text-xs text-muted">
            Menampilkan <strong className="text-ink tabular">{filtered.length}</strong> dokumentasi
            foto
          </p>

          {/* Photo Grid */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <figure
                key={item.id}
                className="group flex flex-col overflow-hidden border border-line bg-page-warm shadow-card transition-shadow hover:shadow-lift"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Perbesar foto: ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-navy text-left"
                >
                  <EnhancedPicture
                    webp={item.image}
                    jpg={item.fallbackImage}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/92 px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase tabular">
                    {GALLERY_CATEGORY_LABEL[item.category]}
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center bg-navy/85 text-paper opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {currentItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-modal flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden border border-paper/20 bg-navy-deep text-on-navy shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-paper/12 px-4 py-3 text-xs">
              <span className="font-extrabold tracking-wider text-hero-accent uppercase tabular">
                Dokumentasi {activeIndex + 1} / {filtered.length} •{" "}
                {GALLERY_CATEGORY_LABEL[currentItem.category]}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Tutup tampilan foto"
                className="inline-flex items-center gap-1 bg-paper/10 px-2.5 py-1 font-bold text-paper hover:bg-brand"
              >
                <X className="size-4" /> Tutup
              </button>
            </div>

            <div className="relative max-h-[72vh] overflow-hidden bg-black">
              <EnhancedPicture
                webp={currentItem.image}
                jpg={currentItem.fallbackImage}
                alt={currentItem.title}
                width={currentItem.width}
                height={currentItem.height}
                imgClassName="max-h-[72vh] w-full object-contain"
                priority
              />

              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-navy/85 text-paper hover:bg-brand"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-navy/85 text-paper hover:bg-brand"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="p-5">
              <h3 className="text-base font-extrabold text-paper">{currentItem.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-on-navy-muted">
                {currentItem.caption}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <CtaBand
        title="Membutuhkan Pekerjaan Serupa di Fasilitas Industri atau Lapangan Anda?"
        note="Hubungi kami untuk mendiskusikan gambar kerja, jadwal pelaksanaan, maupun kunjungan survei teknis."
      >
        <Button asChild size="lg">
          <Link to="/kontak">
            <MessageCircle className="size-4" />
            Diskusikan Proyek Sekarang
          </Link>
        </Button>
      </CtaBand>
    </SiteShell>
  );
}
