import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import logoMark from "@/assets/logo-mark.png";

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-navy text-brand-navy-foreground border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display font-bold text-xl">
            <img src={logoMark} alt="Högdalens Trafikskola" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md bg-white p-0.5" />
            Högdalens Trafikskola
          </div>
          <p className="mt-4 text-sm text-brand-navy-foreground/70 max-w-md">
            Körkortsbolaget Stockholm Högdalens Trafikskola AB. Vi gör dig till en trygg, säker
            och självsäker förare — i din takt.
          </p>
          <a
            href="https://facebook.com/hogdalenstrafikskola"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:opacity-80"
          >
            <Facebook className="h-4 w-4" /> Följ oss på Facebook
          </a>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-brand-navy-foreground">Sidor</h4>
          <ul className="space-y-2 text-sm text-brand-navy-foreground/70">
            <li><Link to="/utbildningar" className="hover:text-primary">Utbildningar</Link></li>
            <li><Link to="/priser" className="hover:text-primary">Priser</Link></li>
            <li><Link to="/om-oss" className="hover:text-primary">Om oss</Link></li>
            <li><Link to="/kontakt" className="hover:text-primary">Kontakt</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-brand-navy-foreground">Kontakt</h4>
          <ul className="space-y-3 text-sm text-brand-navy-foreground/70">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" /> 08-55 444 266</li>
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" /> 0760-211 411</li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" /> info@hogdalenstrafikskola.se</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Högdalen, Stockholm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-6 text-xs text-brand-navy-foreground/60 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Körkortsbolaget Stockholm Högdalens Trafikskola AB</span>
          <span>Betala med Visa · Mastercard · Klarna · Apple Pay</span>
        </div>
      </div>
    </footer>
  );
}
