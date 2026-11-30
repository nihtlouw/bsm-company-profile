import { COMPANY, FAQ, OFFICES, SERVICES } from "@/lib/site-data";

const ORIGIN = "https://berjaya-company-profile.vercel.app";

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: COMPANY.name,
    alternateName: COMPANY.short,
    url: ORIGIN,
    logo: `${ORIGIN}/logo-bsm.png`,
    image: `${ORIGIN}/og.jpg`,
    foundingDate: "2014-09-15",
    telephone: `+${COMPANY.phoneNumber}`,
    email: COMPANY.emailHq,
    description:
      "General Contractor & Supplier sejak 2014 di Palembang & Karawang. Melayani instalasi jaringan listrik 6–20 kV & SLO, panel/trafo, mekanikal perpipaan migas, sistem hydrant, fabrikasi logam, serta pengadaan suku cadang.",
    address: OFFICES.map((o) => ({
      "@type": "PostalAddress",
      addressLocality: o.city,
      streetAddress: o.line,
      addressCountry: "ID",
    })),
    knowsAbout: SERVICES.map((s) => s.title),
    sameAs: [`https://wa.me/${COMPANY.waNumber}`],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serviceJsonLd(title: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    url: `${ORIGIN}/layanan/${slug}`,
    provider: {
      "@type": "GeneralContractor",
      name: COMPANY.name,
      url: ORIGIN,
    },
    serviceType: "Industrial Engineering, Electrical, Mechanical & Procurement",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${ORIGIN}${item.path}`,
    })),
  };
}

export function profileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Profil Perusahaan, Visi Misi & Legalitas PT Berjaya Sukses Makmur",
    url: `${ORIGIN}/profil-perusahaan`,
    inLanguage: "id",
    about:
      "Profil resmi PT Berjaya Sukses Makmur, NIB 0220104260475, 21 KBLI, sertifikasi ISO 9001/14001/45001, dan e-CHSEMS PT Pertamina EP.",
    author: {
      "@type": "GeneralContractor",
      name: COMPANY.name,
      url: ORIGIN,
    },
  };
}

export function projectJsonLd(p: {
  id: string;
  title: string;
  subtitle: string;
  result: string;
  year?: number;
  location?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.title} — ${p.subtitle}`,
    description: p.result,
    ...(p.year ? { dateCreated: String(p.year) } : {}),
    ...(p.location ? { locationCreated: { "@type": "Place", name: p.location } } : {}),
    url: `${ORIGIN}/proyek/${p.id}`,
    creator: {
      "@type": "GeneralContractor",
      name: COMPANY.name,
      url: ORIGIN,
    },
  };
}
