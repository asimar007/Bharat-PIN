import HeroSection from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import SEO from "@/components/SEO";

export default function HomePage() {
  return (
    <>
      <SEO
        title="Bharat Pin - India Map & Location Finder"
        description="Find and share precise locations across India with Bharat Pin. Explore the map and get your Bharat PIN"
        path="/"
      />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <UseCasesSection />
      <About />
      <Footer />
    </>
  );
}
