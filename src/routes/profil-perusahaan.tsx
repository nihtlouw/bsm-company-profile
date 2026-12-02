import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/site/profile-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd, profileJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/profil-perusahaan")({
  loader: () => getCompanyProfileBundle(),
  component: ProfileRoute,
  head: () => ({
    meta: [
      { title: SEO.profileTitle },
      { name: "description", content: SEO.profileDescription },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function ProfileRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd data={profileJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Profil & Visi Misi", path: "/profil-perusahaan" },
        ])}
      />
      <ProfilePage bundle={bundle} />
    </>
  );
}
