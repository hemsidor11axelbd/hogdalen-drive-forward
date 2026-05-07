import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroCar from "@/assets/hero-car.jpg";
import happyDriver from "@/assets/happy-driver.jpg";
import { Car, Shield, Clock, Users, Sparkles, ArrowRight, Check, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Högdalens Trafikskola — Ta körkortet i Stockholm" },
      { name: "description", content: "Modern trafikskola i Högdalen. Erfarna instruktörer, moderna VW-bilar, flexibla paket. Boka körlektioner online." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(circle_at_20%_30%,oklch(0.78_0.16_70/0.3),transparent_50%),radial-gradient(circle_at_80%_70%,oklch(0.5_0.12_240/0.4),transparent_50%)]" />

        <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 text-primary-foreground">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur px-4 py-1.5 text-xs font-medium border border-primary-foreground/20">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Auktoriserad trafikskola sedan länge i Högdalen
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] text-balance">
              Om ett år kommer du
              <span className="block bg-gradient-warm bg-clip-text text-transparent">önska att du började idag.</span>
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl">
              Hos Högdalens Trafikskola tar du körkortet snabbt, tryggt och kostnadseffektivt —
              med erfarna instruktörer och moderna Volkswagen-bilar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.trafikskolaonline.se/skola/hogdalens"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-7 py-3.5 text-sm font-semibold shadow-elegant hover:scale-[1.02] transition"
              >
                Anmäl dig nu <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/priser"
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 text-primary-foreground px-7 py-3.5 text-sm font-semibold hover:bg-primary-foreground/20"
              >
                Se priser
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-4 max-w-lg">
              {[
                ["20+", "År av erfarenhet"],
                ["12", "Erfarna lärare"],
                ["4.8★", "Elevbetyg"],
              ].map(([k, v]) => (
                <div key={v} className="border-l border-primary-foreground/20 pl-4">
                  <dt className="text-2xl font-display font-bold">{k}</dt>
                  <dd className="text-xs text-primary-foreground/70 mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant ring-1 ring-primary-foreground/10">
              <img
                src={heroCar}
                alt="Volkswagen körskolebil i Stockholm"
                width={1536}
                height={1024}
                className="w-full h-[420px] lg:h-[520px] object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-background/95 backdrop-blur p-4 flex items-center gap-3 shadow-soft">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Car className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Moderna VW Golf</p>
                  <p className="text-xs text-muted-foreground">Automat & manuell — säkra och lättkörda</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPAIGN BANNER */}
      <section className="border-y border-border bg-accent/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium">
            🛵 <span className="font-semibold">Mopedutbildning 2026</span> — kampanjpris från
            <span className="font-bold"> 7 500 kr</span> <span className="text-muted-foreground line-through ml-1">9 900 kr</span>
          </p>
          <Link to="/utbildningar" className="text-sm font-semibold inline-flex items-center gap-1 hover:text-accent-foreground">
            Boka mopedkurs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-end mb-12">
          <div>
            <p className="text-sm font-semibold text-accent-foreground/80 uppercase tracking-wider">Varför välja oss?</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-balance">
              En trafikskola som faktiskt anpassar sig efter <em className="not-italic text-accent-foreground bg-accent/20 px-2 rounded">dig</em>.
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Vårt mål är att du ska ta ditt körkort snabbt, effektivt och kostnadseffektivt.
            Vi skräddarsyr utbildningen efter ditt tempo och dina förkunskaper.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Clock, title: "Flexibla tider", text: "Anpassa takten efter din kalender — kvällar och helger." },
            { icon: Sparkles, title: "Intensivkurser", text: "Klara körkortet på kortare tid med fokuserade pass." },
            { icon: Users, title: "Erfarna lärare", text: "Personlig vägledning från professionella instruktörer." },
            { icon: Car, title: "Moderna fordon", text: "Övningskör i nya, säkra Volkswagen — automat eller manuell." },
            { icon: Shield, title: "Trygghet först", text: "Vi bygger förare som är säkra för livet — inte bara för uppkörningen." },
            { icon: Check, title: "Boka online", text: "Bekväm bokning och betalning med Klarna, kort eller Apple Pay." },
          ].map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-6 hover:shadow-soft hover:-translate-y-0.5 transition-all"
            >
              <div className="h-11 w-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Din väg till körkortet</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Fyra enkla steg.</h2>
          </div>

          <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["01", "Registrera dig", "Skapa konto och boka in introduktionssamtal."],
              ["02", "Riskutbildning 1", "Obligatorisk teori om alkohol, droger och risker."],
              ["03", "Övningskörning", "Personliga lektioner i din takt med erfaren lärare."],
              ["04", "Uppkörning & klart", "Risk 2 + teori- och körprov. Grattis till körkortet!"],
            ].map(([num, title, text]) => (
              <li key={num} className="relative rounded-2xl bg-card border border-border p-6">
                <span className="font-display text-4xl font-bold text-accent">{num}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-soft">
              <img
                src={happyDriver}
                alt="Glad elev med nytt körkort"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Wall of fame</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-balance">
              Hundratals nya förare. Varje år.
            </h2>
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {[
                { name: "Anna L.", text: "Bästa beslutet jag tagit. Pedagogiska lärare och så bra stämning!" },
                { name: "Pierre M.", text: "Klarade uppkörningen på första försöket. Tack Högdalen!" },
                { name: "Selma N.", text: "Flexibla tider passade perfekt med jobbet. Rekommenderas." },
                { name: "Magnus F.", text: "Kände mig trygg från första lektionen. Toppenbilar också." },
              ].map((t) => (
                <figure key={t.name} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex gap-0.5 text-accent">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm">{t.text}</blockquote>
                  <figcaption className="mt-3 text-xs font-semibold text-muted-foreground">— {t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 lg:p-16 text-primary-foreground shadow-elegant">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-balance">Redo att ta första steget?</h2>
            <p className="mt-4 text-primary-foreground/80 text-lg">
              Du är värd att unna dig friheten att köra vart du vill. Vi är här för att hjälpa dig hela vägen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.trafikskolaonline.se/skola/hogdalens"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-7 py-3.5 text-sm font-semibold hover:scale-[1.02] transition"
              >
                Boka online <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur px-7 py-3.5 text-sm font-semibold hover:bg-primary-foreground/20"
              >
                Kontakta oss
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
