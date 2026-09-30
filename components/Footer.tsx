import { Github, Instagram, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";

const whatsapp = "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Vi%20seu%20site%20e%20quero%20conversar%20sobre%20um%20projeto.";

export function Footer() {
  return (
    <footer className="section-border pt-12">
      <div className="footer-main container-page grid gap-10 pb-10 md:grid-cols-[1.3fr_.7fr_1fr]">
        <div className="footer-brand">
          <Image src="/images/eto-logo.png" alt="Éto Rocha — Consultoria & Tecnologia" width={2172} height={724} sizes="(min-width: 1024px) 340px, 270px" className="h-auto w-[270px] lg:w-[340px]" />
          <p className="mt-5 max-w-md text-sm leading-7 text-muted">Aplicações sob medida e automações para transformar processos complexos em operações mais simples, conectadas e eficientes.</p>
        </div>
        <nav className="footer-navigation grid content-start gap-3 text-sm text-muted" aria-label="Navegação do rodapé">
          <a href="#build" className="hover:text-white">Experiência</a><a href="#lab" className="hover:text-white">Lab</a><a href="#projetos" className="hover:text-white">Cases</a><a href="#sobre" className="hover:text-white">Sobre</a>
        </nav>
        <div className="footer-socials grid content-start gap-3 text-sm text-muted md:justify-self-end">
          <a href="mailto:ronaldo@etorocha.com.br" className="inline-flex items-center gap-2 hover:text-white"><Mail size={16} /><span>ronaldo@etorocha.com.br</span></a>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><MessageCircle size={16} /> (48) 99832-8004</a>
          <a href="https://github.com/RonaldoWRocha" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Github size={16} /> GitHub</a>
          <a href="https://www.instagram.com/etorocha.ti/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Instagram size={16} /> Instagram</a>
        </div>
      </div>
      <div className="border-t border-white/[0.07] py-5"><div className="container-page flex flex-col gap-2 text-xs text-muted sm:flex-row sm:justify-between"><p>© 2026 Éto Rocha. Todos os direitos reservados.</p><p>Tecnologia que resolve</p></div></div>
    </footer>
  );
}
