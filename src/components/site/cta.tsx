import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, MessageCircle, Phone } from "lucide-react";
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
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="blueprint mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 px-6 py-9 text-on-navy md:flex-row md:items-center md:px-10 md:py-11">
        <div className="max-w-xl">
          <span className="h-[2px] w-8 bg-brand" />
          <h2 className="display mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] text-paper">{title}</h2>
          {note ? (
            <p className="mt-2.5 text-sm leading-relaxed text-on-navy-muted">{note}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

export function StickyCta() {
  const [show, setShow] = useState(false);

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
      setShow(window.scrollY > 420 && !contactVisible && !footerVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-cta border-t border-paper/10 bg-navy-deep/96 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-[transform,opacity] duration-200 md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-6xl gap-2 px-4">
        <Button asChild size="sm" className="flex-1">
          <Link to="/kampanye-instalasi-listrik">
            <MessageCircle className="size-4" />
            Brief
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline-light" className="flex-1">
          <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
            <Download className="size-4" />
            Profil
          </a>
        </Button>
        <Button asChild size="sm" variant="wa" className="flex-1">
          <a
            href={waLink("Halo BSM, saya ingin membahas kebutuhan pekerjaan.", COMPANY.waNumber)}
            target="_blank"
            rel="noreferrer"
          >
            <ArrowRight className="size-4" />
            WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}

export function InlineCta({ label = "Siapkan brief" }: { label?: string }) {
  return (
    <Button asChild>
      <Link to="/kampanye-instalasi-listrik">
        <Phone className="size-4" />
        {label}
      </Link>
    </Button>
  );
}
