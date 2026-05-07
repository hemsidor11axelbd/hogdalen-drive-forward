import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Bike, Check, ArrowRight } from "lucide-react";
import mopedImg from "@/assets/edu-moped.jpg";

export const Route = createFileRoute("/moped")({
  head: () => ({
    meta: [
      { title: "Mopedutbildning AM — Högdalens Trafikskola" },
      { name: "description", content: "Komplett AM-utbildning för moped klass 1. Kampanjpris från 7 500 kr." },
      { property: "og:title", content: "Mopedutbildning AM — Högdalens Trafikskola" },
      { property: "og:description", content: "Ta mopedkörkort hos Högdalens Trafikskola. Kampanj 2026." },
    ],
  }),
  component: Page,
});

const includes = [
  "Teoriundervisning",
  "Praktisk körning",
  "Hjälm och utrustning",
  "Tillgång till teori online",
  "Rapportering till Transportstyrelsen",
];

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={mopedImg} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.6)_60%,oklch(0.3_0.06_45/0.25)_100%)]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-24 text-white">
          <div className="flex items-start gap-5">
            <div className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-soft">
              <Bike className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Moped</p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-balance max-w-3xl">
                Mopedutbildning AM
              </h1>
            </div>
          </div>
          <p className="mt-6 text-lg text-white/85 max-w-2xl">
            Ta mopedkörkort (klass 1) hos oss. Vi har komplett upplägg med både teori och praktik —
            och just nu kör vi kampanjpris för 2026.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold">Om utbildningen</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              AM-utbildningen krävs för att få köra moped klass 1 (EU-moped, max 45 km/h). Du måste
              ha fyllt 15 år och ha körkortstillstånd. Hos oss går du både teori och praktik på ett
              och samma ställe.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Kampanj 2026</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Just nu erbjuder vi hela mopedutbildningen från <strong>7 500 kr</strong>{" "}
              (ord. 9 900 kr). Begränsat antal platser.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Steg till mopedkörkort</h2>
            <ol className="mt-3 space-y-2 text-muted-foreground list-decimal pl-5">
              <li>Skaffa körkortstillstånd hos Transportstyrelsen.</li>
              <li>Genomför teori och praktik hos oss.</li>
              <li>Avlägg teoriprov hos Trafikverket.</li>
              <li>Hämta ut ditt körkort — kör säkert!</li>
            </ol>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card p-6 h-fit">
          <p className="text-sm text-muted-foreground">Kampanjpris</p>
          <p className="text-3xl font-display font-bold mt-1">från 7 500 kr</p>
          <p className="text-xs text-muted-foreground line-through">ord. 9 900 kr</p>
          <h3 className="font-semibold mt-6">Det här ingår</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {includes.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="h-4 w-4 mt-0.5 text-primary" />
                {h}
              </li>
            ))}
          </ul>
          <a
            href="https://www.trafikskolaonline.se/skola/hogdalens"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:opacity-90"
          >
            Boka nu <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/kontakt"
            className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-muted"
          >
            Kontakta oss
          </Link>
        </aside>
      </section>
    </Layout>
  );
}
