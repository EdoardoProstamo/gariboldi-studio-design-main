import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import heroImage from "@/assets/hero-clinic.jpg";

export function HeroSection() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Studio dentistico moderno con reception e sala d'attesa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <AnimatedSection animation="fade-in">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium bg-accent/20 text-accent rounded-full border border-accent/30">
            Studio Dentistico a Monza
          </span>
        </AnimatedSection>

        <AnimatedSection animation="slide-up" delay={100}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Dr. Gariboldi Stefano
          </h1>
        </AnimatedSection>

        <AnimatedSection animation="slide-up" delay={200}>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Cure odontoiatriche professionali con tecnologie all'avanguardia. 
            La vostra salute dentale è la nostra priorità.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-in" delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contatti"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors shadow-gold"
            >
              Prenota una Visita
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/servizi"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-foreground/10 text-primary-foreground font-medium rounded-lg hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/20"
            >
              Scopri i Servizi
            </Link>
          </div>
        </AnimatedSection>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
