import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { FAQ } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<string | null>(FAQ[0]?.id ?? null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-page py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-brand" />
            <p className="eyebrow text-muted">FAQ</p>
          </div>
          <h2 id="faq-title" className="display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)]">
            Pertanyaan sebelum mulai
          </h2>
          <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-muted">
            Hal yang paling sering ditanyakan tim pengadaan, vendor, dan pengelola fasilitas.
          </p>
        </div>

        <Reveal className="border-t border-line">
          {FAQ.map((item) => {
            const expanded = open === item.id;
            return (
              <div key={item.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-${item.id}`}
                    className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                    onClick={() => setOpen(expanded ? null : item.id)}
                  >
                    <span
                      className={cn(
                        "text-[0.98rem] font-extrabold transition-colors",
                        expanded ? "text-navy-bright" : "text-ink group-hover:text-navy-bright",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                        expanded
                          ? "border-brand bg-brand text-paper"
                          : "border-line-strong text-muted group-hover:border-brand group-hover:text-brand",
                      )}
                      aria-hidden="true"
                    >
                      {expanded ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${item.id}`}
                  className={cn(
                    "grid overflow-hidden transition-all duration-300 ease-out",
                    expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] pr-10 pb-6 text-sm leading-relaxed text-ink-soft">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
