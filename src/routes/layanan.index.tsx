import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/services-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/layanan/")({
  loader: () => getCompanyProfileBundle(),
  component: ServicesRoute,
  head: () => ({
    meta: [
      { title: SEO.servicesTitle },
      { name: "description", content: SEO.servicesDescription },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function ServicesRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Layanan", path: "/layanan" },
        ])}
      />
      <ServicesPage bundle={bundle} />
    </>
  );
}
