import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="currentColor">
                  <path d="M12 2C9 2 7 4.5 7 8c0 2 1 3.5 2 4.5l-1 7c-.1.5.3 1 .8 1h6.4c.5 0 .9-.5.8-1l-1-7c1-1 2-2.5 2-4.5 0-3.5-2-6-5-6z"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold">{SITE_CONFIG.name}</p>
                <p className="text-sm text-primary-foreground/70">{SITE_CONFIG.category}</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Cure odontoiatriche professionali a Monza. Qualità, competenza e attenzione al paziente.
            </p>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="font-semibold mb-4 text-accent">Contatti</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent" />
                <span className="text-primary-foreground/80">{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <a 
                  href={`tel:${SITE_CONFIG.phone}`} 
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-accent">Link Utili</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/servizi" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Servizi
              </Link>
              <Link to="/contatti" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Contatti
              </Link>
              <Link to="/privacy" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookie" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>© {currentYear} {SITE_CONFIG.name}. Tutti i diritti riservati.</p>
            <p>P.IVA: {SITE_CONFIG.piva}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
