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
          "För att få övningsköra privat krävs att både elev och handledare gått introduktionsutbildningen. Vi håller kurs varannan vecka.",
        highlights: [
          "Giltig i 5 år",
          "3 timmar lång",
          "Hålls hos oss på trafikskolan",
          "Rapporteras till Transportstyrelsen",
          "Gemensam för elev och handledare",
        ],
        details: [
          {
            heading: "Innehåll",
            body: "Vi går igenom körkortsutbildningens mål, regler för övningskörning, riskerna i trafiken och hur ni planerar övningskörningen tillsammans.",
          },
          {
            heading: "Krav på handledaren",
            body: "Handledaren ska vara minst 24 år, ha haft B-körkort i sammanhängande 5 år och godkännas av Transportstyrelsen.",
          },
        ],
      }}
    />
  ),
});
