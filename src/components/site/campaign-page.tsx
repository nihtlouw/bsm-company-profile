import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Download, MessageCircle, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import {
  CAMPAIGN_CHECKS,
  COMPANY,
  PROFILE_FILENAME,
  PROFILE_PDF,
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
    if (!data.name) next.name = "Nama PIC wajib diisi.";
    if (data.phone.replace(/\D/g, "").length < 8) next.phone = "Nomor WhatsApp tidak valid.";
    if (!data.type) next.type = "Pilih jenis proyek / pengadaan.";
    if (!data.loc) next.loc = "Lokasi fasilitas / proyek wajib diisi.";
    setErrors(next);
    if (Object.keys(next).length) {
      setSuccess(false);
      setWaHref(
        waLink(
          "Halo PT Berjaya Sukses Makmur, saya ingin membahas lingkup pekerjaan.",
          COMPANY.waNumber,
        ),
      );
      return;
    }

    const msg = [
      `Halo ${COMPANY.name},`,
      "",
      `Nama PIC: ${data.name}`,
      `No. WhatsApp: ${data.phone}`,
      `Lingkup Kebutuhan: ${data.type}`,
      `Lokasi Proyek: ${data.loc}`,
    ].join("\n");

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
    showToast("Brief disiapkan di browser. Silakan lanjutkan pengiriman melalui WhatsApp.");
  }

  return (
    <div>
      <section className="blueprint relative overflow-hidden border-b border-paper/10 py-14 text-on-navy md:py-20">
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <div className="inline-flex items-center gap-2 border border-paper/18 bg-paper/6 px-3.5 py-1.5 text-[0.72rem] font-extrabold tracking-[0.14em] text-paper uppercase">
              <ShieldCheck className="size-3.5 text-brand" aria-hidden="true" />
              Jalur Cepat Konsultasi Proyek & RFQ
            </div>

            <h1 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.5rem)] text-paper">
              Siapkan Brief Teknis Singkat.{" "}
              <span className="text-hero-accent">Lanjutkan di WhatsApp Resmi.</span>
            </h1>

            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-on-navy-muted">
              Sampaikan lingkup pekerjaan elektrikal 6–20 kV, panel/trafo, perpipaan migas,
              fabrikasi logam, atau pengadaan material beserta lokasi fasilitas Anda untuk ditindaklanjuti
              oleh tim engineering kami.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-paper/14 pt-5">
              {CAMPAIGN_CHECKS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-on-navy-muted">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#lead">Isi Formulir Brief</a>
              </Button>
              <Button asChild variant="wa" size="lg">
                <a href={waHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" />
                  Chat WhatsApp ({COMPANY.waDisplay})
                </a>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" />
                  Profil PDF
                </a>
              </Button>
            </div>
          </div>

          <form
            id="lead"
            onSubmit={onSubmit}
            noValidate
            className="border border-line bg-paper p-6 text-ink shadow-lift md:p-8"
          >
            <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
              Brief Cepat Proyek • Tanpa Simpan Data di Server
            </p>
            <h2 className="display mt-1.5 text-2xl text-navy">Ringkas Kebutuhan Anda</h2>
            <p className="mt-1.5 mb-5 text-xs leading-relaxed text-muted">
              Pesan disusun langsung di perangkat Anda tanpa dikirim ke server pihak ketiga. Setelah
              disiapkan, buka WhatsApp resmi untuk meneruskan brief beserta gambar kerja atau BoQ.
            </p>

            {success ? (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 flex items-start gap-2.5 border border-ok/30 bg-ok/8 p-3.5 text-xs font-semibold text-ok"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <span>
                  Brief telah siap. Tekan tombol hijau di bawah untuk membuka percakapan WhatsApp
                  resmi PT Berjaya Sukses Makmur.
                </span>
              </div>
            ) : null}

            <LeadField
              id="lName"
              name="name"
              label="Nama Anda / PIC"
              placeholder="Contoh: Budi Santoso"
              error={errors.name}
            />
            <LeadField
              id="lPhone"
              name="phone"
              label="Nomor WhatsApp Aktif"
              placeholder="Contoh: 0812xxxxxxxx"
              error={errors.phone}
            />

            <div className="mb-4">
              <label
                htmlFor="lType"
                className="mb-1.5 block text-xs font-extrabold tracking-wider text-navy uppercase"
              >
                Lingkup Pekerjaan / Pengadaan
              </label>
              <select
                id="lType"
                name="type"
                aria-invalid={Boolean(errors.type)}
                aria-describedby={errors.type ? "lType-error" : undefined}
                className={cn(
                  "w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-brand focus:outline-none",
                  errors.type && "border-brand",
                )}
                defaultValue=""
              >
                <option value="" disabled>
                  Pilih bidang layanan…
                </option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.type ? (
                <p id="lType-error" className="mt-1 text-xs font-semibold text-brand-deep">
                  {errors.type}
                </p>
              ) : null}
            </div>

            <LeadField
              id="lLoc"
              name="loc"
              label="Lokasi Fasilitas / Proyek"
              placeholder="Contoh: Kawasan Industri Karawang / Prabumulih"
              error={errors.loc}
            />

            <label className="mb-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
              <input
                type="checkbox"
                name="remember"
                className="mt-0.5 size-4 shrink-0 accent-navy"
              />
              <span>
                Simpan salinan brief di browser perangkat ini (opsional; hindari pada perangkat
                publik).
              </span>
            </label>

            <Button type="submit" size="block" disabled={!ready}>
              Siapkan Pesan Brief
            </Button>

            {success ? (
              <Button asChild variant="wa" size="block" className="mt-3">
                <a href={waHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" />
                  Kirim Brief melalui WhatsApp
                </a>
              </Button>
            ) : null}
          </form>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <dl className="mx-auto grid max-w-6xl divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            ["2014", "Berdiri Resmi", "Akta Pendirian 15 September 2014"],
            ["34+", "Kontrak Tercatat", "Rekam jejak migas, industri & gedung"],
            [COMPANY.echsemsNo, "e-CHSEMS Pertamina EP", "Risiko Sedang & Tinggi (s.d. Des 2027)"],
            [COMPANY.nib, "NIB & 21 KBLI Resmi", "ISO 9001 • 14001 • 45001 & SKTTK"],
          ].map(([val, title, sub]) => (
            <div key={title} className="px-6 py-6 md:px-8">
              <dd className="display text-2xl font-extrabold text-navy tabular">{val}</dd>
              <dt className="mt-1 text-sm font-extrabold text-ink">{title}</dt>
              <p className="mt-0.5 text-xs text-muted">{sub}</p>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-page-warm py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 md:px-8">
          <p className="text-sm font-semibold text-ink-soft">
            Membutuhkan kelengkapan dokumen registrasi vendor, akta, atau tabel pengalaman kerja?
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-extrabold tracking-wider uppercase">
            <Link
              to="/profil-perusahaan"
              className="inline-flex items-center gap-1.5 text-navy hover:text-brand"
            >
              Profil & Legalitas 21 KBLI <ArrowRight className="size-3.5" />
            </Link>
            <Link
              to="/portofolio"
              className="inline-flex items-center gap-1.5 text-brand hover:underline"
            >
              34 Riwayat Pekerjaan <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function LeadField({
  id,
  name,
  label,
  placeholder,
  error,
}: {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="mb-4">
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-extrabold tracking-wider text-navy uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={name === "phone" ? "tel" : "text"}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none",
          error && "border-brand",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs font-semibold text-brand-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}
