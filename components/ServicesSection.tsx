import { ArrowUpRight, Blocks, Check, GitMerge, Workflow } from "lucide-react";
import { Reveal } from "./Reveal";

const solutions = [
  {
    number: "01",
    title: "Aplicações sob medida",
    description: "Sistemas internos, portais, dashboards e plataformas criados em torno do processo real da sua empresa — sem obrigar sua operação a caber em uma ferramenta genérica.",
    icon: Blocks,
    items: ["Sistemas de gestão e operação", "Portais e áreas do cliente", "Dashboards e indicadores", "Produtos digitais e SaaS"]
  },
  {
    number: "02",
    title: "Automações e integrações",
    description: "Conecto ferramentas, dados e equipes para eliminar tarefas repetitivas, reduzir erros e fazer a informação chegar ao lugar certo no momento certo.",
    icon: Workflow,
    items: ["Automação de processos", "Integrações entre sistemas e APIs", "Fluxos com IA e n8n", "Atendimento e notificações"]
  }
];

export function ServicesSection() {
  return (
    <section id="solucoes" className="section-border relative py-16 sm:py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow text-techBlue">Como eu posso ajudar</p>
            <h2 className="mt-5 font-serif-display text-4xl leading-[1.04] text-white sm:text-5xl lg:text-6xl">Do processo manual ao sistema que sua operação precisava.</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-muted lg:justify-self-end lg:text-lg">
            Eu entro onde a operação começou a crescer além da planilha: mapeio o processo, desenho a solução e desenvolvo a aplicação ou integração necessária para organizar o trabalho.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {solutions.map(({ number, title, description, icon: Icon, items }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="service-card group h-full overflow-hidden p-6 sm:p-8 lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-400/20 bg-blue-400/[0.08] text-blue-300"><Icon size={25} /></span>
                  <span className="font-serif-display text-4xl text-white/[0.12]">{number}</span>
                </div>
                <h3 className="mt-8 font-serif-display text-3xl text-white sm:text-4xl">{title}</h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">{description}</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {items.map((item) => <span key={item} className="flex items-center gap-2 text-sm text-white/70"><Check size={15} className="shrink-0 text-blue-400" />{item}</span>)}
                </div>
                <a href="#contato" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition group-hover:text-white">Explorar uma solução <ArrowUpRight size={16} /></a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4"><GitMerge className="mt-1 shrink-0 text-blue-400" size={22} /><div><h3 className="text-lg font-semibold text-white">Já possui um sistema?</h3><p className="mt-1 text-sm leading-6 text-muted">Também desenvolvo novas funcionalidades, integrações e melhorias em aplicações existentes.</p></div></div>
            <a href="#contato" className="shrink-0 text-sm font-semibold text-blue-300">Conversar sobre evolução →</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
