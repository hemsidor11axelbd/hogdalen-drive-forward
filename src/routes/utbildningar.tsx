import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Car, ShieldAlert, BookOpen, Bike, Zap, ArrowRight } from "lucide-react";
import overviewImg from "@/assets/edu-overview.jpg";

export const Route = createFileRoute("/utbildningar")({
  head: () => ({
    meta: [
      { title: "Utbildningar — Högdalens Trafikskola" },
      { name: "description", content: "Körlektioner, riskutbildning 1 & 2, handledarutbildning och mopedkurs hos Högdalens Trafikskola." },
      { property: "og:title", content: "Utbildningar — Högdalens Trafikskola" },
      { property: "og:description", content: "Allt du behöver för att ta körkortet — på ett ställe." },
    ],
  }),
  component: Page,
});

const courses = [
  {
    icon: Car,
    title: "B-körkort (bil)",
    text: "Personliga 40-minuterspass i moderna VW-bilar. Vi anpassar varje lektion efter dina kunskaper och mål — automat eller manuell.",
    to: "/utbildningar/b-korkort" as const,
    tag: "Mest populär",
  },
  {
    icon: Zap,
    title: "Intensivkurs",
    text: "Skräddarsytt upplägg för dig som vill ta körkortet på kortast möjliga tid.",
    to: "/utbildningar/intensiv" as const,
  },
  {
    icon: ShieldAlert,
    title: "Riskutbildning 1",
    text: "Obligatorisk utbildning om alkohol, droger, trötthet och andra riskfaktorer. Hålls hos oss på trafikskolan.",
    to: "/utbildningar/risk-1" as const,
  },
  {
    icon: ShieldAlert,
    title: "Riskutbildning 2 (halkan)",
    text: "Praktisk halkbaneutbildning — bokas av eleven själv på närmaste halkbana. Vi guidar dig rätt.",
    to: "/utbildningar/risk-2" as const,
  },
  {
    icon: BookOpen,
    title: "Handledarutbildning",
    text: "För dig som vill övningsköra privat. Vi håller introduktionsutbildningen varannan vecka.",
    to: "/utbildningar/handledare" as const,
  },
  {
    icon: Bike,
    title: "Mopedutbildning AM",
    text: "Komplett mopedkurs för perioden 2026. Kampanjpris från 7 500 kr (ord. 9 900 kr).",
    to: "/moped" as const,
    tag: "Kampanj",
  },
];

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={overviewImg} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.6)_60%,oklch(0.3_0.06_45/0.25)_100%)]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Utbildningar</p>
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold text-balance max-w-3xl">
            Allt du behöver för körkortet — under ett tak.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl">
            Från första teori-passet till uppkörningen. Vi har erfarenhet av varje moment och en
            plan som passar dig.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group relative rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:border-primary/40 transition flex flex-col"
            >
              {c.tag && (
                <span className="absolute -top-2 right-4 rounded-full bg-accent text-accent-foreground text-xs font-semibold px-3 py-1">
                  {c.tag}
                </span>
              )}
              <div className="h-11 w-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                <c.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{c.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{c.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Läs mer <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-surface p-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Inte säker på vad som passar dig?</h3>
            <p className="text-muted-foreground mt-2">Vi hjälper dig hitta rätt upplägg — kostnadsfritt.</p>
          </div>
          <Link
            to="/kontakt"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold hover:opacity-90"
          >
            Kontakta oss <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
