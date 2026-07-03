import { ArrowRight, Layers3, PlayCircle, Sparkles, Workflow } from "lucide-react";
import { Reveal } from "./Reveal";
import { SecretariaMockup, TelemetryMockup } from "./Mockups";

const highlights = [
  ["Sistemas", "Produtos robustos e escaláveis", Layers3],
  ["Processo", "Clareza do briefing à entrega", Workflow],
  ["Conteúdo", "Presença digital com propósito", PlayCircle],
  ["Impacto", "Tecnologia aplicada ao resultado", Sparkles]
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-18">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_20%,rgba(29,104,255,0.18),transparent_22%),radial-gradient(circle_at_76%_18%,rgba(37,99,235,0.22),transparent_28%),linear-gradient(180deg,#040812_0%,#05070d_55%,#050505_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.18] [background-image:linear-gradient(rgba(88,133,255,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(88,133,255,0.08)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="container-page grid items-center gap-9 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5 text-techBlue sm:mb-6">Portfólio • Sistemas • Serviços</p>
          <h1 className="font-serif-display text-[clamp(3.4rem,17vw,8rem)] leading-[0.9] text-ivory">
            Éto Rocha
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1.08rem,6vw,1.9rem)] leading-tight text-ivory/92 sm:mt-6">
            Transformo ideias em produtos digitais que resolvem problemas reais.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
            Desenvolvimento web, sistemas sob medida, automações, dashboards e presença digital.
            Tudo com clareza, estratégia e foco em resultado.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a href="#portfolio" className="primary-button inline-flex h-13 items-center justify-center gap-3 px-6 text-sm font-semibold sm:h-14 sm:px-8">
              Ver portfólio <ArrowRight size={17} />
            </a>
            <a href="https://wa.me/5548998328004" target="_blank" rel="noreferrer" className="outline-button inline-flex h-13 items-center justify-center gap-3 px-6 text-sm font-semibold sm:h-14 sm:px-8">
              Falar comigo
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative grid gap-4 sm:gap-5 lg:min-h-[540px]">
            <div className="absolute inset-x-[8%] top-6 hidden h-64 rounded-full bg-techBlue/14 blur-3xl lg:block" />
            <div className="relative z-10 lg:absolute lg:right-0 lg:top-0 lg:w-[74%] lg:rotate-1">
              <TelemetryMockup />
            </div>
            <div className="relative z-20 lg:absolute lg:bottom-0 lg:left-0 lg:w-[56%] lg:-rotate-1">
              <SecretariaMockup compact />
            </div>
            <div className="relative z-30 rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-md lg:absolute lg:bottom-10 lg:right-10 lg:max-w-[260px]">
              <p className="eyebrow text-techBlue">Foco</p>
              <p className="mt-3 text-sm leading-7 text-ivory/86">
                Portfólio e serviços com prioridade em contato, confiança e projetos reais.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-9 grid gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
        {highlights.map(([title, text, Icon], index) => {
          const CurrentIcon = Icon as typeof Layers3;
          return (
            <Reveal key={title as string} delay={index * 0.04}>
              <div className="card-surface flex h-full items-start gap-4 p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-techBlue/25 bg-techBlue/8 text-techBlue">
                  <CurrentIcon size={20} />
                </span>
                <div>
                  <h3 className="text-lg text-ivory">{title as string}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{text as string}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
