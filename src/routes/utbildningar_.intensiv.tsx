import { createFileRoute } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { UtbildningPage } from "@/components/site/UtbildningPage";
import heroImg from "@/assets/edu-intensiv.jpg";

export const Route = createFileRoute("/utbildningar_/intensiv")({
  head: () => ({
    meta: [
      { title: "Intensivkurs — Högdalens Trafikskola" },
      { name: "description", content: "Ta körkortet snabbt med vår intensivkurs. Skräddarsytt upplägg från start till uppkörning." },
      { property: "og:title", content: "Intensivkurs — Högdalens Trafikskola" },
      { property: "og:description", content: "Skräddarsytt upplägg för dig som vill ta körkortet snabbt." },
    ],
  }),
  component: () => (
    <UtbildningPage
      content={{
        eyebrow: "Intensiv",
        title: "Intensivkurs — körkort på kort tid",
        icon: Zap,
        heroImage: heroImg,
        intro:
          "Vill du ha körkortet på några veckor istället för månader? Vår intensivkurs paketerar lektioner, riskutbildningar och teori till ett komplett upplägg.",
        highlights: [
          "Upp till 25 körlektioner",
          "Båda riskutbildningar inplanerade",
          "Handledarkurs vid behov",
          "Personlig coach genom hela kursen",
          "Garanti — vi följer dig till mål",
        ],
        details: [
          {
            heading: "För vem?",
            body: "Intensivkursen passar dig som har möjlighet att lägga tid på körningen under en kortare period — till exempel inför ett jobb, studier eller flytt.",
          },
          {
            heading: "Tidsplan",
            body: "Vi gör en plan tillsammans där lektioner, teoriprov och uppkörning samordnas. Beroende på förkunskaper tar kursen 2–6 veckor.",
          },
          {
            heading: "Förkunskaper",
            body: "Du behöver körkortstillstånd och bör ha grundläggande teorikunskaper. Annars hjälper vi dig komma igång.",
          },
        ],
      }}
    />
  ),
});
