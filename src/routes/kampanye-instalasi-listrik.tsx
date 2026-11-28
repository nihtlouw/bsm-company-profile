import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CampaignPage } from "@/components/site/campaign-page";
import {
  CAMPAIGN_WA,
  CampaignHeader,
  FeedbackLayer,
  SiteFooter,
  WhatsAppFloat,
} from "@/components/site/chrome";
import { COMPANY } from "@/lib/site-data";

export const Route = createFileRoute("/kampanye-instalasi-listrik")({
  component: CampaignRoute,
  head: () => ({
    meta: [
      {
        title: "Diskusi Instalasi Listrik & Penawaran | PT Berjaya Sukses Makmur",
      },
      {
        name: "description",
        content:
          "Siapkan brief instalasi listrik dan lanjutkan lewat WhatsApp. Lingkup, jadwal, dan kebutuhan peninjauan lokasi dibahas langsung bersama PT Berjaya Sukses Makmur.",
      },
      { name: "author", content: COMPANY.name },
    ],
  }),
});

function CampaignRoute() {
  const [waHref, setWaHref] = useState(CAMPAIGN_WA);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-modal focus:bg-brand focus:px-3 focus:py-2 focus:text-paper"
      >
        Lewati ke konten
      </a>
      <CampaignHeader />
      <CampaignPage waHref={waHref} setWaHref={setWaHref} />
      <SiteFooter />
      <WhatsAppFloat href={waHref} />
      <FeedbackLayer />
    </>
  );
}
