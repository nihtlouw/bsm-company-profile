import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { faqJsonLd, orgJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  loader: () => getCompanyProfileBundle(),
  component: HomeRoute,
  head: () => ({
    meta: [
      { title: SEO.homeTitle },
      { name: "description", content: SEO.homeDescription },
      {
        name: "keywords",
        content:
          "PT Berjaya Sukses Makmur, kontraktor elektrikal, jaringan 20 kV, gardu 13,8 kV, panel switchgear, trafo, perpipaan migas, general supplier, fabrikasi tangki, Palembang, Karawang",
      },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function HomeRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd data={orgJsonLd()} />
      <JsonLd data={faqJsonLd()} />
      <HomePage bundle={bundle} />
    </>
  );
}
