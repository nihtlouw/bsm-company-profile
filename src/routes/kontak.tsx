import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/contact-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/kontak")({
  loader: () => getCompanyProfileBundle(),
  component: ContactRoute,
  head: () => ({
    meta: [
      { title: SEO.contactTitle },
      { name: "description", content: SEO.contactDescription },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function ContactRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Kontak", path: "/kontak" },
        ])}
      />
      <ContactPage bundle={bundle} />
    </>
  );
}
