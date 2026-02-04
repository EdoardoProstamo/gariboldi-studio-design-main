import { AnimatedSection } from "../AnimatedSection";
import { HOW_WE_WORK_STEPS } from "@/config/siteConfig";
import studioImage from "@/assets/studio.jpg";

export function HowWeWorkSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <AnimatedSection animation="fade-in">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src={studioImage}
                alt="Sala operatoria dello studio dentistico con attrezzature moderne"
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/90 to-transparent">
                <p className="text-primary-foreground font-semibold">
                  Tecnologie all'avanguardia
                </p>
                <p className="text-primary-foreground/80 text-sm">
                  Per cure precise e confortevoli
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <div>
            <AnimatedSection animation="fade-in" className="mb-8">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-accent/10 text-accent rounded-full">
                Il Nostro Metodo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Come Lavoriamo
              </h2>
              <p className="text-muted-foreground">
                Un percorso chiaro e trasparente, dalla prima visita al mantenimento dei risultati.
              </p>
            </AnimatedSection>

            <div className="space-y-6">
              {HOW_WE_WORK_STEPS.map((step, index) => (
                <AnimatedSection
                  key={step.number}
                  animation="slide-up"
                  delay={index * 100}
                >
                  <div className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-sm group-hover:bg-accent transition-colors">
                      {step.number}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="font-semibold text-foreground mb-1">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
