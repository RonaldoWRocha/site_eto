import { ArrowRight, Braces, ChevronDown, MessageCircle, Mouse } from "lucide-react";
import { OperationsMockup, TelemetryMockup } from "./Mockups";

const whatsapp =
  "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Tenho%20um%20processo%20na%20minha%20empresa%20que%20gostaria%20de%20transformar%20em%20uma%20aplica%C3%A7%C3%A3o%20ou%20automatizar.%20Podemos%20conversar%3F";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-10 pt-[104px] sm:pt-[112px] lg:pb-12 lg:pt-[112px]">
      <div className="absolute inset-0 -z-30 bg-[#02050b]" />
      <div className="absolute left-[8%] top-[-120px] -z-20 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[150px]" />
      <div className="absolute right-[-140px] top-28 -z-20 h-[620px] w-[620px] rounded-full bg-cyan-400/[0.08] blur-[170px]" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-45" />

      <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-[.98fr_1.02fr] lg:gap-12">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.06] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[.15em] text-blue-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Sistemas • automação • integração
          </div>

          <h1 className="max-w-4xl text-[clamp(3.4rem,6.4vw,5.9rem)] font-semibold leading-[0.92] tracking-[-.065em] text-white">
            Transformo retrabalho em <span className="text-gradient">retorno.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62 sm:text-xl sm:leading-9">
            Sistemas, integrações e automações sob medida para tirar tarefas do caminho, conectar a operação e <strong className="font-medium text-white">fazer tecnologia devolver tempo, controle e resultado para o negócio.</strong>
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

          <a href="#build" className="mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left transition hover:border-blue-400/25 hover:bg-blue-400/[0.04]">
            <span className="relative flex h-10 w-7 items-start justify-center rounded-full border border-white/[0.16] bg-[#07101d] p-1.5">
              <Mouse size={14} className="absolute left-1/2 top-2 -translate-x-1/2 text-white/55" />
              <span className="mt-1.5 h-2 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.6)] animate-[scrollWheel_1.4s_ease-in-out_infinite]" />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[.16em] text-cyan-300">scroll to explore</span>
              <span className="mt-1 block text-sm text-white/55">Desça e veja as conexões puxando a experiência.</span>
            </span>
            <ChevronDown size={16} className="text-white/35" />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:min-h-[500px]">
          <div className="absolute inset-[14%] rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="absolute right-3 top-0 z-10 hidden items-center gap-2 rounded-lg border border-white/10 bg-[#07101d]/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[.12em] text-white/55 backdrop-blur-xl lg:flex">
            <Braces size={13} className="text-cyan-300" /> integração + dados + operação
          </div>
          <div className="relative z-10 lg:absolute lg:right-0 lg:top-6 lg:w-[86%] lg:rotate-[1deg]"><TelemetryMockup /></div>
          <div className="relative z-20 mt-5 w-[88%] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[68%] lg:-rotate-[1.5deg]"><OperationsMockup compact /></div>
          <div className="glass-chip absolute bottom-10 right-0 z-30 hidden p-4 lg:block">
            <p className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan-300">objetivo</p>
            <p className="mt-2 max-w-[190px] text-sm leading-6 text-white/72">Menos retrabalho. Mais rastreabilidade, dados e decisão.</p>
          </div>
        </div>
      </div>

      <div className="container-page relative z-10 mt-9 lg:mt-10">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-white/[0.07] py-4 font-mono text-[10px] uppercase tracking-[.14em] text-white/35">
          <span className="text-white/60">Stack & integrações</span>
          {["JavaScript", "Node.js", "Python", "n8n", "ADVPL", "PHP", "PostgreSQL", "Next.js", "Docker"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
