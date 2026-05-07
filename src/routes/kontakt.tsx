import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import kontaktImg from "@/assets/page-kontakt.jpg";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt — Högdalens Trafikskola" },
      { name: "description", content: "Ring, mejla eller besök Högdalens Trafikskola i södra Stockholm." },
      { property: "og:title", content: "Kontakt — Högdalens Trafikskola" },
      { property: "og:description", content: "Vi finns här för dig — ring eller besök oss i Högdalen." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <img src={kontaktImg} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.2_0.03_45/0.85)_0%,oklch(0.25_0.05_45/0.6)_60%,oklch(0.3_0.06_45/0.25)_100%)]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-28 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Kontakt</p>
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold text-balance max-w-3xl">
            Säg hej. Vi svarar gärna.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20 grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {[
            { icon: Phone, label: "Telefon", value: "08-55 444 266", href: "tel:+46855444266" },
            { icon: Phone, label: "Mobil", value: "0760-211 411", href: "tel:+46760211411" },
            { icon: Mail, label: "E-post", value: "info@hogdalenstrafikskola.se", href: "mailto:info@hogdalenstrafikskola.se" },
            { icon: MapPin, label: "Besöksadress", value: "Högdalen, Stockholm" },
            { icon: Clock, label: "Öppettider", value: "Mån–Fre 09:00–18:00 · Lör 10:00–14:00" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-soft transition"
            >
              <div className="h-11 w-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            </a>
          ))}
        </div>

        <form
          className="rounded-3xl bg-surface border border-border p-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Tack! Vi återkommer så snart vi kan.");
          }}
        >
          <h2 className="text-2xl font-bold">Skicka ett meddelande</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Namn</span>
              <input required className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Telefon</span>
              <input className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">E-post</span>
            <input type="email" required className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Meddelande</span>
            <textarea required rows={5} className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <button className="w-full rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition">
            Skicka meddelande
          </button>
        </form>
      </section>
    </Layout>
  );
}
