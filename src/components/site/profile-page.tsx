import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, FileText, MapPin, MessageCircle, ZoomIn } from "lucide-react";
import { CtaBand } from "@/components/site/cta";
import { PageHero } from "@/components/site/inner-page";
import { Button } from "@/components/ui/button";
import { useFeedback } from "@/lib/feedback";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, profileJsonLd } from "@/lib/seo";
import {
  CATEGORY_LABEL,
  CERTIFICATIONS,
  COMPANY,
  GALLERY,
  OFFICES,
  PROFILE_FILENAME,
  PROFILE_PDF,
  PROFILE_PAGES,
  PROJECTS,
  WORK_FOOTNOTE,
} from "@/lib/site-data";
import { waLink } from "@/lib/utils";

export function ProfilePage() {
  const openModal = useFeedback((s) => s.openModal);
  return (
    <main id="main">
      <JsonLd data={profileJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Profil perusahaan", path: "/profil-perusahaan" },
        ])}
      />

      <PageHero
        eyebrow="Ringkasan publik · sumber bersampul 2026"
        title="Profil & rujukan pekerjaan"
        lead={`${COMPANY.name} mencantumkan akta pendirian tahun ${COMPANY.founded} serta fokus pada bidang ${COMPANY.focus}. Halaman ini membedakan apa yang tertulis dalam profil dari dokumen dan foto yang masih memerlukan verifikasi.`}
        breadcrumb={{ label: "Beranda" }}
      />

      <section className="bg-page py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brand-deep">Unduhan · edisi 2026</p>
            <h2 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">Ringkasan untuk dibaca</h2>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-ink-soft">
              Lima halaman baru: identitas, bidang kerja yang tertulis dalam presentasi, kategori
              pekerjaan, dua alamat kantor, dan kontak. Disusun ulang dari materi bersampul 2026,
              bukan pengesahan legalitas atau salinan presentasi lengkap.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <a href={PROFILE_PDF} download={PROFILE_FILENAME}>
                  <Download className="size-4" aria-hidden="true" /> Unduh PDF publik
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={waLink(
                    "Halo BSM, saya ingin memeriksa dokumen vendor terbaru.",
                    COMPANY.waNumber,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Minta dokumen terbaru
                </a>
              </Button>
            </div>
            <p className="mt-5 border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
              Dokumen hukum, hasil pengujian, dan foto sumber tidak disertakan. Mintalah salinan
              resmi melalui WhatsApp dan verifikasi keasliannya sebelum digunakan untuk tender.
            </p>
          </div>

          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            aria-label="Pratinjau halaman PDF 2026"
          >
            {PROFILE_PAGES.map((page) => (
              <figure
                key={page.src}
                className="overflow-hidden border border-line bg-card shadow-card"
              >
                <img
                  src={page.src}
                  alt={`Pratinjau ${page.title.toLowerCase()} pada PDF ringkasan publik BSM 2026`}
                  loading="lazy"
                  width="596"
                  height="843"
                  className="aspect-[210/297] w-full object-cover object-top"
                />
                <figcaption className="px-3 py-2 text-xs leading-snug text-muted">
                  <strong className="block text-ink">{page.title}</strong>
                  {page.note}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-page-warm py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8 lg:gap-16">
          <div>
            <p className="eyebrow text-muted">Dalam materi perusahaan</p>
            <h2 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">Sejarah & nilai</h2>
            <p className="mt-4 max-w-[61ch] text-base leading-relaxed text-ink-soft">
              Slide 7 mencantumkan akta pendirian tertanggal 15 September 2014. Slide 4–6
              menggambarkan perusahaan yang berkembang di bidang mekanikal, elektrikal, sipil, dan
              pengadaan; fokus saat ini dinyatakan pada elektrikal dan sipil.
            </p>
            <p className="mt-4 max-w-[61ch] text-sm leading-relaxed text-muted">
              Presentasi memuat dua redaksi visi dan misi. Karena versi final belum dipilih, halaman
              publik ini tidak menyajikan salah satunya sebagai pernyataan resmi terbaru.
            </p>
          </div>
          <div className="border-l-2 border-brand bg-card p-6 md:p-8">
            <p className="eyebrow text-brand-deep">Nilai yang tertulis · slide 6</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-bold text-ink">
              {["Amanah", "Kompeten", "Harmonis", "Loyal", "Adaptif", "Kolaboratif"].map(
                (value) => (
                  <li key={value} className="border-b border-line pb-2">
                    {value}
                  </li>
                ),
              )}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Profesionalitas dan disiplin juga disebut dalam sumber. Ini adalah daftar istilah dari
              presentasi, bukan klaim sertifikasi.
            </p>
          </div>
        </div>
      </section>

      <section id="dokumentasi" className="bg-page py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow text-muted">Pekerjaan · rujukan slide</p>
          <h2 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">
            Empat kategori dalam profil
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted">
            Kartu ini memakai ilustrasi yang sudah ada di situs, bukan foto lokasi atau bukti hasil
            proyek.
          </p>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((p) => (
              <article key={p.id} className="group flex flex-col border border-line bg-card">
                <Link
                  to="/proyek/$id"
                  params={{ id: p.id }}
                  className="relative block overflow-hidden bg-navy"
                >
                  <img
                    src={p.image}
                    alt={`Ilustrasi ${p.title.toLowerCase()}, bukan foto proyek`}
                    width="1200"
                    height="800"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute right-0 bottom-0 bg-navy-deep/95 px-2 py-1 text-xs text-paper">
                    Ilustrasi
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="eyebrow text-brand-deep">{CATEGORY_LABEL[p.category]}</p>
                  <h3 className="mt-2 text-base font-extrabold leading-snug">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-muted">{p.sourceRef}</p>
                  <Link
                    to="/proyek/$id"
                    params={{ id: p.id }}
                    className="link-rule mt-auto pt-4 text-sm text-navy-bright"
                  >
                    Baca rujukan <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
            {WORK_FOOTNOTE}
          </p>

          <div className="mt-14 border-t border-line pt-8">
            <h3 className="display text-2xl">Ilustrasi kategori</h3>
            <p className="mt-2 text-sm text-muted">
              Pilih gambar untuk melihat keterangan. Galeri foto lapangan akan ditambahkan hanya
              setelah izin diberikan.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {GALLERY.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() =>
                    openModal({
                      kind: "gallery",
                      title: item.title,
                      image: item.image,
                      fallbackImage: item.fallbackImage,
                      caption: item.caption,
                    })
                  }
                  className="group border border-line bg-card text-left transition-colors hover:border-navy-bright"
                  aria-label={`Perbesar ilustrasi ${item.title.toLowerCase()}`}
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    width="1200"
                    height="800"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="flex items-center justify-between gap-2 p-3 text-xs font-semibold text-ink">
                    {item.title}
                    <ZoomIn className="size-4 shrink-0 text-muted" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="legalitas" className="border-y border-line bg-page-warm py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow text-muted">Dokumen vendor</p>
          <h2 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">Yang dapat dirujuk</h2>
          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">
            Pindai sertifikat dan identitas pribadi dari presentasi tidak diterbitkan pada situs
            ini.
          </p>
          <dl className="mt-7 grid gap-px border-t border-line sm:grid-cols-2">
            {CERTIFICATIONS.map((doc) => (
              <div key={doc.id} className="border-b border-line py-6 sm:pr-8">
                <FileText className="size-5 text-brand-deep" aria-hidden="true" />
                <dt className="mt-3 text-base font-extrabold">{doc.name}</dt>
                <dd className="mt-1 text-sm font-semibold text-navy-bright">{doc.meta}</dd>
                <dd className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">
                  {doc.description}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-3xl border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
            Nomor yang tertulis pada slide bukan bukti status aktif. Minta dokumen resolusi memadai
            lalu periksa legalitas dan masa berlakunya pada kanal resmi terkait.
          </p>
        </div>
      </section>

      <section className="bg-card py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow text-muted">Kontak menurut profil 2026</p>
          <h2 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">
            Dua alamat yang tercantum
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {OFFICES.map((office) => (
              <article key={office.city} className="border border-line bg-page p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand-deep">{office.role}</p>
                    <h3 className="display-tight mt-2 text-2xl">{office.city}</h3>
                  </div>
                  <MapPin className="mt-1 size-5 shrink-0 text-line-strong" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{office.line}</p>
                {office.phone ? (
                  <p className="mt-4 text-sm">
                    <span className="font-semibold">Telepon yang tercantum:</span>{" "}
                    <a
                      href={`tel:+${COMPANY.phoneNumber}`}
                      className="text-navy-bright underline underline-offset-2"
                    >
                      {office.phone}
                    </a>
                  </p>
                ) : (
                  <p className="mt-4 text-xs text-muted">
                    Nomor cabang tidak ditampilkan karena berbeda antara slide 5 dan 45.
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Butuh dokumen untuk proses vendor?"
        note="Kirim daftar dokumen yang diperlukan melalui WhatsApp. Email dan nomor cabang menunggu konfirmasi aktif dari perusahaan."
      >
        <Button asChild>
          <a
            href={waLink(
              "Halo BSM, saya membutuhkan dokumen vendor terbaru. Daftar kebutuhan: ",
              COMPANY.waNumber,
            )}
            target="_blank"
            rel="noreferrer"
          >
            Hubungi WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline-light">
          <Link to="/kampanye-instalasi-listrik">Siapkan brief</Link>
        </Button>
      </CtaBand>
    </main>
  );
}
