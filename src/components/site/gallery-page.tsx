import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteShell } from "@/components/site/chrome";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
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
      {/* ABOVE-THE-FOLD COMPACT VISUAL HEADER + INSTANT FILTER BAR */}
      <section className="border-b border-line bg-navy-deep pt-8 pb-7 text-on-navy md:pt-10 md:pb-8">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-hero-accent">
                Bukti Visual Lapangan, Ruang Panel & Workshop
              </p>
              <h1 className="display mt-1.5 text-[clamp(1.85rem,3.6vw,2.75rem)] text-paper">
                Galeri Dokumentasi Proyek & FAT
              </h1>
            </div>
            <p className="text-xs font-semibold text-on-navy-muted tabular">
              Menampilkan <strong className="text-paper">{filtered.length}</strong> dari{" "}
              {bundle.gallery.length} foto dokumentasi asli • Klik foto untuk inspeksi penuh
            </p>
          </div>

          {/* Instant Filter Pills */}
          <div
            className="mt-5 flex flex-wrap gap-2"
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
                    "px-3.5 py-2 text-xs font-extrabold tracking-wider uppercase transition-colors",
                    active
                      ? "bg-brand text-paper"
                      : "border border-paper/18 bg-paper/6 text-on-navy-muted hover:border-paper/40 hover:text-paper",
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURE VISUAL ASYMMETRIC BENTO WALL (NO REPETITIVE WHITE CARD BOXES!) */}
      <section className="bg-navy-deep pb-18">
        <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8 md:pt-8">
          <div className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[235px] lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const isSpotlight = category === "semua" && (idx === 0 || idx === 7 || idx === 15);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Perbesar foto: ${item.title}`}
                  className={cn(
                    "group relative overflow-hidden border border-paper/14 bg-navy text-left focus:outline-2 focus:outline-hero-accent",
                    isSpotlight ? "sm:col-span-2 sm:row-span-2" : "",
                  )}
                >
                  <EnhancedPicture
                    webp={item.image}
                    jpg={item.fallbackImage}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />

                  {/* Sleek dark visual overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/20 to-transparent transition-opacity duration-200 group-hover:from-navy-deep/96" />

                  <span className="absolute top-3 left-3 bg-navy-deep/88 px-2.5 py-1 text-[0.65rem] font-extrabold tracking-wider text-hero-accent uppercase">
                    {GALLERY_CATEGORY_LABEL[item.category]}
                  </span>

                  <span className="absolute top-3 right-3 inline-flex size-8 items-center justify-center bg-brand text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p
                      className={cn(
                        "font-extrabold text-paper",
                        isSpotlight ? "text-base md:text-lg" : "text-xs md:text-sm",
                      )}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-[0.7rem] text-on-navy-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Cross-Link Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-paper/16 bg-navy p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-extrabold text-paper">
                Ingin melihat konteks kontrak, klien, dan hasil teknis dari dokumentasi di atas?
              </p>
              <p className="mt-0.5 text-xs text-on-navy-muted">
                Buka halaman Portofolio untuk membaca studi kasus lengkap dan tabel 34 pengalaman kerja.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Button asChild variant="outline-light" size="sm">
                <Link to="/portofolio">Buka Studi Kasus</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/kontak">
                  <MessageCircle className="size-3.5" />
                  Konsultasi Proyek
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN ACCESSIBLE LIGHTBOX INSPECTOR */}
      {currentItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-modal flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden border border-paper/20 bg-navy-deep text-on-navy shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-paper/12 px-4 py-3 text-xs">
              <span className="font-extrabold tracking-wider text-hero-accent uppercase tabular">
                Foto {activeIndex + 1} / {filtered.length} •{" "}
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

            <div className="relative max-h-[70vh] overflow-hidden bg-black">
              <EnhancedPicture
                webp={currentItem.image}
                jpg={currentItem.fallbackImage}
                alt={currentItem.title}
                width={currentItem.width}
                height={currentItem.height}
                imgClassName="mx-auto max-h-[70vh] w-auto object-contain"
              />

              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-navy-deep/85 text-paper hover:bg-brand"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-navy-deep/85 text-paper hover:bg-brand"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-paper/12 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-extrabold text-paper">{currentItem.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-on-navy-muted">
                  {currentItem.caption}
                </p>
              </div>
              <Button asChild size="sm" className="shrink-0">
                <Link to="/kontak">Tanyakan Pekerjaan Serupa</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </SiteShell>
  );
}
