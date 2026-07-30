import {
  ArrowUpRight,
  Building2,
  Check,
  CircleCheck,
  Clock3,
  MapPin,
  MessageCircleMore,
  Search,
  Send,
  Sparkles,
  UsersRound
} from "lucide-react";
import { Reveal } from "./Reveal";

const stages = [
  ["Novos", "248", "bg-blue-500"],
  ["Contatados", "96", "bg-violet-500"],
  ["Responderam", "41", "bg-cyan-400"],
  ["Propostas", "18", "bg-amber-400"],
  ["Fechados", "12", "bg-emerald-400"]
];

const recentLeads = [
  ["Clínica Nova", "Odontologia · Florianópolis", "Novo", "CN"],
  ["Sorriso Odonto", "Saúde · São José", "Contatado", "SO"],
  ["Instituto Oral", "Odontologia · Palhoça", "Respondeu", "IO"]
];

export function LeadFlowSection() {
  return (
    <section id="leadflow" className="section-border relative overflow-hidden py-14 sm:py-16 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5 text-violet-400">Produto em destaque</p>
          <h2 className="font-serif-display text-4xl leading-[1.04] text-ivory sm:text-5xl xl:text-7xl">
            LeadFlow. Da busca ao fechamento, sem perder o ritmo.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Uma plataforma de prospecção para encontrar empresas, validar contatos,
            organizar oportunidades e manter cada negociação avançando.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://leadflow.etorocha.com.br"
              target="_blank"
              rel="noreferrer"
              className="primary-button inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-semibold"
            >
              Conhecer o LeadFlow <ArrowUpRight size={16} />
            </a>
            <a
              href="#leadflow-demo"
              className="outline-button inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-semibold"
            >
              Explorar demonstração <Sparkles size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 sm:mt-14">
          <div id="leadflow-demo" className="relative rounded-[1.4rem] border border-violet-400/20 bg-[#070b14] p-2 shadow-[0_45px_120px_rgba(24,12,58,0.55)] sm:rounded-[2rem] sm:p-3">
            <div className="absolute -left-5 top-16 z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#111827]/90 px-4 py-3 shadow-2xl backdrop-blur-xl lg:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Search size={17} /></span>
              <span className="grid text-xs"><strong className="text-ivory">30 empresas encontradas</strong><small className="mt-1 text-muted">Captação concluída</small></span>
              <CircleCheck size={17} className="text-emerald-400" />
            </div>
            <div className="absolute -right-5 bottom-14 z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#111827]/90 px-4 py-3 shadow-2xl backdrop-blur-xl lg:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300"><MessageCircleMore size={17} /></span>
              <span className="grid text-xs"><strong className="text-ivory">WhatsApp validado</strong><small className="mt-1 text-muted">Contato pronto para envio</small></span>
            </div>

            <div className="overflow-hidden rounded-[1rem] border border-white/8 bg-[#f7f8fc] sm:rounded-[1.45rem]">
              <div className="grid min-h-[580px] lg:grid-cols-[210px_1fr]">
                <aside className="hidden bg-[#101929] p-5 text-[#8390a3] lg:flex lg:flex-col">
                  <div className="mb-9 flex items-center gap-3 text-lg font-bold text-white">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-sm">L</span>
                    lead<span className="-ml-3 text-violet-400">flow</span>
                  </div>
                  <small className="mb-3 text-[8px] font-bold tracking-[.16em] text-[#536176]">ESPAÇO DE TRABALHO</small>
                  {[
                    ["Visão geral", Building2],
                    ["Todos os leads", UsersRound],
                    ["Follow-ups", Clock3],
                    ["Listas de envio", Send]
                  ].map(([label, Icon], index) => (
                    <div key={label as string} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs ${index === 0 ? "bg-white/8 text-white" : ""}`}>
                      <Icon size={14} /><span>{label as string}</span>
                    </div>
                  ))}
                  <div className="mt-auto rounded-xl border border-white/8 bg-white/[0.03] p-3">
                    <p className="text-[9px] font-semibold text-white">Operação comercial</p>
                    <p className="mt-1 text-[8px]">Todos os dados em um só fluxo.</p>
                  </div>
                </aside>

                <div className="min-w-0 p-4 text-[#172033] sm:p-6 lg:p-8">
                  <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div><small className="text-[9px] font-bold tracking-[.14em] text-[#8a94a4]">VISÃO GERAL</small><h3 className="mt-1 text-xl font-bold sm:text-2xl">Olá, Éto! <span aria-hidden>👋</span></h3></div>
                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-600/20"><Search size={14} /> Captar novos leads</button>
                  </header>

                  <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {[
                      ["Total de leads", "248", UsersRound, "12% este mês"],
                      ["Follow-ups", "12", Clock3, "4 para hoje"],
                      ["WhatsApp válidos", "186", Check, "75% da base"],
                      ["Conversão", "18,4%", Sparkles, "+3,2% no mês"]
                    ].map(([label, value, Icon, detail]) => (
                      <article key={label as string} className="rounded-xl border border-[#e5e8ef] bg-white p-3 shadow-sm sm:p-4">
                        <span className="mb-4 grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-600"><Icon size={15} /></span>
                        <small className="text-[7px] font-bold uppercase tracking-[.12em] text-[#8993a2]">{label as string}</small>
                        <strong className="mt-1 block text-lg sm:text-2xl">{value as string}</strong>
                        <small className="text-[7px] text-emerald-600">{detail as string}</small>
                      </article>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
                    <article className="rounded-xl border border-[#e5e8ef] bg-white p-4 shadow-sm">
                      <div><small className="text-[8px] font-bold tracking-[.12em] text-[#8b95a4]">PIPELINE COMERCIAL</small><strong className="mt-1 block text-sm">Visão do funil</strong></div>
                      <div className="mt-5 flex h-32 items-end justify-around gap-3 border-b border-[#edf0f4] px-2">
                        {stages.map(([label, value, color], index) => (
                          <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                            <span className={`${color} w-full max-w-12 rounded-t-md opacity-85`} style={{ height: `${90 - index * 15}%` }} />
                            <small className="mb-2 hidden text-[6px] text-[#8b95a4] sm:block">{label}</small>
                          </div>
                        ))}
                      </div>
                    </article>
                    <article className="rounded-xl border border-[#e5e8ef] bg-white p-4 shadow-sm">
                      <small className="text-[8px] font-bold tracking-[.12em] text-[#8b95a4]">CAPTAÇÃO RECENTE</small>
                      <div className="mt-4 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 p-4 text-white">
                        <MapPin size={17} />
                        <strong className="mt-3 block text-sm">Clínicas odontológicas</strong>
                        <small className="mt-1 block text-[8px] text-white/70">Florianópolis e região</small>
                        <div className="mt-4 flex items-end justify-between"><b className="text-2xl">30</b><span className="rounded-full bg-white/15 px-2 py-1 text-[7px]">concluída</span></div>
                      </div>
                    </article>
                  </div>

                  <article className="mt-4 overflow-hidden rounded-xl border border-[#e5e8ef] bg-white shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3"><strong className="text-xs">Leads recentes</strong><small className="text-[8px] text-violet-600">Ver todos →</small></div>
                    {recentLeads.map(([name, category, stage, initials]) => (
                      <div key={name} className="grid grid-cols-[30px_1fr_auto] items-center gap-3 border-t border-[#edf0f4] px-4 py-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#f0ecfa] text-[7px] font-bold text-violet-600">{initials}</span>
                        <span className="grid"><strong className="text-[9px]">{name}</strong><small className="text-[7px] text-[#8b95a4]">{category}</small></span>
                        <span className="rounded-full bg-violet-50 px-2 py-1 text-[7px] text-violet-600">{stage}</span>
                      </div>
                    ))}
                  </article>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Encontre", "Busque empresas por segmento e região, sem copiar dados manualmente."],
            ["02", "Organize", "Valide contatos, crie listas e acompanhe tudo em um pipeline claro."],
            ["03", "Converta", "Programe follow-ups e mantenha cada oportunidade em movimento."]
          ].map(([number, title, description], index) => (
            <Reveal key={number} delay={index * 0.05}>
              <article className="card-surface h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
                <span className="text-xs font-bold tracking-[.18em] text-violet-400">{number}</span>
                <h3 className="mt-5 font-serif-display text-3xl text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
