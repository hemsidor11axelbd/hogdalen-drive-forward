import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { UtbildningPage } from "@/components/site/UtbildningPage";
import heroImg from "@/assets/edu-handledare.jpg";

export const Route = createFileRoute("/utbildningar_/handledare")({
  head: () => ({
    meta: [
      { title: "Handledarutbildning — Högdalens Trafikskola" },
      { name: "description", content: "Introduktionsutbildning för dig som vill övningsköra privat med en handledare." },
      { property: "og:title", content: "Handledarutbildning — Högdalens Trafikskola" },
      { property: "og:description", content: "Obligatorisk introduktionsutbildning för privat övningskörning." },
    ],
  }),
  component: () => (
    <UtbildningPage
      content={{
        eyebrow: "Handledare",
        title: "Handledarutbildning (introduktionsutbildning)",
        icon: BookOpen,
        heroImage: heroImg,
        price: "350 kr per person",
        intro:
          "Om du ska övningsköra privat måste både du och din handledare gå igenom en introduktionsutbildning innan ni kan godkännas av Transportstyrelsen — och innan ni får börja övningsköra. Hos oss anordnar vi handledarutbildningar regelbundet.",
        highlights: [
          "Giltig i 5 år",
          "Cirka 220 min inkl. raster med fika",
          "Hålls i våra lokaler i Högdalen",
          "Rapporteras elektroniskt till Transportstyrelsen",
          "Gemensam för elev och handledare",
          "Avbokning senast 7 dagar innan kurstillfället",
        ],
        details: [
          {
            heading: "Innehåll",
            body: "Vi går igenom körkortsutbildningens mål, regler för övningskörning, riskerna i trafiken och hur ni planerar övningskörningen tillsammans. Kursen är minst tre timmar lång och ger en gemensam utgångspunkt för elev och handledare.",
          },
          {
            heading: "Krav på handledaren",
            body: "Handledaren ska vara minst 24 år, ha haft B-körkort i sammanhängande 5 år och godkännas av Transportstyrelsen. Ni ansöker om handledarskap separat — vi guidar er gärna genom processen.",
          },
          {
            heading: "Bokning & avbokning",
            body: "Bokning sker via hemsidan och förskottsbetalning gäller. Avbokning av handledarutbildningen ska ske senast 7 dagar innan kurstillfället, annars debiteras full avgift.",
          },
        ],
      }}
    />
  ),
});
