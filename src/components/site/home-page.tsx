import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { FaqSection } from "@/components/site/faq-section";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import { JsonLd } from "@/lib/json-ld";
import { faqJsonLd, orgJsonLd } from "@/lib/seo";
import {
  ABOUT_FACTS,
  CATEGORY_LABEL,
  CERTIFICATIONS,
  CLIENTS,
  COMPANY,
  CONTACT_INTENTS,
  GALLERY,
  HOW_IT_WORKS,
  OFFICES,
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROJECTS,
  SERVICES,
  STATS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";
import { cn, waLink } from "@/lib/utils";
import { saveWebInquiry } from "@/lib/web-leads";

export function HomePage() {
  return (
    <main id="main">
      <JsonLd data={orgJsonLd()} />
      <JsonLd data={faqJsonLd()} />
      <Hero />
      <ClientBand />
      <SelectedWork />
      <Capabilities />
      <Process />
      <VendorPanel />
      <Company />
      <FaqSection />
      <Contact />
    </main>
  );
}

/* ───────────────────────────────────────────────────────────── HERO ─── */

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy-deep text-on-navy">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/project-rspad.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="drift size-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,10,43,0.97)_0%,rgba(8,10,43,0.86)_45%,rgba(8,10,43,0.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:px-8 md:pt-24 md:pb-14">
        <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-brand" />
                <p className="eyebrow text-brand-mist">
                  Kontraktor elektrikal · sejak {COMPANY.founded}
                </p>
              </div>
              <h1 className="display mt-5 text-[clamp(2.6rem,7.2vw,5.1rem)] text-paper">
                Instalasi listrik
                <br />
                rumah sakit,
                <br />
                <span className="text-brand-mist">pabrik &amp; gedung</span>
              </h1>
              <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-on-navy-muted md:text-lg">
                Panel, cubicle 20&nbsp;kV, tray, grounding sampai energize — dikerjakan tim sendiri,
                didokumentasikan per tahap, dan dilengkapi NIB, PKP, serta e-CHSEMS Pertamina EP
                yang aktif sampai 2027.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link to="/kampanye-instalasi-listrik">
                    Minta survey lokasi
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg">
                  <a href="#work">Lihat pekerjaan</a>
                </Button>
              </div>
              <p className="mt-4 text-sm text-on-navy-muted">
                Atau{" "}
                <a
                  href={waLink(
                    "Halo, saya ingin bertanya tentang pekerjaan instalasi listrik.",
                    COMPANY.waNumber,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-paper underline decoration-brand decoration-2 underline-offset-4"
                >
                  langsung WhatsApp
                </a>{" "}
                · Palembang &amp; Karawang
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:pb-2">
            <figure className="border-l-2 border-brand/70 pl-5">
              <figcaption className="eyebrow text-on-navy-muted">Di lapangan</figcaption>
              <p className="display-tight mt-3 text-2xl text-paper">Panel &amp; cubicle</p>
              <p className="mt-2 text-sm leading-relaxed text-on-navy-muted">
                Ruang panel tegangan menengah — titik yang paling sering diperiksa saat audit
                instalasi.
              </p>
              <p className="mt-3 text-xs text-on-navy-muted/80">
                Ilustrasi suasana kerja. Foto dokumentasi perusahaan ada di bagian pekerjaan.
              </p>
            </figure>
          </Reveal>
        </div>
      </div>

      {/* Data plate — scale, not serial numbers */}
      <div className="border-t border-paper/10 bg-navy-deep/60 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-paper/10 px-5 md:grid-cols-4 md:divide-x md:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="border-b border-paper/10 py-5 md:border-b-0 md:px-5 md:first:pl-0">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="display-tight block text-3xl text-paper tabular">{s.value}</span>
                <span className="mt-1 block text-[0.8rem] font-semibold text-brand-mist">
                  {s.label}
                </span>
                <span className="mt-0.5 block text-xs text-on-navy-muted">{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────── CLIENTS ─── */

function ClientBand() {
  const items = [...CLIENTS, ...CLIENTS];

  return (
    <section aria-label="Klien" className="border-b border-line bg-page-warm">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:gap-8 md:px-8">
        <p className="eyebrow shrink-0 text-muted">Dipercaya oleh</p>
        <div className="relative flex-1 overflow-hidden">
          <ul className="marquee-track items-center gap-10 md:gap-14">
            {items.map((c, i) => (
              <li
                key={`${c.name}-${i}`}
                className="shrink-0"
                aria-hidden={i >= CLIENTS.length}
              >
                <span className="display-tight text-2xl text-ink/70">{c.name}</span>
                <span className="ml-2 hidden text-xs text-muted sm:inline">{c.sector}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="flex shrink-0 items-center gap-2 text-xs font-semibold text-muted">
          <ShieldCheck className="size-4 text-navy-bright" aria-hidden="true" />
          e-CHSEMS Pertamina EP · s.d. 2027
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── WORK ─── */

function SectionHead({
  eyebrow,
  title,
  note,
  action,
  id,
  invert = false,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  action?: ReactNode;
  id?: string;
  invert?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-brand" />
          <p className={cn("eyebrow", invert ? "text-brand-mist" : "text-muted")}>{eyebrow}</p>
        </div>
        <h2
          id={id}
          className={cn(
            "display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)]",
            invert ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {note ? (
          <p className={cn("mt-3 text-sm leading-relaxed", invert ? "text-on-navy-muted" : "text-muted")}>
            {note}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

function SelectedWork() {
  const [lead, ...rest] = PROJECTS;

  return (
    <section id="work" aria-labelledby="work-title" className="bg-page py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          id="work-title"
          eyebrow="Portofolio"
          title="Pekerjaan yang bisa diperiksa"
          note="Fasilitas kesehatan, jaringan tegangan menengah, perumahan, dan panel. Setiap kartu merujuk ke dokumentasi perusahaan — bukan render atau contoh."
          action={
            <Link to="/profil-perusahaan" className="link-rule text-sm text-navy-bright">
              Semua dokumentasi
              <ArrowUpRight className="size-4" />
            </Link>
          }
        />

        {lead ? <LeadWorkCard project={lead} /> : null}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <WorkCard key={p.id} project={p} />
          ))}
        </div>

        <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <p className="max-w-3xl text-xs leading-relaxed text-muted">{WORK_FOOTNOTE}</p>
          <Link to="/kampanye-instalasi-listrik" className="link-rule text-sm text-ink">
            Punya pekerjaan serupa?
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function LeadWorkCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <article className="group grid overflow-hidden border border-line bg-card lg:grid-cols-[1.2fr_0.8fr]">
      <Link
        to="/proyek/$id"
        params={{ id: project.id }}
        className="relative block overflow-hidden bg-navy"
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          loading="eager"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = project.fallbackImage;
          }}
          className="aspect-[4/3] size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-full lg:min-h-[22rem]"
        />
        <span className="absolute top-0 left-0 bg-brand px-3 py-1.5 text-[0.7rem] font-bold tracking-wide text-paper uppercase">
          {CATEGORY_LABEL[project.category]}
        </span>
      </Link>

      <div className="flex flex-col justify-center p-6 md:p-9">
        <h3 className="display-tight text-[clamp(1.5rem,2.6vw,2.15rem)]">{project.title}</h3>
        <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
        <ul className="mt-5 grid gap-2 border-t border-line pt-5 text-sm text-ink-soft">
          {project.scope.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/proyek/$id"
            params={{ id: project.id }}
            className="link-rule text-sm text-navy-bright"
          >
            Lihat detail pekerjaan
            <ArrowRight className="size-4" />
          </Link>
          <span className="text-[0.7rem] text-muted">{project.sourceRef}</span>
        </div>
      </div>
    </article>
  );
}

function WorkCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-card">
      <Link
        to="/proyek/$id"
        params={{ id: project.id }}
        className="relative block overflow-hidden bg-navy"
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = project.fallbackImage;
          }}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-0 left-0 bg-brand px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-paper uppercase">
          {CATEGORY_LABEL[project.category]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug">{project.title}</h3>
        <p className="mt-1.5 text-sm text-muted">{project.subtitle}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            to="/proyek/$id"
            params={{ id: project.id }}
            className="link-rule text-sm text-navy-bright"
          >
            Detail
            <ArrowRight className="size-4" />
          </Link>
          <span className="text-[0.68rem] text-muted">{project.sourceRef}</span>
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────── CAPABILITIES ─── */

function Capabilities() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-page-warm py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            id="services-title"
            eyebrow="Layanan"
            title="Satu tim dari panel sampai energize"
            note="Pekerjaan elektrikal dikerjakan sendiri, bukan disubkontrakkan. Itu sebabnya urutan kerja dan dokumentasinya konsisten dari proyek ke proyek."
          />
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-3">
              {GALLERY.slice(0, 2).map((g) => (
                <figure key={g.id} className="overflow-hidden border border-line bg-card">
                  <img
                    src={g.image}
                    alt={g.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = g.fallbackImage;
                    }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-3 py-2 text-[0.7rem] text-muted">{g.title}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Foto: Company Profile 2025.</p>
          </div>
        </div>

        <Reveal stagger className="divide-y divide-line border-y border-line">
          {SERVICES.map((svc, i) => (
            <Link
              key={svc.id}
              to="/layanan/$slug"
              params={{ slug: svc.id }}
              className="group block px-1 py-7 transition-colors hover:bg-card md:px-5"
            >
              <div className="flex items-start gap-5">
                <span className="display-tight mt-1 text-lg text-brand tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-extrabold tracking-tight md:text-xl">{svc.title}</h3>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-line-strong transition-colors group-hover:text-brand" />
                  </div>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">{svc.subtitle}</p>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-ink-soft/80">
                    {svc.detail}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────── PROCESS ─── */

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="blueprint py-16 text-on-navy md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          id="process-title"
          eyebrow="Cara kerja"
          title="Empat tahap, dari brief sampai serah terima"
          note="Urutan yang sama dipakai untuk pekerjaan baru, perbaikan, maupun pekerjaan yang masuk lewat tender."
          invert
        />

        <ol className="grid border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((s) => (
            <li
              key={s.step}
              className="group relative border-b border-paper/15 py-8 sm:px-6 lg:border-b-0 lg:border-l lg:border-paper/15 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="display-tight block text-5xl text-brand/90 tabular">{s.step}</span>
              <h3 className="mt-4 text-base font-extrabold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-navy-muted">{s.body}</p>
              <span className="absolute top-0 left-0 h-[2px] w-0 bg-brand transition-[width] duration-500 group-hover:w-full" />
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-on-navy-muted">
          <span className="flex items-center gap-2">
            <Check className="size-4 text-brand-mist" aria-hidden="true" /> Penawaran tertulis
          </span>
          <span className="flex items-center gap-2">
            <Check className="size-4 text-brand-mist" aria-hidden="true" /> Laporan progres per tahap
          </span>
          <span className="flex items-center gap-2">
            <Check className="size-4 text-brand-mist" aria-hidden="true" /> Berita acara serah terima
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────── VENDOR PANEL ─── */

function VendorPanel() {
  return (
    <section id="docs" aria-labelledby="docs-title" className="bg-page py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 border border-line bg-card p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHead
              id="docs-title"
              eyebrow="Vendor & tender"
              title="Dokumen yang biasanya diminta"
              note="Kelengkapan administratif disiapkan lebih dulu, supaya proses vendor tidak tertahan di bagian dokumen."
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Unduh company profile
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Permintaan dokumen vendor BSM")}`}
                >
                  <Mail className="size-4" />
                  Minta salinan resmi
                </a>
              </Button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              PDF 8 halaman · profil, lingkup pekerjaan, dokumentasi, dan legalitas. Salinan resmi
              berstempel dikirim lewat email kantor.
            </p>
          </div>

          <dl className="divide-y divide-line border-y border-line">
            {CERTIFICATIONS.map((doc) => (
              <div key={doc.id} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <div>
                  <dt className="text-sm font-extrabold">{doc.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">{doc.description}</dd>
                </div>
                <dd className="text-xs font-bold whitespace-nowrap text-navy-bright sm:text-right">
                  {doc.meta}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────── COMPANY ─── */

function Company() {
  return (
    <section id="company" aria-labelledby="company-title" className="bg-page-warm py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionHead
            id="company-title"
            eyebrow="Perusahaan"
            title="Dua kantor, satu standar kerja"
            note={`${COMPANY.name} berdiri ${COMPANY.founded} dan bergerak di bidang ${COMPANY.focus}.`}
          />
          <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-ink-soft">
            Kami mengerjakan instalasi listrik untuk fasilitas yang tidak boleh berhenti: rumah sakit,
            pabrik, dan gedung yang beroperasi setiap hari. Fokus kami sederhana — pekerjaan rapi,
            urutan kerja yang jelas, dan dokumentasi yang bisa ditunjukkan saat diperiksa.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-px border-t border-line sm:grid-cols-2">
            {ABOUT_FACTS.map((f) => (
              <div key={f.label} className="border-b border-line py-4 sm:pr-5">
                <dt className="eyebrow text-muted">{f.label}</dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          <Link to="/profil-perusahaan" className="link-rule mt-6 text-sm text-navy-bright">
            Profil lengkap &amp; dokumentasi
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <Reveal stagger className="flex flex-col gap-4">
          {OFFICES.map((office) => (
            <article key={office.city} className="border border-line bg-card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-brand">{office.role}</p>
                  <h3 className="display-tight mt-2 text-2xl">{office.city}</h3>
                </div>
                <MapPin className="mt-1 size-5 shrink-0 text-line-strong" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{office.line}</p>
              <div className="mt-4 flex flex-col gap-1.5 text-sm">
                {office.phone ? (
                  <a href={`tel:${office.phone.replace(/\D/g, "")}`} className="flex items-center gap-2 font-semibold text-ink hover:text-navy-bright">
                    <Phone className="size-3.5 text-muted" aria-hidden="true" />
                    {office.phone}
                  </a>
                ) : null}
                <a href={`mailto:${office.email}`} className="flex items-center gap-2 break-all text-ink hover:text-navy-bright">
                  <Mail className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                  {office.email}
                </a>
              </div>
            </article>
          ))}
          <p className="text-xs leading-relaxed text-muted">
            Area kerja utama Sumatera Selatan dan Jawa Barat. Proyek di luar wilayah dibahas saat
            konfirmasi lingkup.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────── CONTACT ─── */

function Contact() {
  const showToast = useFeedback((s) => s.showToast);
  const [success, setSuccess] = useState(false);
  const [whatsAppHref, setWhatsAppHref] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const intent = String(fd.get("intent") ?? "").trim();
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      type: intent,
    };
    const next: Record<string, string> = {};
    if (!data.name) next.name = "Nama wajib diisi.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Email tidak valid.";
    if (!data.company) next.company = "Perusahaan wajib diisi.";
    if (!intent) next.intent = "Pilih keperluan.";
    if (!data.message) next.message = "Pesan wajib diisi.";
    setErrors(next);
    if (Object.keys(next).length) return;

    saveWebInquiry({ ...data, source: "contact_form" });
    const message = `Halo, saya ${data.name} dari ${data.company}. Keperluan: ${data.type}. Email: ${data.email}. Pesan: ${data.message}`;
    setWhatsAppHref(waLink(message, COMPANY.waNumber));
    form.reset();
    setSuccess(true);
    showToast("Brief disiapkan. Klik WhatsApp untuk mengirimkannya ke tim.");
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-navy text-on-navy">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHead
            id="contact-title"
            eyebrow="Kontak"
            title="Ceritakan pekerjaannya"
            note="Sebutkan jenis pekerjaan, lokasi, dan target jadwal. Untuk tender, lampirkan daftar dokumen yang diminta."
            invert
          />
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-mist" aria-hidden="true" />
              <span>
                <span className="block text-xs text-on-navy-muted">Telepon pusat</span>
                <a href={`tel:+${COMPANY.phoneNumber}`} className="font-semibold text-paper">
                  {COMPANY.phoneDisplay}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-brand-mist" aria-hidden="true" />
              <span>
                <span className="block text-xs text-on-navy-muted">WhatsApp</span>
                <a
                  href={waLink(
                    "Halo, saya ingin bertanya tentang pekerjaan instalasi listrik.",
                    COMPANY.waNumber,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-paper"
                >
                  {COMPANY.waDisplay}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-mist" aria-hidden="true" />
              <span>
                <span className="block text-xs text-on-navy-muted">Email kantor</span>
                <a href={`mailto:${COMPANY.email}`} className="font-semibold break-all text-paper">
                  {COMPANY.email}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-mist" aria-hidden="true" />
              <span>
                <span className="block text-xs text-on-navy-muted">Kantor</span>
                <span className="font-semibold text-paper">Palembang · Karawang</span>
              </span>
            </li>
          </ul>
          <p className="mt-6 max-w-[44ch] text-xs leading-relaxed text-on-navy-muted">
            Formulir ini menyimpan brief di browser Anda dan menyiapkan pesan WhatsApp. Tidak ada
            email otomatis yang terkirim sampai Anda menekan tombol kirim.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="bg-card p-6 text-ink md:p-8"
          aria-describedby="contact-form-note"
        >
          <p id="contact-form-note" className="eyebrow text-muted">
            Brief proyek
          </p>
          <h3 className="display-tight mt-2 text-2xl">Kirim ringkasan kebutuhan</h3>

          {success ? (
            <div className="mt-5 border-l-2 border-success bg-success-bg px-4 py-3 text-sm text-success">
              Brief sudah disiapkan. Klik tautan WhatsApp untuk mengirimkannya ke tim.
            </div>
          ) : null}
          {whatsAppHref ? (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-wa px-5 py-2 text-sm font-bold text-paper shadow-wa hover:brightness-105"
            >
              Kirim brief melalui WhatsApp
              <ArrowUpRight className="size-4" />
            </a>
          ) : null}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field id="cName" name="name" label="Nama" error={errors.name} />
            <Field id="cEmail" name="email" label="Email" type="email" error={errors.email} />
          </div>
          <Field id="cCompany" name="company" label="Perusahaan" error={errors.company} />
          <div className="mb-4">
            <label htmlFor="cIntent" className="mb-1.5 block text-xs font-bold text-muted uppercase">
              Keperluan
            </label>
            <select
              id="cIntent"
              name="intent"
              defaultValue=""
              className={cn(
                "w-full border-0 border-b-2 border-line-strong bg-transparent px-0 py-2.5 text-sm text-ink focus:border-brand focus:outline-none",
                errors.intent && "border-brand",
              )}
            >
              <option value="" disabled>
                Pilih keperluan
              </option>
              {CONTACT_INTENTS.map((item) => (
                <option key={item.id} value={item.label}>
                  {item.label}
                </option>
              ))}
            </select>
            {errors.intent ? <p className="mt-1 text-xs text-brand">{errors.intent}</p> : null}
          </div>
          <Field id="cMessage" name="message" label="Pesan" textarea error={errors.message} />
          <Button type="submit" size="block" className="mt-2">
            Kirim brief
            <ArrowRight className="size-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  textarea,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  error?: string;
}) {
  const cls = cn(
    "w-full border-0 border-b-2 border-line-strong bg-transparent px-0 py-2.5 text-sm text-ink transition-colors placeholder:text-muted/60 focus:border-brand focus:outline-none",
    error && "border-brand",
  );
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-muted uppercase">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} name={name} rows={4} className={cn(cls, "min-h-[92px] resize-y")} />
      ) : (
        <input id={id} name={name} type={type} className={cls} />
      )}
      {error ? <p className="mt-1 text-xs text-brand">{error}</p> : null}
    </div>
  );
}
