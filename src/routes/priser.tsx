import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Check } from "lucide-react";
import priserImg from "@/assets/page-priser.jpg";

export const Route = createFileRoute("/priser")({
  head: () => ({
    meta: [
      { title: "Priser B-körkort — Högdalens Trafikskola" },
      { name: "description", content: "Tydliga priser för B-körkort: körlektioner, riskutbildningar och handledarkurs." },
      { property: "og:title", content: "Priser B-körkort — Högdalens Trafikskola" },
      { property: "og:description", content: "Schyssta priser för B-körkort. Inga dolda kostnader." },
    ],
  }),
  component: Page,
});

const tiers = [
  {
    name: "Grundpaket",
    price: "4 990",
    desc: "För dig som har förkunskaper.",
    features: ["5 körlektioner", "Riskutbildning 1", "Bokningssupport", "Tillgång till teori online"],
  },
  {
    name: "Komplett",
    price: "12 900",
    desc: "Vår mest populära — allt du behöver.",
    features: ["15 körlektioner", "Riskutbildning 1 & vägledning till risk 2", "Handledarkurs ingår", "Teori online", "Provkörning inför uppkörning"],
    highlight: true,
  },
  {
    name: "Intensiv",
    price: "18 900",
    desc: "Snabbaste vägen till körkortet.",
    features: ["25 körlektioner", "Båda riskutbildningar inplanerade", "Handledarkurs", "Personlig coach", "Garanti — vi följer dig till mål"],
  },
];

const single = [
  ["Körlektion 40 min (manuell)", "650 kr"],
  ["Körlektion 40 min (automat)", "650 kr"],
  ["Riskutbildning 1 (svenska)", "595 kr"],
  ["Riskutbildning 1 (engelska)", "695 kr"],
  ["Handledarutbildning", "350 kr"],
];

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={priserImg} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.6)_60%,oklch(0.3_0.06_45/0.25)_100%)]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Priser — B-körkort</p>
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold text-balance max-w-3xl">
            Tydliga priser. Inga överraskningar.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl">
            Priser nedan gäller B-körkort (bil). Söker du <a href="/moped" className="underline">mopedutbildning</a>? Vi har en separat kampanjsida för det.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-3xl p-8 border ${t.highlight ? "bg-primary text-primary-foreground border-primary shadow-elegant scale-[1.02]" : "bg-card border-border"}`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent text-accent-foreground text-xs font-semibold px-3 py-1">
                  Mest populär
                </span>
              )}
              <h3 className="text-xl font-bold">{t.name}</h3>
              <p className={`mt-1 text-sm ${t.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{t.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-display font-bold">{t.price}</span>
                <span className={`text-sm ${t.highlight ? "text-primary-foreground/60" : "text-muted-foreground"}`}>kr</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`h-4 w-4 mt-0.5 ${t.highlight ? "text-accent" : "text-primary"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.trafikskolaonline.se/skola/hogdalens"
                target="_blank"
                rel="noreferrer"
                className={`mt-8 block text-center rounded-full px-6 py-3 text-sm font-semibold transition ${t.highlight ? "bg-accent text-accent-foreground hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"}`}
              >
                Välj paket
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold">Styckpriser</h2>
          <p className="text-muted-foreground mt-2">Boka enstaka lektioner eller utbildningar.</p>
          <div className="mt-8 rounded-2xl border border-border overflow-hidden bg-card divide-y divide-border">
            {single.map(([name, price]) => (
              <div key={name} className="flex items-center justify-between px-6 py-4">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-sm font-semibold">{price}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">Priser är vägledande. Slutpris visas vid bokning.</p>
        </div>
      </section>
    </Layout>
  );
}
