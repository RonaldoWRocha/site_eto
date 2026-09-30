import { ArrowRight, DatabaseZap, Fuel, MapPinned, Route } from "lucide-react";
import { Reveal } from "./Reveal";
import { OperationsMockup, TelemetryMockup } from "./Mockups";

const cases = [
  {
    index: "01",
    title: "Gestão operacional para transportadora",
    kicker: "Do Excel para uma operação centralizada",
    description:
      "Sistema desenvolvido para substituir controles espalhados em planilhas e concentrar rotinas críticas da empresa em uma única aplicação.",
    bullets: ["Gestão de abastecimentos", "Financeiro e lançamentos", "Controle de jornadas", "Cadastros e operação diária"],
    stack: "Next.js • Python • PostgreSQL • Docker",
    icon: Route,
    visual: "operations"
  },
  {
    index: "02",
    title: "Telemetria integrada à Trucks",
    kicker: "Dados de rastreamento virando ferramenta de operação",
    description:
      "Camada de software criada para consumir a telemetria da Trucks e organizar a leitura da frota em uma experiência própria, mais direta para a equipe.",
    bullets: ["Mapa e posição da frota", "Status dos veículos", "Motoristas e dados operacionais", "Integração com telemetria externa"],
    stack: "Next.js • APIs • Integrações • Mapas",
    icon: MapPinned,
    visual: "telemetry"
  },
  {
    index: "03",
    title: "Automações e integrações de processo",
    kicker: "Quando o problema não pede outro sistema inteiro",
    description:
      "Fluxos que conectam ferramentas e eliminam trabalho manual: captura de dados, validações, notificações, APIs e rotinas assistidas por IA.",
    bullets: ["Integrações entre sistemas", "Automação com n8n", "APIs e webhooks", "Fluxos com IA quando faz sentido"],
    stack: "n8n • Node.js • Python • APIs • IA",
    icon: DatabaseZap,
    visual: "automation"
  }
];

function AutomationVisual() {
  return (
    <div className="tech-panel h-full min-h-[260px] p-5 sm:min-h-[310px] sm:p-7">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan-300">workflow</p><p className="mt-1 text-sm font-medium text-white">process.order.sync</p></div>
        <span className="rounded-md border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-1 font-mono text-[9px] uppercase text-emerald-300">active</span>
      </div>
      <div className="mt-7 grid gap-3">
        {[['01','Entrada recebida','Webhook'],['02','Validar dados','Rule engine'],['03','Atualizar sistema','API'],['04','Notificar equipe','Automação']].map(([n,title,type], index) => (
          <div key={n} className="relative flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
            {index < 3 ? <span className="absolute left-[29px] top-[100%] h-3 w-px bg-blue-400/40" /> : null}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-blue-400/20 bg-blue-400/[0.08] font-mono text-[9px] text-blue-300">{n}</span>
            <div className="min-w-0 flex-1"><p className="text-sm text-white/85">{title}</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.12em] text-white/30">{type}</p></div>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SystemsShowcase() {
  return (
    <section id="projetos" className="section-border py-16 sm:py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-techBlue">Cases selecionados</p>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.045em] text-white sm:text-5xl lg:text-6xl">
              Software construído em cima de problema real.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted lg:justify-self-end">
            Menos vitrine de ideia. Mais contexto, problema e solução — mostrando o tipo de transformação que eu consigo levar para dentro de uma operação.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:mt-14">
          {cases.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="case-card grid min-w-0 overflow-hidden lg:grid-cols-[.88fr_1.12fr]">
                  <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[.18em] text-blue-300">case / {item.index}</span>
                      <Icon size={21} className="text-white/35" />
                    </div>
                    <p className="mt-10 font-mono text-[10px] uppercase tracking-[.15em] text-white/35">{item.kicker}</p>
                    <h3 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-.035em] text-white sm:text-4xl">{item.title}</h3>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-white/52 sm:text-base sm:leading-8">{item.description}</p>
                    <div className="mt-7 grid gap-2 sm:grid-cols-2">
                      {item.bullets.map((bullet) => <span key={bullet} className="flex items-center gap-2 text-sm text-white/68"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />{bullet}</span>)}
                    </div>
                    <p className="mt-8 border-t border-white/[0.07] pt-5 font-mono text-[10px] uppercase tracking-[.13em] text-white/30">{item.stack}</p>
                  </div>
                  <div className="border-t border-white/[0.07] bg-[#040913] p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
                    {item.visual === "operations" ? <OperationsMockup /> : item.visual === "telemetry" ? <TelemetryMockup /> : <AutomationVisual />}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-6">
          <a href="#contato" className="group flex flex-col gap-5 rounded-2xl border border-blue-400/15 bg-blue-400/[0.035] p-6 transition hover:border-blue-400/30 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-blue-300">próximo case</p><h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">Sua empresa ainda opera partes importantes na planilha?</h3></div>
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-300 transition group-hover:text-white">Vamos mapear isso <ArrowRight size={16} /></span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
