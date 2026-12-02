import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SiteShell } from "@/components/site/chrome";
import { PageHero, SectionHeading } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import {
  COMPANY,
  CONTACT_INTENTS,
  PROJECT_TYPES,
  type SiteBundle,
} from "@/lib/site-data";
import { cn, mailtoLink, waLink } from "@/lib/utils";

export function ContactPage({ bundle }: { bundle: SiteBundle }) {
  const [intent, setIntent] = useState<string>(CONTACT_INTENTS[0].label);
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [senderName, setSenderName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [location, setLocation] = useState("");
  const [targetRegion, setTargetRegion] = useState<"hq" | "branch">("hq");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const params = new URLSearchParams(window.location.search);
    const qsScope = params.get("scope");
    const qsIntent = params.get("intent");
    const qsRegion = params.get("region");
    if (qsScope && PROJECT_TYPES.includes(qsScope as (typeof PROJECT_TYPES)[number])) {
      setProjectType(qsScope);
    }
    if (qsIntent && CONTACT_INTENTS.some((i) => i.label === qsIntent)) {
      setIntent(qsIntent);
    }
    if (qsRegion === "hq" || qsRegion === "branch") {
      setTargetRegion(qsRegion);
    }
  }, []);

  const selectedOffice =
    targetRegion === "hq" ? bundle.offices[0] : (bundle.offices[1] ?? bundle.offices[0]);

  const composeMessage = () => {
    const lines = [
      `Halo ${COMPANY.name} (${selectedOffice.city}),`,
      "",
      `Keperluan: ${intent}`,
      `Bidang Pekerjaan: ${projectType}`,
      senderName.trim() ? `Nama PIC: ${senderName.trim()}` : null,
      companyName.trim() ? `Perusahaan / Instansi: ${companyName.trim()}` : null,
      location.trim() ? `Lokasi Proyek: ${location.trim()}` : null,
      notes.trim() ? `Rincian Kebutuhan:\n${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmitWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = waLink(composeMessage(), COMPANY.waNumber);
    setFeedback("Membuka draf pesan di WhatsApp resmi PT Berjaya Sukses Makmur…");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSendEmail = () => {
    const targetEmail = selectedOffice.email || COMPANY.emailHq;
    const subject = `[RFQ / Inquiry Website] ${intent} — ${companyName.trim() || "Calon Mitra"}`;
    const href = mailtoLink(targetEmail, subject, composeMessage());
    setFeedback(`Membuka aplikasi email menuju ${targetEmail}…`);
    window.location.href = href;
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Hubungi Tim Engineering & Tender"
        title="Kontak Kantor Palembang & Karawang"
        lead="Kirimkan undangan tender, dokumen prakualifikasi vendor, permintaan penawaran harga (RFQ), atau jadwal survei lokasi melalui jalur komunikasi resmi PT Berjaya Sukses Makmur."
        breadcrumb={{ label: "Kontak" }}
        hideDefaultActions
      />

      <section id="contact" className="bg-paper py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT: RFQ & TENDER BRIEF COMPOSER */}
            <div className="border border-line bg-page-warm p-6 shadow-card md:p-8">
              <p className="text-xs font-extrabold tracking-[0.14em] text-brand uppercase">
                Formulir Brief Cepat • Tanpa Simpan Data Pribadi di Server
              </p>
              <h2 className="display mt-2 text-2xl text-navy md:text-3xl">
                Siapkan Pesan RFQ / Konsultasi Teknis
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Isi ringkasan kebutuhan Anda di bawah ini, lalu teruskan langsung ke WhatsApp resmi
                atau alamat email kantor tujuan beserta lampiran BoQ/gambar kerja Anda.
              </p>

              <form onSubmit={handleSubmitWhatsApp} className="mt-6 space-y-5">
                {/* Target Office Selector */}
                <div>
                  <label className="block text-xs font-extrabold tracking-wider text-navy uppercase">
                    Tujuan Koordinasi Wilayah
                  </label>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setTargetRegion("hq")}
                      className={cn(
                        "border p-3 text-left transition-colors",
                        targetRegion === "hq"
                          ? "border-navy bg-navy text-paper"
                          : "border-line-strong bg-paper text-ink hover:border-navy",
                      )}
                    >
                      <span className="block text-xs font-extrabold uppercase">
                        Kantor Pusat Palembang
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[0.7rem]",
                          targetRegion === "hq" ? "text-on-navy-muted" : "text-muted",
                        )}
                      >
                        Sumatera Selatan, Jambi & Hulu Migas
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetRegion("branch")}
                      className={cn(
                        "border p-3 text-left transition-colors",
                        targetRegion === "branch"
                          ? "border-navy bg-navy text-paper"
                          : "border-line-strong bg-paper text-ink hover:border-navy",
                      )}
                    >
                      <span className="block text-xs font-extrabold uppercase">
                        Kantor Cabang Karawang
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[0.7rem]",
                          targetRegion === "branch" ? "text-on-navy-muted" : "text-muted",
                        )}
                      >
                        Karawang, Cikarang, Jakarta & Jawa Barat
                      </span>
                    </button>
                  </div>
                </div>

                {/* Intent Selector */}
                <div>
                  <label
                    htmlFor="rfq-intent"
                    className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                  >
                    Jenis Keperluan
                  </label>
                  <select
                    id="rfq-intent"
                    value={intent}
                    onChange={(e) => setIntent(e.target.value)}
                    className="mt-1.5 w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-brand focus:outline-none"
                  >
                    {CONTACT_INTENTS.map((item) => (
                      <option key={item.id} value={item.label}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Type Selector */}
                <div>
                  <label
                    htmlFor="rfq-scope"
                    className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                  >
                    Lingkup Layanan / Material
                  </label>
                  <select
                    id="rfq-scope"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-1.5 w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-brand focus:outline-none"
                  >
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                    >
                      Nama Anda / PIC
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                    >
                      Nama Perusahaan / Instansi
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Contoh: PT Industri Nusantara"
                      className="mt-1.5 w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-location"
                    className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                  >
                    Lokasi Fasilitas / Proyek
                  </label>
                  <input
                    id="rfq-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Contoh: Kawasan Industri GIIC Cikarang / Prabumulih"
                    className="mt-1.5 w-full border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-notes"
                    className="block text-xs font-extrabold tracking-wider text-navy uppercase"
                  >
                    Uraian Singkat Kebutuhan / Kapasitas kVA / Spesifikasi
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tuliskan kapasitas daya, jenis peralatan, nomor part, atau target jadwal pelaksanaan…"
                    className="mt-1.5 w-full border border-line-strong bg-paper p-3.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <Button type="submit" variant="wa" size="lg" className="w-full" disabled={!ready}>
                    <MessageCircle className="size-4" />
                    Kirim Brief via WhatsApp
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={handleSendEmail}
                  >
                    <Send className="size-4" />
                    Kirim Brief via Email
                  </Button>
                </div>
                <p className="text-[0.72rem] leading-relaxed text-muted tabular">
                  Tujuan pengiriman otomatis:{" "}
                  <strong className="font-bold text-ink">WhatsApp {COMPANY.waDisplay}</strong> atau{" "}
                  <strong className="font-bold text-ink">{selectedOffice.email}</strong> (
                  {selectedOffice.city}).
                </p>

                {feedback ? (
                  <p
                    role="status"
                    className="flex items-center gap-2 border border-ok/30 bg-ok/8 px-3.5 py-2.5 text-xs font-semibold text-ok"
                  >
                    <CheckCircle2 className="size-4 shrink-0" />
                    {feedback}
                  </p>
                ) : null}
              </form>
            </div>

            {/* RIGHT: VERIFIED OFFICE CARDS */}
            <div className="space-y-6">
              {bundle.offices.map((office) => (
                <div
                  key={office.id}
                  className="border border-line bg-paper p-6 shadow-card md:p-7"
                >
                  <span className="inline-block bg-navy px-2.5 py-1 text-[0.68rem] font-extrabold tracking-wider text-paper uppercase">
                    {office.role}
                  </span>
                  <h3 className="display mt-3 text-2xl text-navy">{office.city}</h3>

                  <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{office.line}</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">{office.notes}</p>

                  <div className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
                    {office.phone && office.phoneNumber ? (
                      <a
                        href={`tel:+${office.phoneNumber}`}
                        className="flex items-center gap-2.5 font-bold text-ink tabular hover:text-brand"
                      >
                        <Phone className="size-4 text-brand" aria-hidden="true" />
                        Telepon Kantor: {office.phone}
                      </a>
                    ) : null}

                    <a
                      href={waLink(
                        `Halo PT Berjaya Sukses Makmur (${office.city}), saya ingin berkonsultasi mengenai kebutuhan proyek.`,
                        office.whatsappNumber,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 font-bold text-ink tabular hover:text-wa"
                    >
                      <MessageCircle className="size-4 text-wa" aria-hidden="true" />
                      WhatsApp Terkonfirmasi: {office.whatsappDisplay}
                    </a>

                    {office.email ? (
                      <a
                        href={`mailto:${office.email}`}
                        className="flex items-center gap-2.5 font-bold text-ink hover:text-brand"
                      >
                        <Mail className="size-4 text-brand" aria-hidden="true" />
                        {office.email}
                      </a>
                    ) : null}
                  </div>

                  <div className="mt-5 pt-1">
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-navy uppercase hover:text-brand"
                    >
                      Lihat Titik Lokasi di Google Maps
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-line bg-page py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Panduan Pengadaan & Vendor"
            title="Pertanyaan yang Sering Diajukan"
          />

          <div className="mt-8 divide-y divide-line border border-line bg-paper shadow-card">
            {bundle.faqs.map((item) => (
              <details key={item.id} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-navy">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="size-4 shrink-0 text-brand transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
