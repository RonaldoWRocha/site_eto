import { AboutSection } from "@/components/AboutSection";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SystemsShowcase } from "@/components/SystemsShowcase";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <SystemsShowcase />
        <ProcessSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
