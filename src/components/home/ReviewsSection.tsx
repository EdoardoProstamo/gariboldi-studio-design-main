import { Star, ExternalLink } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { SITE_CONFIG } from "@/config/siteConfig";

const StarRow = () => {
  return (
    <div className="flex justify-center gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-5 h-5 text-accent fill-accent"
        />
      ))}
    </div>
  );
};

export function ReviewsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" className="text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
            Valutazioni dei pazienti
          </h2>

          <StarRow />

          <p className="text-lg font-medium text-foreground mb-2">
            Valutazione media: 5,0 su 5
          </p>

          <p className="text-sm text-muted-foreground mb-6 max-w-2xl mx-auto">
            Dato desunto da recensioni pubblicate e verificabili su Google
          </p>

          {SITE_CONFIG.googleReviewsUrl &&
            SITE_CONFIG.googleReviewsUrl !== "DA INSERIRE" && (
              <a
                href={SITE_CONFIG.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors"
              >
                Consulta le recensioni su Google
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

          <p className="text-muted-foreground italic mt-6">
            "Professionalità, trasparenza e attenzione alla persona orientano ogni fase del percorso di cura"
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
