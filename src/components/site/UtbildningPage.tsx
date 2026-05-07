import { Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";

export type UtbildningContent = {
  eyebrow: string;
  title: string;
  intro: string;
  icon: LucideIcon;
  highlights: string[];
  details: { heading: string; body: string }[];
  price?: string;
  ctaLabel?: string;
  heroImage?: string;
};

export function UtbildningPage({ content }: { content: UtbildningContent }) {
  const Icon = content.icon;
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        {content.heroImage && (
          <>
            <img src={content.heroImage} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.65)_60%,oklch(0.3_0.06_45/0.3)_100%)]" />
          </>
        )}
        <div className={`mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24 ${content.heroImage ? "text-white" : ""}`}>
          <Link to="/utbildningar" className={`text-sm font-medium hover:underline ${content.heroImage ? "text-white/90" : "text-primary"}`}>
            ← Alla utbildningar
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <div className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-soft">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className={`text-sm font-semibold uppercase tracking-wider ${content.heroImage ? "text-white/90" : "text-primary"}`}>{content.eyebrow}</p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-balance max-w-3xl">{content.title}</h1>
            </div>
          </div>
          <p className={`mt-6 text-lg max-w-2xl ${content.heroImage ? "text-white/85" : "text-muted-foreground"}`}>{content.intro}</p>
          {content.price && (
            <p className="mt-4 text-2xl font-display font-bold">{content.price}</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {content.details.map((d) => (
            <div key={d.heading}>
              <h2 className="text-2xl font-bold">{d.heading}</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>
        <aside className="rounded-2xl border border-border bg-card p-6 h-fit">
          <h3 className="font-semibold">Det här ingår</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {content.highlights.map((h) => (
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
            {content.ctaLabel ?? "Boka nu"} <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/kontakt"
            className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-muted"
          >
            Har du frågor? Kontakta oss
          </Link>
        </aside>
      </section>
    </Layout>
  );
}
