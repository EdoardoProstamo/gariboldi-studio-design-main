import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SITE_CONFIG } from "@/config/siteConfig";
import studioImage from "@/assets/studio.jpg";

const Contatti = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" className="text-center">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-accent/10 text-accent rounded-full">
              Contatti
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Come Trovarci
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Siamo a vostra disposizione per informazioni e appuntamenti.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info Cards */}
            <div className="space-y-6">
              <AnimatedSection animation="slide-up">
                <div className="card-gradient rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">Indirizzo</h3>
                      <p className="text-muted-foreground mb-4">
                        {SITE_CONFIG.address.full}
                      </p>
                      <a
                        href={SITE_CONFIG.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
                      >
                        Apri su Google Maps
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="slide-up" delay={100}>
                <div className="card-gradient rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">Telefono</h3>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="text-2xl font-bold text-accent hover:underline"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <p className="text-muted-foreground mt-2 text-sm">
                        Chiamaci per informazioni o per prenotare un appuntamento
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="slide-up" delay={200}>
                <div className="card-gradient rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">Orari di Apertura</h3>
                      <p className="text-muted-foreground">
                        {SITE_CONFIG.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Image */}
            <AnimatedSection animation="fade-in" delay={100}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full min-h-[400px]">
                <img
                  src={studioImage}
                  alt="Interno dello studio dentistico"
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Prima Visita
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La prima visita è fondamentale per conoscerci e valutare insieme le tue esigenze. 
              Durante l'appuntamento effettueremo un esame completo e discuteremo le opzioni 
              di trattamento più adatte a te.
            </p>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Contatti;
