import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Download, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useFeedback, type ModalState } from "@/lib/feedback";
import { COMPANY, NAV, PROFILE_FILENAME, PROFILE_PDF, SERVICES } from "@/lib/site-data";
import { cn, waLink } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.id)];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <header
      id="siteHeader"
      className={cn(
        "sticky top-0 z-header border-b bg-page/92 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md transition-[border-color,box-shadow]",
        scrolled
          ? "border-line shadow-[0_12px_30px_-26px_rgba(9,14,34,0.55)]"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <Brand />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Utama">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              data-nav
              className={cn(
                "relative py-2 text-[0.82rem] font-bold tracking-wide uppercase transition-colors",
                active === item.id ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute -bottom-px left-0 h-[2px] bg-brand transition-[width] duration-300",
                  active === item.id ? "w-full" : "w-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`tel:+${COMPANY.phoneNumber}`}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-bold text-ink transition-colors hover:text-navy-bright 2xl:inline-flex"
          >
            <Phone className="size-4 text-brand" aria-hidden="true" />
            {COMPANY.phoneDisplay}
          </a>
          <Button asChild size="sm" className="hidden whitespace-nowrap sm:inline-flex">
            <a href="/#contact">Hubungi kami</a>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card lg:hidden"
            aria-expanded={open}
            aria-controls="mobilePanel"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobilePanel"
          className="border-t border-line bg-page px-5 pb-5 lg:hidden"
          aria-label="Mobile"
        >
          {[...NAV, { id: "docs", label: "Vendor & dokumen" }].map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="block border-b border-line py-3.5 text-sm font-bold uppercase tracking-wide"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE_PDF}
            download={PROFILE_FILENAME}
            className="flex items-center gap-2 border-b border-line py-3.5 text-sm font-bold uppercase tracking-wide"
            onClick={() => setOpen(false)}
          >
            <Download className="size-4 text-brand" aria-hidden="true" />
            Unduh company profile
          </a>
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild>
              <Link to="/kampanye-instalasi-listrik" onClick={() => setOpen(false)}>
                Siapkan brief
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:+${COMPANY.phoneNumber}`} onClick={() => setOpen(false)}>
                <Phone className="size-4" />
                {COMPANY.phoneDisplay}
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function CampaignHeader() {
  return (
    <header className="border-b border-paper/10 bg-navy-deep pt-[calc(16px+env(safe-area-inset-top,0px))] pb-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 md:px-8">
        <Brand light />
        <div className="flex items-center gap-5">
          <a
            href={`tel:+${COMPANY.phoneNumber}`}
            className="hidden items-center gap-1.5 text-sm font-semibold text-paper sm:inline-flex"
          >
            <Phone className="size-4" />
            {COMPANY.phoneDisplay}
          </a>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-navy-muted hover:text-paper"
          >
            <ArrowLeft className="size-4" />
            Kembali ke situs
          </Link>
        </div>
      </div>
    </header>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img
        src="/logo-bsm.png"
        alt=""
        className="h-9 w-auto outline outline-1 -outline-offset-1 outline-ink/10"
      />
      <span className="leading-none">
        <strong
          className={cn(
            "display-tight block text-[1.05rem] tracking-wide",
            light ? "text-paper" : "text-ink",
          )}
        >
          {COMPANY.name.replace("PT. ", "")}
        </strong>
        <span
          className={cn(
            "mt-1 block text-[0.65rem] font-semibold tracking-[0.14em] uppercase",
            light ? "text-on-navy-muted" : "text-muted",
          )}
        >
          {COMPANY.tagline}
        </span>
      </span>
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep pt-14 pb-8 text-on-navy-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr_1.1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo-bsm.png" alt="" className="h-10 w-auto" />
            <strong className="display-tight text-lg text-paper">
              {COMPANY.name.replace("PT. ", "")}
            </strong>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            General contractor &amp; supplier. Profil bersampul 2026 mencantumkan fokus elektrikal
            dan sipil serta dua alamat di Palembang dan Karawang.
          </p>
          <a
            href={PROFILE_PDF}
            download={PROFILE_FILENAME}
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-paper underline decoration-brand decoration-2 underline-offset-4"
          >
            <Download className="size-4" aria-hidden="true" />
            Unduh company profile
          </a>
        </div>

        <div>
          <h4 className="eyebrow mb-4 text-paper">Navigasi</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`/#${item.id}`} className="hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/profil-perusahaan" className="hover:text-paper">
                Company profile
              </Link>
            </li>
            <li>
              <Link to="/kampanye-instalasi-listrik" className="hover:text-paper">
                Siapkan brief
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4 text-paper">Layanan</h4>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to="/layanan/$slug" params={{ slug: s.id }} className="hover:text-paper">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4 text-paper">Kontak</h4>
          <address className="text-sm leading-relaxed not-italic">
            Palembang &amp; Karawang
            <br />
            <a href={`tel:+${COMPANY.phoneNumber}`} className="hover:text-paper">
              {COMPANY.phoneDisplay}
            </a>
            <br />
            <span className="text-xs">Telepon pusat yang tercantum dalam profil 2026</span>
          </address>
          <a
            href={waLink(
              "Halo, saya ingin bertanya tentang pekerjaan instalasi listrik.",
              COMPANY.waNumber,
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-paper hover:text-brand-mist"
          >
            WhatsApp {COMPANY.waDisplay}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-paper/10 px-5 pt-5 md:px-8">
        <p className="max-w-3xl text-[0.7rem] leading-relaxed text-on-navy-muted/80">
          Ringkasan pekerjaan mengacu pada presentasi perusahaan bersampul 2026. Nomor NIB
          0220104260475 tercantum pada slide 7; status dokumen dan hak pakai foto belum
          diverifikasi. Untuk penawaran atau salinan resmi terbaru, hubungi tim melalui WhatsApp.
        </p>
        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs">
          <span>
            &copy; {new Date().getFullYear()} {COMPANY.short}.
          </span>
          <span>Electrical engineering &amp; installation</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed right-5 bottom-[calc(20px+env(safe-area-inset-bottom,0px))] z-float hidden size-14 items-center justify-center rounded-full bg-wa-ink text-paper shadow-wa transition-transform duration-150 hover:scale-105 md:flex"
      aria-label="Chat WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
        <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.5 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35A9.96 9.96 0 0 0 12.04 22c5.52 0 10-4.48 10-10 0-2.67-1.04-5.18-2.99-7.09zM12.04 20.15c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.06.8.82-2.98-.2-.31A8.13 8.13 0 0 1 3.9 12c0-4.48 3.65-8.12 8.14-8.12 2.17 0 4.21.85 5.75 2.38a8.08 8.08 0 0 1 2.38 5.75c0 4.48-3.65 8.14-8.13 8.14zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.29.18-.53.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.11-.49.11-.11.24-.29.37-.43.12-.14.16-.24.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.2 3.7.59.25 1.04.41 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
      </svg>
    </a>
  );
}

export function FeedbackLayer() {
  const modal = useFeedback((s) => s.modal);
  const toast = useFeedback((s) => s.toast);
  const closeModal = useFeedback((s) => s.closeModal);

  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const closeButton = document.querySelector<HTMLButtonElement>("[data-modal-close]");
    closeButton?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      // The close button is the only focusable control in the current modal.
      if (e.key === "Tab") {
        e.preventDefault();
        closeButton?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [modal, closeModal]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-modal flex items-center justify-center bg-navy-deep/70 p-5 backdrop-blur-sm transition-opacity duration-200",
          modal ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        {modal ? <ModalBox modal={modal} onClose={closeModal} /> : null}
      </div>
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed bottom-7 left-1/2 z-toast -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-paper shadow-toast transition-[opacity,transform] duration-200",
          toast ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        )}
      >
        {toast}
      </div>
    </>
  );
}

function ModalBox({ modal, onClose }: { modal: Exclude<ModalState, null>; onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="max-h-[85vh] w-full max-w-lg overflow-auto border border-line bg-card p-7 shadow-card"
    >
      <button
        type="button"
        data-modal-close
        onClick={onClose}
        className="float-right flex size-11 items-center justify-center text-2xl leading-none text-muted"
        aria-label="Tutup"
      >
        ×
      </button>
      {modal.kind === "case" ? (
        <>
          <p className="eyebrow text-navy-bright">{modal.category}</p>
          <h3 id="modal-title" className="display-tight mt-2 clear-both text-2xl">
            {modal.title}
          </h3>
          <ModalSection title="Latar belakang" body={modal.background} />
          <ModalSection title="Pendekatan" body={modal.solution} />
          <ModalSection title="Catatan" body={modal.result} />
        </>
      ) : null}
      {modal.kind === "gallery" ? (
        <>
          <p className="eyebrow text-navy-bright">Ilustrasi kategori</p>
          <h3 id="modal-title" className="display-tight mt-2 clear-both text-2xl">
            {modal.title}
          </h3>
          <img
            src={modal.image}
            alt={modal.title}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = modal.fallbackImage;
            }}
            className="mt-4 aspect-square w-full object-cover outline outline-1 -outline-offset-1 outline-line"
          />
          <p className="mt-3 text-sm text-muted">{modal.caption}</p>
        </>
      ) : null}
      {modal.kind === "doc" ? (
        <>
          <p className="eyebrow text-navy-bright">Rujukan dokumen</p>
          <h3 id="modal-title" className="display-tight mt-2 clear-both text-2xl">
            {modal.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">{modal.description}</p>
          <p className="mt-3 text-sm text-ink">
            Mintalah salinan terbaru melalui WhatsApp dan verifikasi keasliannya.
          </p>
        </>
      ) : null}
    </div>
  );
}

function ModalSection({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-5 border-t border-line pt-4">
      <h5 className="eyebrow text-muted">{title}</h5>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}

export const MAIN_WA = waLink(
  "Halo, saya ingin bertanya tentang layanan Berjaya Sukses Makmur.",
  COMPANY.waNumber,
);
export const CAMPAIGN_WA = waLink(
  "Halo, saya ingin mengajukan pertanyaan atau penawaran untuk pekerjaan elektrikal.",
  COMPANY.waNumber,
);
