import { ArrowUpRight, Clock3, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";

const whatsapp = "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Tenho%20um%20processo%20na%20minha%20empresa%20que%20gostaria%20de%20transformar%20em%20uma%20aplica%C3%A7%C3%A3o%20ou%20automatizar.%20Podemos%20conversar%3F";

export function ContactCTA() {
  return (
    <section id="contato" className="px-2 pb-8 pt-6 sm:px-4 sm:pb-12">
      <Reveal className="container-page">
        <div className="cta-panel relative overflow-hidden px-6 py-12 text-center sm:px-10 sm:py-16 lg:py-20">
          <div className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-blue-400/25 blur-[110px]" />
          <div className="relative mx-auto max-w-4xl">
            <p className="eyebrow text-blue-200">Vamos conversar</p>
            <h2 className="mt-5 font-serif-display text-4xl leading-[1.02] text-white sm:text-5xl lg:text-7xl">Existe um processo travando sua empresa?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">Conte-me o cenário. Em uma conversa inicial, avaliamos se uma aplicação ou automação é o melhor caminho para resolver.</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-white px-7 text-sm font-bold text-[#071126] shadow-2xl transition hover:-translate-y-1">
              <MessageCircle size={18} /> Conversar sobre meu projeto <ArrowUpRight size={17} />
            </a>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-white/45"><Clock3 size={14} /> Você fala diretamente comigo. Respondo assim que possível.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
