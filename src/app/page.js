import HeroSlider from "@/components/HeroSlider";
import StatsCounterSection from "@/components/StatsCounterSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import AwardsSection from "@/components/AwardsSection";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <StatsCounterSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <AwardsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
