import { Link, useRouterState } from "@tanstack/react-router";
import { Download, FileText, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { COMPANY, PROFILE_FILENAME, PROFILE_PDF } from "@/lib/site-data";
import { cn, waLink } from "@/lib/utils";

export function CtaBand({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-page px-5 py-14 md:px-8 md:py-20">
      <div className="blueprint mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-l-4 border-brand px-6 py-10 text-on-navy shadow-lift md:flex-row md:items-center md:px-12 md:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.16em] text-hero-accent uppercase">
            Undangan Tender • Prakualifikasi Vendor • RFQ
          </p>
          <h2 className="display mt-2.5 text-[clamp(1.55rem,2.8vw,2.25rem)] text-paper">
            {title}
          </h2>
          {note ? (
            <p className="mt-3 text-sm leading-relaxed text-on-navy-muted md:text-base">{note}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

export function StickyCta() {
  const [show, setShow] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isFormRoute =
    pathname.startsWith("/kontak") || pathname.startsWith("/kampanye-instalasi-listrik");

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const contactVisible = contact
        ? contact.getBoundingClientRect().top < window.innerHeight - 80
        : false;
      const footer = document.querySelector("footer");
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 80
        : false;
      setShow(window.scrollY > 360 && !contactVisible && !footerVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating WhatsApp Quick Button */}
      <a
        href={waLink(
          "Halo PT Berjaya Sukses Makmur, saya ingin mendiskusikan kebutuhan proyek / pengadaan.",
          COMPANY.waNumber,
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Hubungi PT Berjaya Sukses Makmur via WhatsApp"
        className={cn(
          "fixed right-6 bottom-6 z-cta hidden items-center gap-2.5 border border-paper/20 bg-wa px-4 py-3 text-xs font-extrabold tracking-wide text-paper shadow-lift transition-all duration-200 hover:bg-wa-hover md:inline-flex",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <MessageCircle className="size-4" />
        <span>WhatsApp Proyek</span>
      </a>

      {/* Mobile Bottom Action Bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-cta border-t border-paper/12 bg-navy-deep/96 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-[transform,opacity] duration-200 md:hidden",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <div className="mx-auto flex max-w-6xl gap-2 px-4">
          {!isFormRoute ? (
            <Button asChild size="sm" className="flex-1">
              <Link to="/kontak">
                <FileText className="size-4" />
                RFQ / Tender
              </Link>
            </Button>
          ) : null}
          <Button asChild size="sm" variant="outline-light" className="flex-1">
            <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
              <Download className="size-4" />
              Profil PDF
            </a>
          </Button>
          <Button asChild size="sm" variant="wa" className="flex-1">
            <a
              href={waLink(
                "Halo PT Berjaya Sukses Makmur, saya ingin berkonsultasi mengenai kebutuhan pekerjaan.",
                COMPANY.waNumber,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}

export function InlineCta({ label = "Ajukan Penawaran" }: { label?: string }) {
  return (
    <Button asChild>
      <Link to="/kontak">
        <Phone className="size-4" />
        {label}
      </Link>
    </Button>
  );
}
