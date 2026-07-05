import Image from "next/image";
import { ArrowRight, ExternalLink, LockKeyhole } from "lucide-react";
import { Reveal } from "./Reveal";
import { SecretariaMockup, TelemetryMockup } from "./Mockups";

const projects = [
  {
    title: "CV Premium",
    label: "SaaS • Currículos",
    description:
      "Plataforma para criar currículos premium, salvar rascunhos, pagar somente na liberação do PDF e manter versões pagas protegidas.",
    stack: "React • Node.js • Supabase • Stripe",
    privateCase: false,
    visual: "curriculo",
    href: "https://curriculo.etorocha.com.br"
  },
  {
    title: "SecretarIA",
    label: "Projeto pessoal • SaaS",
    description:
      "Solução para negócios com alto volume de agendamentos via WhatsApp, usando IA, n8n e Evolution API para dar mais tempo ao dono do negócio.",
    stack: "n8n • Agentes de IA • Evolution API",
    privateCase: false,
    visual: "secretaria",
    href: "https://secretaria.etorocha.com.br"
  },
  {
    title: "Norte",
    label: "Case privado • Telemetria",
    description:
      "Sistema de telemetria criado sobre a base da Trucks para centralizar frota, mapa, veículos, motoristas, alertas, relatórios e integrações operacionais.",
    stack: "Next.js • Node.js",
    privateCase: true,
    visual: "telemetry",
    href: "#contato"
  },
  {
    title: "Canal ÉTO",
    label: "Conteúdo • YouTube",
    description:
      "Canal de vídeos sobre reflexões, tecnologia e desenvolvimento pessoal, conectado à presença digital do portfólio.",
    stack: "YouTube • Conteúdo • Estratégia",
    privateCase: false,
    visual: "youtube",
    href: "#youtube"
  }
];

export function SystemsShowcase() {
  return (
    <section id="portfolio" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-techBlue sm:mb-5">Portfólio</p>
            <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl xl:text-6xl">
              Projetos que mostram execução real.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8">
              Uma seleção enxuta do que faço: sistemas operacionais, produtos digitais, automações e conteúdo.
            </p>
          </div>
          <a href="#contato" className="inline-flex items-center gap-2 text-sm font-medium text-techBlue transition hover:text-ivory">
            Conversar sobre um projeto <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:mt-10 lg:grid-cols-2 xl:grid-cols-4">
          {projects.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="card-surface group flex h-full min-w-0 flex-col overflow-hidden p-4 sm:p-5">
                <div className="overflow-hidden rounded-2xl border border-white/8 bg-black/60">
                  {item.visual === "telemetry" ? (
                    <TelemetryMockup compact />
                  ) : item.visual === "secretaria" ? (
                    <SecretariaMockup compact />
                  ) : item.visual === "curriculo" ? (
                    <Image
                      src="/images/reference-layout.png"
                      alt="CV Premium - criador de currículos"
                      width={1400}
                      height={788}
                      className="h-[180px] w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] sm:h-[240px]"
                    />
                  ) : (
                    <Image
                      src="/images/youtube-studio.png"
                      alt="Canal ÉTO no YouTube"
                      width={1400}
                      height={788}
                      className="h-[180px] w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] sm:h-[240px]"
                    />
                  )}
                </div>

                <div className="mt-5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-techBlue">{item.label}</p>
                    {item.privateCase ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.025] px-2 py-1 text-[10px] text-muted">
                        <LockKeyhole size={11} /> mockup ilustrativo
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-serif-display text-3xl text-ivory">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-ivory/55">{item.stack}</p>
                </div>

                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-techBlue transition hover:text-ivory"
                >
                  {item.href.startsWith("http") ? "Acessar projeto" : "Ver projeto"}
                  {item.href.startsWith("http") ? <ExternalLink size={15} /> : <ArrowRight size={15} />}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
