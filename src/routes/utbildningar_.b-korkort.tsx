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
          "Lektionerna anpassas efter dina tidigare kunskaper och planeras i samråd med dig — allt för att du ska känna dig så trygg som möjligt bakom ratten.",
        highlights: [
          "Personlig utbildningsplan",
          "Moderna VW-bilar (automat & manuell)",
          "Erfarna och pedagogiska lärare",
          "Hjälp med teoriplanering",
          "Provkörning inför uppkörningen",
          "Körlektioner giltiga i 1 år",
        ],
        details: [
          {
            heading: "Så går det till",
            body: "Har du aldrig kört förut börjar vi med att du får lära känna bilen och manövrera den. När du behärskar grunderna fortsätter vi i varierad trafik under skiftande förhållanden. Du kommer öva en mängd olika moment — från att starta, stanna och växla, till att planera och genomföra en vänstersväng på landsväg i rusningstrafik.",
          },
          {
            heading: "Automat eller manuell",
            body: "Väljer du automat slipper du mycket av manövreringen. Bilen startar med ett mjukt gaspådrag och växlar själv när det är dags — istället för att tänka på växeln kan du koncentrera dig mer på trafiken. Det blir därför ofta lättare att lära sig att köra.",
          },
          {
            heading: "Inför uppkörning",
            body: "Trafikverket ställer höga krav. För att vi ska boka prov via trafikskolan vill vi att läraren godkänt dig på samtliga moment, att du klarat våra teoriprov och genomfört en utbildningskontroll med utbildningsledaren eller annan lärare hos oss. Kostnad för lån av bil vid provet tillkommer. Du kan också boka prov privat när som helst på Trafikverket.",
          },
          {
            heading: "Bokning & avbokning",
            body: "Bokning sker via hemsidan och förskottsbetalning gäller. Avbokning av körlektion ska ske senast vardagen innan kl. 12:00, annars debiteras full avgift. Endast sjukintyg gäller vid sen avbokning.",
          },
        ],
      }}
    />
  ),
});
