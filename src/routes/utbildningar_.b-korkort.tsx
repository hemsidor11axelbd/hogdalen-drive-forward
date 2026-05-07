import { createFileRoute } from "@tanstack/react-router";
import { Car } from "lucide-react";
import { UtbildningPage } from "@/components/site/UtbildningPage";
import heroImg from "@/assets/edu-bkorkort.jpg";

export const Route = createFileRoute("/utbildningar_/b-korkort")({
  head: () => ({
    meta: [
      { title: "B-körkort — Högdalens Trafikskola" },
      { name: "description", content: "Ta B-körkort hos Högdalens Trafikskola. Personliga körlektioner i moderna VW-bilar." },
      { property: "og:title", content: "B-körkort — Högdalens Trafikskola" },
      { property: "og:description", content: "Personliga körlektioner i moderna VW-bilar — automat eller manuell." },
    ],
  }),
  component: () => (
    <UtbildningPage
      content={{
        eyebrow: "Körkort B",
        title: "B-körkort — bil",
        icon: Car,
        heroImage: heroImg,
        intro:
          "Ta körkortet i din egen takt med erfarna trafiklärare. Vi erbjuder körlektioner på både automat och manuell i moderna VW-bilar.",
        highlights: [
          "Personlig utbildningsplan",
          "Moderna VW-bilar (automat & manuell)",
          "Erfarna och pedagogiska lärare",
          "Hjälp med teoriplanering",
          "Provkörning inför uppkörningen",
        ],
        details: [
          {
            heading: "Så går det till",
            body: "Du börjar med en introduktionslektion där vi tillsammans bedömer dina förkunskaper och lägger upp en plan. Därefter bokar du lektioner när det passar dig — kvällar och helger ingår.",
          },
          {
            heading: "Teori",
            body: "Du får tillgång till digital teoriplattform med övningsfrågor och kapitel som följer Trafikverkets prov. Vi erbjuder också teorigenomgångar på trafikskolan.",
          },
          {
            heading: "Inför uppkörning",
            body: "När du är redo gör vi en provkörning som speglar uppkörningen så att du vet exakt vad som väntar. Vi följer dig hela vägen till godkänt prov.",
          },
        ],
      }}
    />
  ),
});
