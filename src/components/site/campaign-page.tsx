import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import { CAMPAIGN_CHECKS, COMPANY, PROJECT_TYPES } from "@/lib/site-data";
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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Keep native GET submission disabled until the client-side WhatsApp handler is ready.
    setReady(true);
  }, []);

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
    if (Object.keys(next).length) {
      setSuccess(false);
      setWaHref(waLink("Halo BSM, saya ingin membahas lingkup pekerjaan.", COMPANY.waNumber));
      return;
    }

    const msg = `Halo, saya ${data.name} (${data.phone}) ingin membahas ${data.type} di ${data.loc}.`;
    if (fd.get("remember") === "on") {
      saveWebInquiry({
        name: data.name,
        phone: data.phone,
        type: data.type,
        loc: data.loc,
        source: "campaign_lead",
      });
    }
    setWaHref(waLink(msg, COMPANY.waNumber));
    e.currentTarget.reset();
    setSuccess(true);
    showToast("Brief disiapkan di browser. Kirim pesan secara manual melalui WhatsApp.");
  }

  return (
    <main id="main">
      <section className="blueprint relative overflow-hidden py-14 text-paper md:py-20">
        <div className="relative mx-auto grid max-w-6xl items-start gap-11 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <span className="mb-5 inline-block bg-brand px-3 py-1.5 text-[0.7rem] font-bold tracking-wide text-paper uppercase">
              Diskusi lingkup pekerjaan
            </span>
            <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)]">
              Mulai dengan brief singkat.{" "}
              <span className="text-brand-mist">Lanjutkan di WhatsApp.</span>
            </h1>
            <p className="mt-5 max-w-[56ch] text-sm leading-relaxed text-on-navy-muted">
              Sampaikan jenis pekerjaan dan lokasi. Ketersediaan, jadwal, dan biaya peninjauan
              dibahas setelah kebutuhan Anda dikonfirmasi.
            </p>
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
                <a href="#lead">Siapkan brief</a>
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
            <h2 className="text-[1.05rem] font-extrabold">Ringkas kebutuhan Anda</h2>
            <p className="mt-1 mb-4 text-sm text-muted">
              Pesan disiapkan di browser, bukan dikirim ke server kami. Penyimpanan salinan hanya
              terjadi jika Anda memilihnya. Buka WhatsApp lalu kirim pesan secara manual.
            </p>
            {success ? (
              <div
                role="status"
                aria-live="polite"
                className="mb-4 rounded-xl border border-success-line bg-success-bg p-4 text-sm text-success"
              >
                Brief disiapkan di browser. Tekan tautan WhatsApp, lalu kirim pesannya secara
                manual.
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
                aria-invalid={Boolean(errors.type)}
                aria-describedby={errors.type ? "lType-error" : undefined}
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
              {errors.type ? (
                <p id="lType-error" className="mt-1 text-xs text-brand-deep">
                  {errors.type}
                </p>
              ) : null}
            </div>
            <LeadField id="lLoc" name="loc" label="Lokasi proyek" error={errors.loc} />
            <label className="mb-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
              <input
                type="checkbox"
                name="remember"
                className="mt-0.5 size-5 shrink-0 accent-navy"
              />
              Simpan salinan brief di browser perangkat ini (opsional; jangan pada perangkat
              bersama).
            </label>
            <Button type="submit" size="block" disabled={!ready}>
              Siapkan pesan WhatsApp
            </Button>
            {success ? (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-wa-ink px-4 py-3 text-sm font-bold text-paper shadow-wa"
              >
                Kirim brief melalui WhatsApp
              </a>
            ) : null}
          </form>
        </div>
      </section>

      <section className="border-b border-line bg-page-warm">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-8 sm:grid-cols-4 md:px-8">
          {[
            ["2014", "Tahun akta pendirian"],
            ["02", "Alamat tercantum pada profil"],
            ["2026", "Edisi sumber presentasi"],
            ["NIB", "0220104260475 · status perlu verifikasi"],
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
        type={name === "phone" ? "tel" : "text"}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full border-0 border-b-2 border-line-strong bg-transparent px-0 py-2.5 text-sm text-ink transition-colors focus:border-brand focus:outline-none",
          error && "border-brand",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-brand-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}
