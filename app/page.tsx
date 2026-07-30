import { AboutSection } from "@/components/AboutSection";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { TrajectorySection } from "@/components/TrajectorySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SystemsShowcase } from "@/components/SystemsShowcase";
import { LeadFlowSection } from "@/components/LeadFlowSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SystemsShowcase />
        <ServicesSection />
        <AboutSection />
        <TrajectorySection />
        <TestimonialsSection />
        <LeadFlowSection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
