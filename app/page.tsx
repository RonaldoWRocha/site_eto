import { AboutSection } from "@/components/AboutSection";
import { CapabilityLab } from "@/components/CapabilityLab";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollBuild } from "@/components/ScrollBuild";
import { SystemsShowcase } from "@/components/SystemsShowcase";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScrollBuild />
        <CapabilityLab />
        <SystemsShowcase />
        <ProcessSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactCTA />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
