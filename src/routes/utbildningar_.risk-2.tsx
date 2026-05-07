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
          "Halkkörningen sker i slutet av din utbildning, då du självständigt kan framföra bilen i såväl stadstrafik som landsvägskörning. Vi samarbetar med Bromma halkbana.",
        highlights: [
          "Obligatorisk för B-körkort",
          "Kursens längd: 3,5 – 4,5 timmar",
          "Avgift från 2 200 kr (varierar vardag/helg)",
          "Bokningsbart varje dag",
          "Vi samarbetar med Bromma halkbana",
        ],
        details: [
          {
            heading: "När gör man Risk 2?",
            body: "Halkkörningen görs i slutet av din utbildning när du obehindrat och självständigt kan framföra bilen i både stadstrafik och på landsväg. Du måste ha gjort både Risk 1 och Risk 2 innan du får göra teori- och uppkörningsprov hos Trafikverket.",
          },
          {
            heading: "Bokning",
            body: "Det finns möjlighet att boka halkbanan varje dag beroende på vilket ställe man väljer att gå till. Vi samarbetar med Bromma halkbana och hjälper dig att boka rätt tid.",
          },
          {
            heading: "Viktigt på plats",
            body: "För att inte förlora din bokade plats behöver du legitimera dig vid kurstillfället med giltigt ID-kort eller pass och vara i god tid framme. Avbokning av halkbanan ska ske senast 7 dagar innan kurstillfället, annars debiteras full avgift.",
          },
        ],
      }}
    />
  ),
});
