import { ArrowRight, Braces, CheckCircle2, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { OperationsMockup, TelemetryMockup } from "./Mockups";

const whatsapp =
  "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Tenho%20um%20processo%20na%20minha%20empresa%20que%20gostaria%20de%20transformar%20em%20uma%20aplica%C3%A7%C3%A3o%20ou%20automatizar.%20Podemos%20conversar%3F";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-[860px] lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 -z-30 bg-[#02050b]" />
      <div className="absolute left-[8%] top-[-120px] -z-20 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[150px]" />
      <div className="absolute right-[-140px] top-28 -z-20 h-[620px] w-[620px] rounded-full bg-cyan-400/[0.08] blur-[170px]" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-45" />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
        <Reveal className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.06] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[.15em] text-blue-200">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            Sistemas • automação • integração
          </div>

          <h1 className="max-w-4xl text-[clamp(3.25rem,7.2vw,6.4rem)] font-semibold leading-[0.93] tracking-[-.065em] text-white">
            Eu construo software. <span className="text-gradient">E este site também é uma demonstração.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62 sm:text-xl sm:leading-9">
            Backend, integrações, automação e interfaces avançadas. <strong className="font-medium text-white">Role a página e experimente parte do que eu consigo construir.</strong>
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button inline-flex h-14 items-center justify-center gap-3 px-7 text-sm font-semibold">
              <MessageCircle size={18} /> Falar sobre um projeto
            </a>
            <a href="#build" className="outline-button inline-flex h-14 items-center justify-center gap-3 px-7 text-sm font-semibold">
              Explorar o site <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
            {[["+10 anos", "desenvolvendo"], ["Ponta a ponta", "produto e código"], ["Uso real", "foco na operação"]].map(([value, label]) => (
              <div key={value}>
                <strong className="text-lg font-semibold tracking-tight text-white">{value}</strong>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[.13em] text-white/35">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative mx-auto w-full max-w-2xl lg:min-h-[590px]">
          <div className="absolute inset-[14%] rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="absolute right-3 top-0 z-10 hidden items-center gap-2 rounded-lg border border-white/10 bg-[#07101d]/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[.12em] text-white/55 backdrop-blur-xl lg:flex">
            <Braces size={13} className="text-cyan-300" /> integração + dados + operação
          </div>
          <div className="relative z-10 lg:absolute lg:right-0 lg:top-12 lg:w-[88%] lg:rotate-[1deg]"><TelemetryMockup /></div>
          <div className="relative z-20 mt-5 w-[88%] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[70%] lg:-rotate-[1.5deg]"><OperationsMockup compact /></div>
          <div className="glass-chip absolute bottom-10 right-0 z-30 hidden p-4 lg:block">
            <p className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan-300">objetivo</p>
            <p className="mt-2 max-w-[190px] text-sm leading-6 text-white/72">Menos retrabalho. Mais rastreabilidade, dados e decisão.</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="container-page mt-16 lg:mt-24">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-white/[0.07] py-4 font-mono text-[10px] uppercase tracking-[.14em] text-white/35">
          <span className="text-white/60">Stack & integrações</span>
          {["JavaScript", "Node.js", "Python", "ADVPL", "PHP", "PostgreSQL", "Next.js", "Docker"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </Reveal>
    </section>
  );
}
