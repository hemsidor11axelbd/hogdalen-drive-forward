import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { UtbildningPage } from "@/components/site/UtbildningPage";
import heroImg from "@/assets/edu-risk2.jpg";

export const Route = createFileRoute("/utbildningar_/risk-2")({
  head: () => ({
    meta: [
      { title: "Riskutbildning 2 (halkan) — Högdalens Trafikskola" },
      { name: "description", content: "Praktisk halkbaneutbildning — vi guidar dig till rätt halkbana." },
      { property: "og:title", content: "Riskutbildning 2 — Högdalens Trafikskola" },
      { property: "og:description", content: "Praktisk halkbaneutbildning inför uppkörningen." },
    ],
  }),
  component: () => (
    <UtbildningPage
      content={{
        eyebrow: "Risk 2",
        title: "Riskutbildning 2 — halkbanan",
        icon: ShieldAlert,
        heroImage: heroImg,
        intro:
          "Riskutbildning 2 är den praktiska delen där du får uppleva hur bilen beter sig på halt underlag och lär dig hantera riskfyllda situationer.",
        highlights: [
          "Obligatorisk för B-körkort",
          "Praktisk körning på halkbana",
          "Cirka 3,5 timmar",
          "Bokas av eleven själv på godkänd halkbana",
          "Vi guidar dig till närmaste bana",
        ],
        details: [
          {
            heading: "Hur fungerar det?",
            body: "Eleven bokar själv plats på närmaste godkända halkbana. Vi rekommenderar bana och tipsar om hur du förbereder dig bäst inför passet.",
          },
          {
            heading: "När ska den göras?",
            body: "Du måste ha gjort både Risk 1 och Risk 2 innan du får göra teori- och uppkörningsprov hos Trafikverket.",
          },
        ],
      }}
    />
  ),
});
