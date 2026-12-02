import { Link, useRouterState } from "@tanstack/react-router";
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { StickyCta } from "@/components/site/cta";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import {
  COMPANY,
  NAV,
  OFFICES,
  PROFILE_FILENAME,
  PROFILE_PDF,
  SERVICES,
} from "@/lib/site-data";
import { cn, waLink } from "@/lib/utils";

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center border p-1",
          light ? "border-paper/20 bg-paper" : "border-line bg-paper",
        )}
      >
        <img
          src="/logo-bsm.png"
          alt="Logo PT Berjaya Sukses Makmur"
          width={40}
          height={40}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block text-[0.95rem] font-extrabold tracking-[-0.02em]",
            light ? "text-paper" : "text-navy",
          )}
        >
          {COMPANY.name}
        </span>
        <span
          className={cn(
            "block text-[0.68rem] font-semibold tracking-[0.06em] uppercase",
            light ? "text-on-navy-muted" : "text-muted",
          )}
        >
          {COMPANY.tagline} • Est. {COMPANY.founded}
        </span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isNavActive = (to: string) => {
    if (to === "/") return pathname === "/";
    if (to === "/layanan") return pathname.startsWith("/layanan");
    if (to === "/portofolio") return pathname.startsWith("/portofolio") || pathname.startsWith("/proyek");
    return pathname.startsWith(to);
  };

  return (
    <>
      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      {/* Top Industrial Credential Bar (Desktop) */}
      <div className="hidden border-b border-paper/10 bg-navy-deep text-[0.72rem] text-on-navy-muted lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-2">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-paper">
              <ShieldCheck className="size-3.5 text-brand" aria-hidden="true" />
              e-CHSEMS Pertamina EP ({COMPANY.echsemsNo})
            </span>
            <span>ISO 9001 • ISO 14001 • ISO 45001</span>
            <span>NIB: {COMPANY.nib}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${COMPANY.emailHq}`}
              className="inline-flex items-center gap-1.5 hover:text-paper"
            >
              <Mail className="size-3.5 text-brand" aria-hidden="true" />
              {COMPANY.emailHq}
            </a>
            <a
              href={`tel:+${COMPANY.phoneNumber}`}
              className="inline-flex items-center gap-1.5 tabular hover:text-paper"
            >
              <Phone className="size-3.5 text-brand" aria-hidden="true" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-nav transition-[background-color,box-shadow] duration-150",
          scrolled
            ? "border-b border-line bg-paper/95 shadow-sm backdrop-blur-md"
            : "border-b border-line bg-paper",
        )}
      >
        <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <Link to="/" className="shrink-0" aria-label={COMPANY.name}>
            <BrandMark />
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 text-[0.86rem] font-bold transition-colors",
                    active ? "text-navy" : "text-ink-soft hover:text-navy",
                  )}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-3.5 bottom-0 h-[2.5px] bg-brand" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Button asChild variant="outline" size="sm">
              <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                <Download className="size-3.5" />
                Profil PDF
              </a>
            </Button>
            <Button asChild size="sm">
              <Link to="/kontak">
                <MessageCircle className="size-3.5" />
                Ajukan Penawaran
              </Link>
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            aria-controls="menu-mobile-bsm"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center border border-line text-navy hover:bg-page lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open ? (
          <div
            id="menu-mobile-bsm"
            className="border-t border-line bg-paper px-5 pt-3 pb-7 shadow-lift lg:hidden"
          >
            <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-line">
              {NAV.map((item) => {
                const active = isNavActive(item.to);
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-base font-bold",
                      active ? "text-brand" : "text-ink",
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="text-[0.68rem] font-extrabold tracking-wider text-brand uppercase">
                        Aktif
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Button asChild className="w-full">
                <Link to="/kontak" onClick={() => setOpen(false)}>
                  <MessageCircle className="size-4" />
                  Ajukan Penawaran / Tender
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Buku Profil PDF (10 Hal.)
                </a>
              </Button>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}

export function SiteFooter() {
  const hq = OFFICES[0];
  const branch = OFFICES[1];

  return (
    <footer className="border-t-[3px] border-brand bg-navy-deep text-on-navy">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 md:px-8 md:py-18">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.95fr_1.15fr_1.15fr]">
          {/* Column 1: Identity & Certifications */}
          <div>
            <BrandMark light />
            <p className="mt-4 text-sm leading-relaxed text-on-navy-muted">
              Perusahaan General Contractor & Supplier nasional sejak {COMPANY.founded}. Melayani
              konstruksi kelistrikan 6–20 kV, panel/trafo, mekanikal perpipaan migas, sistem
              hydrant, fabrikasi logam, serta pengadaan industri.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018", "e-CHSEMS PEP"].map((b) => (
                <span
                  key={b}
                  className="border border-paper/18 bg-paper/6 px-2.5 py-1 text-[0.68rem] font-bold tracking-wider text-paper uppercase"
                >
                  {b}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-on-navy-muted tabular">
              NIB: {COMPANY.nib} • AHU: {COMPANY.ahuNo}
            </p>
            <p className="mt-1 text-xs text-on-navy-muted tabular">
              e-CHSEMS: {COMPANY.echsemsNo} • 21 KBLI Aktif
            </p>
          </div>

          {/* Column 2: Sitemap & Services */}
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-paper uppercase">
              Navigasi & Layanan
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-on-navy-muted">
              <li>
                <Link to="/profil-perusahaan" className="hover:text-paper">
                  Profil, Visi Misi & Legalitas
                </Link>
              </li>
              <li>
                <Link to="/layanan" className="hover:text-paper">
                  5 Pilar Layanan Utama
                </Link>
              </li>
              <li>
                <a href="/layanan#our-product" className="hover:text-paper">
                  Katalog 16 Our Product
                </a>
              </li>
              {SERVICES.slice(0, 3).map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/layanan/$slug"
                    params={{ slug: s.slug }}
                    className="text-xs hover:text-paper"
                  >
                    → {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/portofolio" className="hover:text-paper">
                  9 Klaster & 34 Rekam Proyek
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="hover:text-paper">
                  Galeri 25 Dokumentasi
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-paper">
                  Kontak & Registrasi Vendor
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Head Office Palembang */}
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-paper uppercase">
              {hq.role}
            </p>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-on-navy-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{hq.line}</span>
            </p>
            <div className="mt-4 space-y-2 text-xs">
              {hq.phone && hq.phoneNumber ? (
                <a
                  href={`tel:+${hq.phoneNumber}`}
                  className="flex items-center gap-2 font-semibold text-paper tabular hover:text-brand-soft"
                >
                  <Phone className="size-3.5 text-brand" aria-hidden="true" />
                  Telp Kantor: {hq.phone}
                </a>
              ) : null}
              <a
                href={`mailto:${hq.email}`}
                className="flex items-center gap-2 font-semibold text-paper hover:text-brand-soft"
              >
                <Mail className="size-3.5 text-brand" aria-hidden="true" />
                {hq.email}
              </a>
              <a
                href={hq.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-[0.72rem] font-bold text-on-navy-muted hover:text-paper"
              >
                Buka di Google Maps <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          {/* Column 4: Branch Office Karawang */}
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-paper uppercase">
              {branch.role}
            </p>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-on-navy-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{branch.line}</span>
            </p>
            <div className="mt-4 space-y-2 text-xs">
              <a
                href={waLink(
                  "Halo PT Berjaya Sukses Makmur, saya ingin berkonsultasi mengenai kebutuhan proyek/pengadaan.",
                  branch.whatsappNumber,
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-semibold text-paper tabular hover:text-brand-soft"
              >
                <MessageCircle className="size-3.5 text-ok" aria-hidden="true" />
                WhatsApp Resmi: {branch.whatsappDisplay}
              </a>
              <a
                href={`mailto:${branch.email}`}
                className="flex items-center gap-2 font-semibold text-paper hover:text-brand-soft"
              >
                <Mail className="size-3.5 text-brand" aria-hidden="true" />
                {branch.email}
              </a>
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-[0.72rem] font-bold text-on-navy-muted hover:text-paper"
              >
                Buka di Google Maps <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-paper/12 pt-6 text-xs text-on-navy-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Sumber data: Company Profile Resmi PT Berjaya Sukses Makmur Edisi 2026 • Palembang &
            Karawang
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FeedbackLayer() {
  const toast = useFeedback((s) => s.toast);
  const modal = useFeedback((s) => s.modal);
  const closeModal = useFeedback((s) => s.closeModal);

  return (
    <>
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-toast -translate-x-1/2 border border-paper/20 bg-navy px-4 py-2.5 text-xs font-bold text-paper shadow-lift md:bottom-8"
        >
          {toast}
        </div>
      ) : null}

      {modal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bsm-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-modal flex items-center justify-center bg-navy-deep/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-line bg-paper p-6 shadow-lift"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="bsm-modal-title" className="display text-xl text-navy">
                {modal.title}
              </h3>
              <button
                type="button"
                aria-label="Tutup dialog"
                onClick={closeModal}
                className="inline-flex size-8 items-center justify-center border border-line text-ink hover:bg-page"
              >
                <X className="size-4" />
              </button>
            </div>
            {modal.kind === "doc" ? (
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{modal.description}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main id="konten-utama">{children}</main>
      <SiteFooter />
      <StickyCta />
      <FeedbackLayer />
    </div>
  );
}
