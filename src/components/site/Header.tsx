import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const nav = [
  { to: "/", label: "Hem" },
  { to: "/utbildningar", label: "Utbildningar" },
  { to: "/moped", label: "Moped" },
  { to: "/priser", label: "Priser" },
  { to: "/om-oss", label: "Om oss" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur text-foreground border-b border-border shadow-soft">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">H</span>
          <span>Högdalens<span className="text-primary">.</span></span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 rounded-md text-sm font-medium text-foreground/75 hover:text-primary hover:bg-primary/5 transition-colors"
              activeProps={{ className: "px-3 py-2 rounded-md text-sm font-semibold text-primary bg-primary/10" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+46855444266" className="text-sm font-medium inline-flex items-center gap-1.5 text-foreground/75 hover:text-primary">
            <Phone className="h-4 w-4 text-primary" /> 08-55 444 266
          </a>
          <a
            href="https://www.trafikskolaonline.se/skola/hogdalens"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition shadow-soft"
          >
            Boka tid
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-md hover:bg-primary/10 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Meny"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="px-5 py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-sm font-medium text-foreground/80 hover:bg-primary/5 hover:text-primary"
                activeProps={{ className: "px-3 py-3 rounded-md text-sm font-semibold bg-primary/10 text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <a
              href="https://www.trafikskolaonline.se/skola/hogdalens"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold"
            >
              Boka tid
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
