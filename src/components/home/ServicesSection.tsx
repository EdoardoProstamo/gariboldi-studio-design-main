import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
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

export function ServicesSection() {
  const featuredServices = SERVICES.slice(0, 3);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" className="text-center mb-12">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-accent/10 text-accent rounded-full">
            I Nostri Servizi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cure Odontoiatriche Complete
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Offriamo una gamma completa di trattamenti dentali per tutta la famiglia,
            utilizzando tecnologie moderne e metodiche all'avanguardia.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredServices.map((service, index) => (
            <AnimatedSection
              key={service.id}
              animation="slide-up"
              delay={index * 100}
            >
              <div className="group card-gradient rounded-xl border border-border overflow-hidden h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={serviceImages[service.image]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-in" className="text-center">
          <Link
            to="/servizi"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors"
          >
            Vedi tutti i servizi
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
