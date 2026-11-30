import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/site/portfolio-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/portofolio")({
  loader: () => getCompanyProfileBundle(),
  component: PortfolioRoute,
  head: () => ({
    meta: [
      { title: SEO.portfolioTitle },
      { name: "description", content: SEO.portfolioDescription },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function PortfolioRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Portofolio", path: "/portofolio" },
        ])}
      />
      <PortfolioPage bundle={bundle} />
    </>
  );
}
