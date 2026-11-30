import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/gallery-page";
import { getCompanyProfileBundle } from "@/lib/company-profile-data";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { COMPANY, SEO } from "@/lib/site-data";

export const Route = createFileRoute("/galeri")({
  loader: () => getCompanyProfileBundle(),
  component: GalleryRoute,
  head: () => ({
    meta: [
      { title: SEO.galleryTitle },
      { name: "description", content: SEO.galleryDescription },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function GalleryRoute() {
  const bundle = Route.useLoaderData();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Galeri Dokumentasi", path: "/galeri" },
        ])}
      />
      <GalleryPage bundle={bundle} />
    </>
  );
}
