import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import {
  CAMPAIGN_CHECKS,
  COMPANY,
  PROJECT_TYPES,
} from "@/lib/site-data";
import { saveWebInquiry } from "@/lib/web-leads";
import { cn, waLink } from "@/lib/utils";

export function CampaignPage({
  waHref,
  setWaHref,
}: {
  waHref: string;
  setWaHref: (href: string) => void;
}) {
  const showToast = useFeedback((s) => s.showToast);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      type: String(fd.get("type") ?? "").trim(),
      loc: String(fd.get("loc") ?? "").trim(),
    };
    const next: Record<string, string> = {};
    if (!data.name) next.name = "Nama wajib diisi.";
    if (data.phone.replace(/\D/g, "").length < 8) next.phone = "Nomor WhatsApp tidak valid.";
    if (!data.type) next.type = "Pilih jenis proyek.";
    if (!data.loc) next.loc = "Lokasi wajib diisi.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const msg = `Halo, saya ${data.name} (${data.phone}) ingin minta penawaran untuk ${data.type} di ${data.loc}.`;
    saveWebInquiry({
      name: data.name,
      phone: data.phone,
      type: data.type,
      loc: data.loc,
      source: "campaign_lead",
    });
    setWaHref(waLink(msg, COMPANY.waNumber));
    e.currentTarget.reset();
    setSuccess(true);
    showToast("Permintaan tersimpan. Klik WhatsApp untuk menindaklanjuti.");
  }

  return (
    <main>
      <section className="blueprint relative overflow-hidden py-14 text-paper md:py-20">
        <div className="relative mx-auto grid max-w-6xl items-start gap-11 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <span className="mb-5 inline-block bg-brand px-3 py-1.5 text-[0.7rem] font-bold tracking-wide text-paper uppercase">
              Permintaan survey lokasi
            </span>
            <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)]">
              Survey instalasi listrik{" "}
              <span className="text-brand-mist">Palembang & Karawang</span>
            </h1>
            <ul className="mt-5 flex flex-col gap-2.5">
              {CAMPAIGN_CHECKS.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-on-navy-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-mist" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button asChild>
                <a href="#lead">Minta penawaran</a>
              </Button>
              <Button asChild variant="wa">
                <a href={waHref} target="_blank" rel="noreferrer">
                  Chat WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline-light">
                <Link to="/profil-perusahaan">Company profile</Link>
              </Button>
            </div>
          </div>
          <form
            id="lead"
            onSubmit={onSubmit}
            noValidate
            className="border border-paper/15 bg-card p-6 text-ink shadow-panel"
          >
            <h3 className="text-[1.05rem]">Ajukan survey & penawaran</h3>
            <p className="mt-1 mb-4 text-sm text-muted">
              Isi singkat, lalu kirim pesan melalui WhatsApp.
            </p>
            {success ? (
              <div className="mb-4 rounded-xl border border-success-line bg-success-bg p-4 text-sm text-success">
                Data brief disiapkan di browser. Klik tombol WhatsApp di bawah untuk mengirim pesan ke tim.
              </div>
            ) : null}
            <LeadField id="lName" name="name" label="Nama" error={errors.name} />
            <LeadField id="lPhone" name="phone" label="Nomor WhatsApp" error={errors.phone} />
            <div className="mb-4">
              <label htmlFor="lType" className="mb-1.5 block text-xs font-bold">
                Jenis proyek
              </label>
              <select
                id="lType"
                name="type"
                className={cn(
                  "w-full border-0 border-b-2 border-line-strong bg-transparent px-0 py-2.5 text-sm text-ink focus:border-brand focus:outline-none",
                  errors.type && "border-brand",
                )}
                defaultValue=""
              >
                <option value="" disabled>
                  Pilih…
                </option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.type ? <p className="mt-1 text-xs text-brand">{errors.type}</p> : null}
            </div>
            <LeadField id="lLoc" name="loc" label="Lokasi proyek" error={errors.loc} />
            <Button type="submit" size="block">
              Siapkan brief
            </Button>
            {success ? (
              <a href={waHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-wa px-4 py-3 text-sm font-bold text-paper shadow-wa">
                Kirim brief melalui WhatsApp
              </a>
            ) : null}
          </form>
        </div>
      </section>

      <section className="border-b border-line bg-page-warm">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-8 sm:grid-cols-4 md:px-8">
          {[
            ["2014", "Tahun berdiri"],
            ["NIB", "0220104260475"],
            ["KBLI 43211", "Instalasi listrik"],
            ["22 Des 2027", "e-CHSEMS Pertamina EP"],
          ].map(([n, l]) => (
            <div key={l} className="border-l-2 border-brand/70 pl-4">
              <dd className="display-tight text-2xl text-navy">{n}</dd>
              <dt className="mt-1 text-xs leading-relaxed text-muted">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 md:px-8">
        <p className="text-sm text-muted">
          Butuh dokumen tender?{" "}
          <Link to="/profil-perusahaan" className="font-bold text-navy-bright">
            Lihat & unduh company profile
          </Link>
          {" · "}
          <Link to="/" className="font-bold text-navy-bright">
            Lihat layanan & portofolio
          </Link>
        </p>
      </section>
    </main>
  );
}

function LeadField({
  id,
  name,
  label,
  error,
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
}) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        className={cn(
          "w-full border-0 border-b-2 border-line-strong bg-transparent px-0 py-2.5 text-sm text-ink transition-colors focus:border-brand focus:outline-none",
          error && "border-brand",
        )}
      />
      {error ? <p className="mt-1 text-xs text-brand">{error}</p> : null}
    </div>
  );
}
