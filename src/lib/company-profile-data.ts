import { createServerFn } from "@tanstack/react-start";
import {
  DEFAULT_SITE_BUNDLE,
  type AdvantageItem,
  type CertificateItem,
  type CoreValueItem,
  type ExperienceRecord,
  type FabricationItem,
  type FaqItem,
  type GalleryItem,
  type OfficeContact,
  type PortfolioCluster,
  type ProjectCategory,
  type ServiceItem,
  type SiteBundle,
  type TeamCapability,
  type TestimonialItem,
} from "@/lib/site-data";

function parseJson<T>(val: unknown, fallback: T): T {
  if (val === null || val === undefined) return fallback;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

/**
 * Public read-only server function loading all 8 PostgreSQL tables
 * (`company_info, services, portfolio, gallery, testimonials, team, contacts, faqs`)
 * from Neon PostgreSQL (when `DATABASE_URL` is set) or PGLite (local preview).
 * Falls back gracefully to `DEFAULT_SITE_BUNDLE` if the DB is unavailable.
 */
export const getCompanyProfileBundle = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteBundle> => {
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();

      const [
        infoRows,
        serviceRows,
        portfolioRows,
        galleryRows,
        testimonialRows,
        teamRows,
        contactRows,
        faqRows,
      ] = await Promise.all([
        sql<{ key: string; content: unknown }>`SELECT key, content FROM bsm_profile.company_info`,
        sql<{
          id: string;
          slug: string;
          sort_order: number;
          pillar_code: string;
          title: string;
          subtitle: string;
          eyebrow: string;
          lead: string;
          description: string;
          image_webp: string;
          image_jpg: string;
          highlights: unknown;
          paragraphs: unknown;
          steps: unknown;
          fabrication_items: unknown;
        }>`SELECT * FROM bsm_profile.services ORDER BY sort_order ASC`,
        sql<{
          id: string;
          record_type: string;
          sort_order: number;
          title: string;
          category: string;
          work_type: string;
          client_or_location: string;
          date_label: string | null;
          year: number | null;
          source_ref: string;
          subtitle: string | null;
          summary: string;
          scope: unknown;
          solution: string | null;
          result_note: string | null;
          image_webp: string | null;
          image_jpg: string | null;
          is_featured: boolean;
        }>`SELECT * FROM bsm_profile.portfolio ORDER BY sort_order ASC`,
        sql<{
          id: string;
          sort_order: number;
          category: string;
          title: string;
          caption: string;
          source_slide: number;
          image_webp: string;
          image_jpg: string;
          width: number;
          height: number;
          is_featured: boolean;
        }>`SELECT * FROM bsm_profile.gallery ORDER BY sort_order ASC`,
        sql<{
          id: string;
          author_name: string;
          author_role: string | null;
          company: string | null;
          quote: string;
        }>`SELECT id, author_name, author_role, company, quote FROM bsm_profile.testimonials WHERE is_published = true ORDER BY sort_order ASC`,
        sql<{
          id: string;
          sort_order: number;
          name: string;
          role: string;
          qualification: string;
          category: string;
          note: string | null;
        }>`SELECT * FROM bsm_profile.team ORDER BY sort_order ASC`,
        sql<{
          id: string;
          sort_order: number;
          office_type: string;
          city: string;
          label: string;
          address: string;
          phone_display: string | null;
          phone_number: string | null;
          whatsapp_display: string | null;
          whatsapp_number: string | null;
          email: string | null;
          maps_query: string | null;
          notes: string | null;
        }>`SELECT * FROM bsm_profile.contacts ORDER BY sort_order ASC`,
        sql<{
          id: string;
          sort_order: number;
          category: string;
          question: string;
          answer: string;
        }>`SELECT * FROM bsm_profile.faqs ORDER BY sort_order ASC`,
      ]);

      if (!serviceRows.length || !portfolioRows.length) {
        return DEFAULT_SITE_BUNDLE;
      }

      const infoMap = new Map(infoRows.map((r) => [r.key, r.content]));
      const identity = parseJson(infoMap.get("identity"), DEFAULT_SITE_BUNDLE.identity);
      const visionMission = parseJson(
        infoMap.get("vision_mission"),
        DEFAULT_SITE_BUNDLE.visionMission,
      );
      const coreValues = parseJson<CoreValueItem[]>(
        infoMap.get("core_values"),
        DEFAULT_SITE_BUNDLE.coreValues,
      );
      const advantages = parseJson<AdvantageItem[]>(
        infoMap.get("advantages"),
        DEFAULT_SITE_BUNDLE.advantages,
      );
      const legal = parseJson<{
        deedEstablishment: string;
        deedAmendment: string;
        nib: string;
        taxStatus: string;
        kbliCodes: string[];
        certificates: CertificateItem[];
      }>(infoMap.get("legal_certifications"), DEFAULT_SITE_BUNDLE.legal);
      const clientsPartners = parseJson(
        infoMap.get("clients_partners"),
        DEFAULT_SITE_BUNDLE.clientsPartners,
      );

      const services: ServiceItem[] = serviceRows.map((s) => ({
        id: s.id,
        slug: s.slug,
        sortOrder: s.sort_order,
        pillarCode: s.pillar_code,
        title: s.title,
        subtitle: s.subtitle,
        eyebrow: s.eyebrow,
        lead: s.lead,
        description: s.description,
        image: s.image_webp,
        fallbackImage: s.image_jpg,
        highlights: parseJson<string[]>(s.highlights, []),
        paragraphs: parseJson<string[]>(s.paragraphs, []),
        steps: parseJson<string[]>(s.steps, []),
        fabricationItems: parseJson<FabricationItem[]>(s.fabrication_items, []),
      }));

      const clusters: PortfolioCluster[] = portfolioRows
        .filter((p) => p.record_type === "cluster")
        .map((p) => ({
          id: p.id,
          sortOrder: p.sort_order,
          title: p.title,
          category: (p.category as ProjectCategory) || "industri-jaringan",
          workType: p.work_type,
          clientOrLocation: p.client_or_location,
          dateLabel: p.date_label ?? "",
          year: p.year ?? 2025,
          sourceRef: p.source_ref,
          subtitle: p.subtitle ?? p.work_type,
          background: p.summary,
          scope: parseJson<string[]>(p.scope, []),
          solution: p.solution ?? p.summary,
          result: p.result_note ?? p.source_ref,
          image: p.image_webp ?? "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.webp",
          fallbackImage: p.image_jpg ?? "/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg",
          isFeatured: Boolean(p.is_featured),
        }));

      const experiences: ExperienceRecord[] = portfolioRows
        .filter((p) => p.record_type === "experience")
        .map((p) => {
          const parsedNo = Number.parseInt(p.id.replace("exp-", ""), 10);
          return {
            id: p.id,
            no: Number.isFinite(parsedNo) ? parsedNo : p.sort_order,
            dateLabel: p.date_label ?? "-",
            year: p.year ?? 2023,
            title: p.title,
            clientOrLocation: p.client_or_location,
            workType: p.work_type,
            category: p.category,
            sourceRef: p.source_ref,
            isFeatured: Boolean(p.is_featured),
          };
        });

      const gallery: GalleryItem[] = galleryRows.map((g) => ({
        id: g.id,
        sortOrder: g.sort_order,
        category: g.category as GalleryItem["category"],
        title: g.title,
        caption: g.caption,
        sourceSlide: g.source_slide,
        image: g.image_webp,
        fallbackImage: g.image_jpg,
        width: g.width,
        height: g.height,
        isFeatured: Boolean(g.is_featured),
      }));

      const testimonials: TestimonialItem[] = testimonialRows.map((t) => ({
        id: t.id,
        authorName: t.author_name,
        authorRole: t.author_role,
        company: t.company,
        quote: t.quote,
      }));

      const team: TeamCapability[] = teamRows.map((m) => ({
        id: m.id,
        sortOrder: m.sort_order,
        name: m.name,
        role: m.role,
        qualification: m.qualification,
        category: m.category,
        note: m.note ?? "",
      }));

      const offices: OfficeContact[] = contactRows.map((c) => ({
        id: c.id,
        officeType:
          c.office_type === "head_office" ? "head_office" : "branch_office",
        city: c.city,
        role: c.label,
        line: c.address,
        phone: c.phone_display,
        phoneNumber: c.phone_number,
        whatsappDisplay: c.whatsapp_display ?? DEFAULT_SITE_BUNDLE.offices[0].whatsappDisplay,
        whatsappNumber: c.whatsapp_number ?? DEFAULT_SITE_BUNDLE.offices[0].whatsappNumber,
        email: c.email ?? "",
        mapsUrl: c.maps_query
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.maps_query)}`
          : "https://www.google.com/maps",
        notes: c.notes ?? "",
      }));

      const faqs: FaqItem[] = faqRows.map((f) => ({
        id: f.id,
        category: f.category,
        q: f.question,
        a: f.answer,
      }));

      return {
        source: "database",
        identity,
        visionMission,
        coreValues,
        advantages,
        legal,
        clientsPartners,
        services,
        clusters,
        experiences,
        gallery,
        team,
        offices: offices.length ? offices : DEFAULT_SITE_BUNDLE.offices,
        testimonials,
        faqs: faqs.length ? faqs : DEFAULT_SITE_BUNDLE.faqs,
      };
    } catch (err) {
      console.warn("[company-profile] Falling back to static bundle:", err);
      return DEFAULT_SITE_BUNDLE;
    }
  },
);
