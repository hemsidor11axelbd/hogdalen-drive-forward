import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display font-bold text-xl">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">H</span>
            Högdalens Trafikskola
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70 max-w-md">
            Körkortsbolaget Stockholm Högdalens Trafikskola AB. Vi gör dig till en trygg, säker
            och självsäker förare — i din takt.
          </p>
          <a
            href="https://facebook.com/hogdalenstrafikskola"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm hover:text-accent"
          >
            <Facebook className="h-4 w-4" /> Följ oss på Facebook
          </a>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Sidor</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/utbildningar" className="hover:text-accent">Utbildningar</Link></li>
            <li><Link to="/priser" className="hover:text-accent">Priser</Link></li>
            <li><Link to="/om-oss" className="hover:text-accent">Om oss</Link></li>
            <li><Link to="/kontakt" className="hover:text-accent">Kontakt</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Kontakt</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /> 08-55 444 266</li>
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /> 0760-211 411</li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /> info@hogdalenstrafikskola.se</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /> Högdalen, Stockholm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-6 text-xs text-primary-foreground/60 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Körkortsbolaget Stockholm Högdalens Trafikskola AB</span>
          <span>Betala med Visa · Mastercard · Klarna · Apple Pay</span>
        </div>
      </div>
    </footer>
  );
}
