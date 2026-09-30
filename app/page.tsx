import { AboutSection } from "@/components/AboutSection";
import { CapabilityLab } from "@/components/CapabilityLab";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { SectionConnector } from "@/components/SectionConnector";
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
        <SectionConnector from="diagnóstico" to="runtime lab" note="o fluxo sai da arquitetura e entra na stack executando em tempo real" icon="workflow" />
        <CapabilityLab />
        <SectionConnector from="runtime lab" to="cases reais" note="depois da tecnologia, entram as aplicações em operação" icon="stack" />
        <SystemsShowcase />
        <SectionConnector from="cases reais" to="processo" note="cada projeto volta para a mesma lógica: entender, conectar e entregar" icon="cases" />
        <ProcessSection />
        <SectionConnector from="processo" to="sobre" note="resultado e forma de pensar andando na mesma linha" icon="data" />
        <TestimonialsSection />
        <AboutSection />
        <SectionConnector from="sobre" to="contato" note="se fizer sentido para o seu negócio, o próximo nó é a conversa" icon="message" />
        <ContactCTA />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
