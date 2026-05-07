import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { UtbildningPage } from "@/components/site/UtbildningPage";
import heroImg from "@/assets/edu-risk1.jpg";

export const Route = createFileRoute("/utbildningar_/risk-1")({
  head: () => ({
    meta: [
      { title: "Riskutbildning 1 — Högdalens Trafikskola" },
      { name: "description", content: "Obligatorisk Riskutbildning 1 om alkohol, droger och trötthet. Hålls hos oss på trafikskolan." },
      { property: "og:title", content: "Riskutbildning 1 — Högdalens Trafikskola" },
      { property: "og:description", content: "Obligatorisk teoretisk riskutbildning för B-körkort." },
    ],
  }),
  component: () => (
    <UtbildningPage
      content={{
        eyebrow: "Risk 1",
        title: "Riskutbildning 1 (Risk 1)",
        icon: ShieldAlert,
        heroImage: heroImg,
        price: "från 595 kr",
        intro:
          "Riskettan är en obligatorisk utbildning för dig som ska ta B-körkort. Den handlar om alkohol, droger och andra risker i trafiken. Kursen hålls i våra lokaler och brukar ta ca 220 minuter inklusive rast med fika.",
        highlights: [
          "Obligatorisk för B-körkort",
          "Cirka 220 min inkl. rast med fika",
          "Hålls i skolans lokaler i Högdalen",
          "Rapporteras elektroniskt till Transportstyrelsen",
          "Avbokning senast 7 dagar innan kurstillfället",
        ],
        details: [
          {
            heading: "Innehåll",
            body: "Vi går igenom hur alkohol, droger, trötthet och andra riskfaktorer påverkar körförmågan, och hur du som förare kan ta ansvar i trafiken. Diskussion och reflektion är en viktig del av kursen.",
          },
          {
            heading: "Praktiskt",
            body: "Kursen rapporteras elektroniskt till Transportstyrelsen direkt efter genomförd utbildning. För att inte förlora din bokade plats behöver du legitimera dig vid kurstillfället med giltigt ID-kort eller pass och vara i god tid framme.",
          },
          {
            heading: "Avbokning",
            body: "Avbokning av riskettan ska ske senast 7 dagar innan kurstillfället, annars debiteras full avgift. Endast sjukintyg gäller vid sen avbokning.",
          },
        ],
      }}
    />
  ),
});
