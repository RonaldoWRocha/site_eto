import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { SecretariaMockup, TelemetryMockup } from "./Mockups";

const whatsapp =
  "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Tenho%20um%20processo%20na%20minha%20empresa%20que%20gostaria%20de%20transformar%20em%20uma%20aplica%C3%A7%C3%A3o%20ou%20automatizar.%20Podemos%20conversar%3F";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-14 pt-32 sm:pt-36 lg:min-h-[820px] lg:pb-20 lg:pt-40">
      <div className="absolute inset-0 -z-30 bg-[#030711]" />
      <div className="absolute -left-48 top-0 -z-20 h-[620px] w-[620px] rounded-full bg-blue-700/20 blur-[140px]" />
      <div className="absolute -right-40 top-12 -z-20 h-[680px] w-[680px] rounded-full bg-cyan-500/[0.10] blur-[150px]" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-40" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <Reveal className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs font-semibold text-blue-200">
            <Sparkles size={14} /> Tecnologia desenhada para a sua operação
          </div>
          <h1 className="max-w-4xl font-serif-display text-[clamp(3.15rem,8vw,6.7rem)] leading-[0.94] text-white">
            Sua operação, mais <span className="text-gradient">simples e inteligente.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl sm:leading-9">
            Desenvolvo <strong className="font-medium text-white">aplicações sob medida e automações</strong> para reduzir tarefas manuais, conectar processos e dar mais controle ao seu negócio.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button inline-flex h-14 items-center justify-center gap-3 px-7 text-sm font-semibold">
              <MessageCircle size={18} /> Conversar sobre meu projeto
            </a>
            <a href="#projetos" className="outline-button inline-flex h-14 items-center justify-center gap-3 px-7 text-sm font-semibold">
              Ver projetos <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/55">
            {["Atendimento direto", "Escopo transparente", "Solução pensada para uso real"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-400" />{item}</span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative mx-auto w-full max-w-2xl lg:min-h-[560px]">
          <div className="absolute inset-[12%] rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="relative z-10 lg:absolute lg:right-0 lg:top-0 lg:w-[88%] lg:rotate-1"><TelemetryMockup /></div>
          <div className="relative z-20 mt-5 w-[82%] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[62%] lg:-rotate-2"><SecretariaMockup compact /></div>
          <div className="glass-chip absolute bottom-8 right-0 z-30 hidden p-4 lg:block">
            <p className="text-xs uppercase tracking-[.18em] text-blue-300">Resultado</p>
            <p className="mt-2 max-w-[190px] text-sm leading-6 text-white/75">Menos tarefas repetitivas. Mais visibilidade para decidir.</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="container-page mt-14 lg:mt-20">
        <div className="grid overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] sm:grid-cols-3">
          {[["+10 anos", "construindo soluções"], ["+50 projetos", "entre sistemas e automações"], ["Ponta a ponta", "da ideia à implantação"]].map(([value, label]) => (
            <div key={value} className="border-white/[0.08] p-5 text-center sm:border-r sm:last:border-r-0">
              <strong className="font-serif-display text-2xl text-white sm:text-3xl">{value}</strong>
              <p className="mt-1 text-xs uppercase tracking-[.13em] text-white/45">{label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
