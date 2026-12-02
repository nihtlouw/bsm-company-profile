import { Link } from "@tanstack/react-router";
import { ChevronRight, Download, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/site/chrome";
import { EnhancedPicture } from "@/components/site/enhanced-picture";
import { Button } from "@/components/ui/button";
import { PROFILE_FILENAME, PROFILE_PDF } from "@/lib/site-data";

export function MarketingShell({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  image,
  fallbackImage,
  imageAlt,
  imageBadge,
  hideDefaultActions = false,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  breadcrumb?: {
    label: string;
    to?: "/" | "/profil-perusahaan" | "/layanan" | "/portofolio" | "/galeri" | "/kontak";
  };
  image?: string;
  fallbackImage?: string;
  imageAlt?: string;
  imageBadge?: string;
  hideDefaultActions?: boolean;
}) {
  return (
    <section className="blueprint relative overflow-hidden border-b border-paper/10 py-14 text-on-navy md:py-20">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        {breadcrumb ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-on-navy-muted"
          >
            <Link to="/" className="hover:text-paper">
              Beranda
            </Link>
            {breadcrumb.to && breadcrumb.to !== "/" ? (
              <>
                <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
                <Link to={breadcrumb.to} className="hover:text-paper">
                  {breadcrumb.label}
                </Link>
              </>
            ) : null}
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <span className="text-paper">{title}</span>
          </nav>
        ) : null}

        <div
          className={
            image
              ? "grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]"
              : "max-w-3xl"
          }
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 bg-brand" />
              <p className="eyebrow text-hero-accent">{eyebrow}</p>
            </div>
            <h1 className="display mt-4 text-[clamp(2rem,4.6vw,3.45rem)] text-paper">
              {title}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-on-navy-muted md:text-lg">
              {lead}
            </p>
            {!hideDefaultActions ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/kontak">
                    <MessageCircle className="size-4" />
                    Ajukan Penawaran / RFQ
                  </Link>
                </Button>
                <Button asChild variant="outline-light">
                  <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                    <Download className="size-4" />
                    Unduh Company Profile
                  </a>
                </Button>
              </div>
            ) : null}
          </div>

          {image ? (
            <figure className="relative overflow-hidden border border-paper/20 bg-navy-deep shadow-lift">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EnhancedPicture
                  webp={image}
                  jpg={fallbackImage}
                  alt={imageAlt ?? title}
                  priority
                  className="h-full w-full"
                />
              </div>
              {imageBadge ? (
                <figcaption className="border-t border-paper/12 bg-navy-deep/95 px-4 py-2.5 text-xs font-semibold text-on-navy-muted">
                  <span className="mr-2 inline-block size-2 bg-brand" />
                  {imageBadge}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2.5">
          <span className="h-[2.5px] w-7 bg-brand" />
          <p className="eyebrow text-brand">{eyebrow}</p>
        </div>
        <h2 className="display mt-2.5 text-[clamp(1.65rem,3vw,2.45rem)] text-navy">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
