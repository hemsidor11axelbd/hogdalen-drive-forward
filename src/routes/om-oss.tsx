import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import omossImg from "@/assets/page-omoss.jpg";

export const Route = createFileRoute("/om-oss")({
  head: () => ({
    meta: [
      { title: "Om oss — Högdalens Trafikskola" },
      { name: "description", content: "Vi är Körkortsbolaget Stockholm Högdalens Trafikskola — ett team av engagerade trafiklärare i södra Stockholm." },
      { property: "og:title", content: "Om oss — Högdalens Trafikskola" },
      { property: "og:description", content: "Möt teamet bakom Högdalens Trafikskola." },
    ],
  }),
  component: Page,
});

const team = ["Anna", "Victoria", "Pierre", "André", "Balder", "Magnus", "Lana", "Fridlund", "Selma", "Jimmy", "Marta", "Anwar"];

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={omossImg} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.6)_60%,oklch(0.3_0.06_45/0.25)_100%)]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Om oss</p>
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold text-balance max-w-3xl">
            Engagerade trafiklärare med ett enda mål — din körglädje.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl">
            Körkortsbolaget Stockholm Högdalens Trafikskola AB drivs av människor som
            brinner för trafiksäkerhet och bra pedagogik.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold">Vår filosofi</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Att ta körkort är roligt — men det kräver också arbete. En körkortsutbildning består
            av två huvuddelar: teori och praktik. Det bästa är när du varvar dem så att teori
            blir praktik. Vi planerar lektionerna i samråd med dig, utifrån dina förkunskaper, så
            att du känner dig så trygg som möjligt.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            När du har körkort ska du klara situationer som kan uppstå i trafiken. Därför övar vi
            på en bredd av moment — inte bara det som krävs vid uppkörningen.
          </p>
        </div>

        <div className="rounded-3xl bg-surface border border-border p-8">
          <h3 className="text-xl font-semibold">Snabbfakta</h3>
          <dl className="mt-6 grid grid-cols-2 gap-6">
            {[
              ["20+", "Års erfarenhet"],
              ["12", "Trafiklärare"],
              ["1000+", "Elever"],
              ["4.8★", "Snittbetyg"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="text-4xl font-display font-bold text-primary">{k}</dt>
                <dd className="text-sm text-muted-foreground mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 pb-24">
        <h2 className="text-3xl font-bold">Vårt team</h2>
        <p className="text-muted-foreground mt-2">Möt lärarna som tar dig hela vägen.</p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {team.map((name, i) => (
            <div key={name} className="rounded-2xl border border-border bg-card p-5 text-center">
              <div
                className="mx-auto h-16 w-16 rounded-full flex items-center justify-center font-display font-bold text-xl text-primary-foreground"
                style={{ background: `linear-gradient(135deg, oklch(0.27 0.07 255), oklch(${0.5 + (i % 4) * 0.05} 0.15 ${50 + i * 20}))` }}
              >
                {name[0]}
              </div>
              <p className="mt-3 text-sm font-semibold">{name}</p>
              <p className="text-xs text-muted-foreground">Trafiklärare</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
