import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  FeedbackLayer,
  MAIN_WA,
  SiteFooter,
  SiteHeader,
  WhatsAppFloat,
} from "@/components/site/chrome";
import { StickyCta } from "@/components/site/cta";
import { Button } from "@/components/ui/button";
import { PROFILE_FILENAME, PROFILE_PDF } from "@/lib/site-data";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-modal focus:bg-brand focus:px-3 focus:py-2 focus:text-paper"
      >
        Lewati ke konten
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <StickyCta />
      <WhatsAppFloat href={MAIN_WA} />
      <FeedbackLayer />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  breadcrumb?: { label: string; to?: "/" | "/profil-perusahaan" };
}) {
  return (
    <section className="blueprint relative overflow-hidden py-14 text-on-navy md:py-20">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-on-navy-muted">
            <Link to={breadcrumb.to ?? "/"} className="hover:text-paper">
              {breadcrumb.label}
            </Link>
            <span className="mx-2 text-on-navy-muted/60">/</span>
            <span className="text-paper">{title}</span>
          </nav>
        ) : null}
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-brand" />
          <p className="eyebrow text-brand-mist">{eyebrow}</p>
        </div>
        <h1 className="display mt-4 max-w-[22ch] text-[clamp(2.2rem,5.4vw,4rem)] text-paper">
          {title}
        </h1>
        <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-on-navy-muted md:text-lg">
          {lead}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/kampanye-instalasi-listrik">Diskusikan kebutuhan</Link>
          </Button>
          <Button asChild variant="outline-light">
            <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
              Unduh company profile
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
