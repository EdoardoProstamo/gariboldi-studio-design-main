import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SERVICES } from "@/config/siteConfig";
import serviceGeneral from "@/assets/service-general.jpg";
import serviceImplants from "@/assets/service-implants.jpg";
import serviceOrthodontics from "@/assets/service-orthodontics.jpg";
import serviceSbiancamentoDentale from "@/assets/IgienePrevenzione.png";
import serviceEndodonzia from "@/assets/Parodontologia.png";
import serviceProtesiDentarie from "@/assets/ProtesiDentali.png";

const serviceImages: Record<string, string> = {
  "service-general": serviceGeneral,
  "service-implants": serviceImplants,
  "service-orthodontics": serviceOrthodontics,
  "ProtesiDentali.png": serviceProtesiDentarie,
  "IgienePrevenzione.png": serviceSbiancamentoDentale,
  "Parodontologia.png": serviceEndodonzia,
};

const Servizi = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" className="text-center">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-accent/10 text-accent rounded-full">
              I Nostri Servizi
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Cure Odontoiatriche Complete
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Offriamo una gamma completa di trattamenti dentali per tutta la famiglia,
              utilizzando tecnologie moderne e metodiche all'avanguardia.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {SERVICES.map((service, index) => (
              <AnimatedSection
                key={service.id}
                animation="slide-up"
                delay={index * 50}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={serviceImages[service.image]}
                        alt={service.title}
                        className="w-full h-64 lg:h-80 object-cover"
                      />
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.tags.map((tag) => (
                        <span key={tag} className="service-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {service.description}
                    </p>

                    {/* Decorative line */}
                    <div className="mt-6 w-16 h-0.5 bg-accent" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Hai bisogno di una consulenza?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Prenota una visita per valutare insieme il trattamento più adatto alle tue esigenze.
            </p>
            <a
              href="/contatti"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors shadow-gold"
            >
              Prenota una Visita
            </a>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Servizi;
