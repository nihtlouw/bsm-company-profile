import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CampaignPage } from "@/components/site/campaign-page";
import { SiteShell } from "@/components/site/chrome";
import { COMPANY } from "@/lib/site-data";
import { waLink } from "@/lib/utils";

export const Route = createFileRoute("/kampanye-instalasi-listrik")({
  component: CampaignRoute,
  head: () => ({
    meta: [
      {
        title: "Diskusi Instalasi Listrik, Mekanikal & Penawaran | PT Berjaya Sukses Makmur",
      },
      {
        name: "description",
        content:
          "Siapkan brief kebutuhan instalasi kelistrikan, gardu MV, perpipaan migas, fabrikasi, atau pengadaan dan lanjutkan melalui WhatsApp resmi PT Berjaya Sukses Makmur.",
      },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function CampaignRoute() {
  const [waHref, setWaHref] = useState(() =>
    waLink("Halo PT Berjaya Sukses Makmur, saya ingin membahas lingkup pekerjaan.", COMPANY.waNumber),
  );
  return (
    <SiteShell>
      <CampaignPage waHref={waHref} setWaHref={setWaHref} />
    </SiteShell>
  );
}
