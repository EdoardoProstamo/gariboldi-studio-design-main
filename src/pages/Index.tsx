import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ContactCTASection } from "@/components/home/ContactCTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <HowWeWorkSection />
      <ReviewsSection />
      <ContactCTASection />
    </Layout>
  );
};

export default Index;
