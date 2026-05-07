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
          "Riskutbildning 1 är obligatorisk för dig som ska ta B-körkort. Utbildningen handlar om alkohol, droger, trötthet och andra riskfaktorer i trafiken.",
        highlights: [
          "Obligatorisk för B-körkort",
          "3 timmar inkl. paus",
          "Ges på svenska och engelska",
          "Hålls hos oss på trafikskolan",
          "Rapporteras direkt till Transportstyrelsen",
        ],
        details: [
          {
            heading: "Innehåll",
            body: "Vi diskuterar hur trötthet, alkohol och droger påverkar körförmågan och hur du som förare kan ta ansvar i trafiken.",
          },
          {
            heading: "Boka tid",
            body: "Vi har lediga tider varje vecka. Boka enkelt online eller ring oss så hittar vi en tid som passar.",
          },
        ],
      }}
    />
  ),
});
