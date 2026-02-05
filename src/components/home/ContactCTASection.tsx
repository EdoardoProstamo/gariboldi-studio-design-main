import { Link } from "react-router-dom";
import { Phone, MapPin, ArrowRight } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { SITE_CONFIG } from "@/config/siteConfig";
import ctaImage from "@/assets/StudioDentistico.png";

export function ContactCTASection() {
  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <AnimatedSection animation="fade-in">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-accent/10 text-accent rounded-full">
              Contattaci
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Prenota la Tua Visita
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Siamo a disposizione per rispondere alle tue domande e fissare un appuntamento.
              Il nostro team ti accoglierà in un ambiente moderno e confortevole.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Indirizzo</p>
                  <p className="text-muted-foreground">{SITE_CONFIG.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Telefono</p>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-accent hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contatti"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors shadow-gold"
              >
                Contattaci
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background text-foreground font-medium rounded-lg hover:bg-muted transition-colors border border-border"
              >
                Apri su Google Maps
              </a>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection animation="slide-up" delay={100}>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src={ctaImage}
                alt="Ingresso dello studio dentistico Dr. Gariboldi Stefano a Monza"
                className="w-full h-auto"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
