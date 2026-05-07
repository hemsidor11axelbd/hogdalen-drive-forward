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
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-primary/30 shadow-soft">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground text-primary">H</span>
          <span>Högdalens<span className="opacity-70">.</span></span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 rounded-md text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              activeProps={{ className: "px-3 py-2 rounded-md text-sm font-semibold text-primary-foreground bg-primary-foreground/15" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+46855444266" className="text-sm font-medium inline-flex items-center gap-1.5 text-primary-foreground/85 hover:text-primary-foreground">
            <Phone className="h-4 w-4" /> 08-55 444 266
          </a>
          <a
            href="https://www.trafikskolaonline.se/skola/hogdalens"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-primary-foreground text-primary px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition shadow-soft"
          >
            Boka tid
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-md hover:bg-primary-foreground/10"
          onClick={() => setOpen((v) => !v)}
          aria-label="Meny"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-primary-foreground/15 bg-primary">
          <nav className="px-5 py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-sm font-medium hover:bg-primary-foreground/10"
                activeProps={{ className: "px-3 py-3 rounded-md text-sm font-semibold bg-primary-foreground/15" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <a
              href="https://www.trafikskolaonline.se/skola/hogdalens"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary-foreground text-primary px-5 py-3 text-sm font-semibold"
            >
              Boka tid
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
