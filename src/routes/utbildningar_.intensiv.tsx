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
          "Vi har individanpassade intensivutbildningar — vi planerar utbildningen utifrån dina förutsättningar och möjligheter att köra lektionerna. Vissa vill köra två gånger om dagen, andra varje dag och några mer sällan.",
        highlights: [
          "Tre paket: 10, 20 eller 30 körlektioner",
          "Teoripaket ingår",
          "Riskettan inplanerad",
          "Halkbana (Risk 2) ingår",
          "60 min uppvärmning inför uppkörning",
          "Köpta paket är giltiga i 1 år",
        ],
        details: [
          {
            heading: "Tre intensivpaket",
            body: "1) 10 körlektioner + teoripaket, riskettan, halkbana och 60 min uppvärmning — för dig som har en del erfarenhet av att köra bil. 2) 20 körlektioner — för dig som kört bil för länge sedan eller då och då. 3) 30 körlektioner — för dig som aldrig kört bil tidigare.",
          },
          {
            heading: "Så bokar du smidigast",
            body: "För att utbildningen ska gå så smidigt som möjligt rekommenderar vi att du bokar uppkörningsprov först, och därefter bokar intensivkursen med bestämda veckoutbildningar — då säkerställer vi att lektioner, riskutbildningar och prov hänger ihop.",
          },
          {
            heading: "Inför uppkörningen",
            body: "Trafikverket ställer höga krav. För att vi ska boka in dig på prov genom trafikskolan ska läraren ha godkänt dig på samtliga moment, du ska klara våra teoriprov och genomföra en utbildningskontroll med utbildningsledaren eller annan lärare hos oss. Kostnad för lån av bil vid provet tillkommer.",
          },
          {
            heading: "Bra att veta",
            body: "Köpta paket har en giltighetstid på 1 år. Bokning sker via hemsidan och förskottsbetalning gäller.",
          },
        ],
      }}
    />
  ),
});
