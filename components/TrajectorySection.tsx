import { ArrowRight, BookOpen, BriefcaseBusiness, Code2, GraduationCap, Layers3, Route } from "lucide-react";
import { Reveal } from "./Reveal";

const timeline = [
  {
    period: "2014 — 2017",
    company: "Cristal Embalagens",
    role: "Aprendiz TI / Estagiário",
    description:
      "Apoio ao desenvolvimento de novas rotinas utilizando o ERP Protheus, atendimento de chamados e suporte aos problemas mais simples do setor."
  },
  {
    period: "2017 — 2018",
    company: "SEO Sistemas",
    role: "Desenvolvedor Delphi 7",
    description:
      "Desenvolvimento de projetos em Delphi 7, manutenção e evolução de códigos legados."
  },
  {
    period: "2018 — 2022",
    company: "Matiola Alimentos",
    role: "Desenvolvedor Sênior",
    description:
      "Coordenação de projetos de TI, planejamento e implementação no TOTVS Protheus, documentação funcional e técnica e portais em PHP."
  },
  {
    period: "2022 — fev. 2024",
    company: "Freelancer / Produtos digitais",
    role: "Desenvolvedor Full Stack",
    description:
      "Desenvolvimento de sites, sistemas web, automações, integrações com APIs e fluxos com n8n para diferentes clientes."
  },
  {
    period: "fev. 2024 — ago. 2024",
    company: "Cristal Embalagens",
    role: "Analista de Sistemas",
    description:
      "Suporte e evolução de processos internos e sistemas da empresa, com apoio técnico e melhorias voltadas à operação."
  },
  {
    period: "ago. 2024 — fev. 2026",
    company: "Transportadora Peregrina",
    role: "Desenvolvedor Sênior Python e n8n",
    description:
      "Desenvolvimento de soluções internas com Python e automações com n8n, integrando processos e melhorando fluxos operacionais."
  },
  {
    period: "fev. 2026 — hoje",
    company: "Freelancer / Produtos digitais",
    role: "Desenvolvedor Full Stack",
    description:
      "Criação de sistemas web, sites, dashboards, automações, integrações, produtos próprios e soluções sob medida."
  }
];

const educationCards = [
  {
    title: "Autodidata",
    description:
      "Formação construída com estudo constante, prática diária e evolução através de problemas reais.",
    icon: GraduationCap
  },
  {
    title: "295h+ de cursos",
    description:
      "Estudos em plataformas como Alura, Udemy e RocketSeat, com foco em desenvolvimento e produto.",
    icon: BookOpen
  },
  {
    title: "Base técnica ampla",
    description:
      "Python, JavaScript, PHP, Next.js/React, n8n, APIs, WordPress, Supabase/PostgreSQL, MySQL, Docker e automação.",
    icon: Code2
  }
];

const stack = [
  "PHP",
  "JavaScript",
  "Python",
  "MySQL",
  "Node.js",
  "n8n",
  "WordPress",
  "Laravel",
  "Delphi",
  "AdvPL",
  "TOTVS Protheus",
  "Next.js / React",
  "Supabase / PostgreSQL",
  "Docker",
  "APIs",
  "Banco de dados",
  "Automação",
  "SEO",
  "Web responsivo"
];

export function TrajectorySection() {
  return (
    <section id="trajetoria" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5 text-techBlue">Trajetória</p>
            <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl xl:text-6xl">
              Experiência construída na prática.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-muted lg:justify-self-end">
            Minha formação veio da combinação entre estudo constante, execução real e contato direto
            com problemas de negócio. Aprendi tecnologia criando, corrigindo, implantando e melhorando
            sistemas que precisavam funcionar no dia a dia.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {timeline.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.05}>
              <article className="card-surface relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-techBlue/35">
                <div className="absolute right-5 top-5 h-16 w-16 rounded-full bg-techBlue/10 blur-2xl" />
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-techBlue/25 bg-techBlue/8 text-techBlue">
                  {index === 3 ? <BriefcaseBusiness size={20} /> : <Route size={20} />}
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-techBlue">
                  {item.period}
                </p>
                <h3 className="mt-3 font-serif-display text-2xl text-ivory">{item.company}</h3>
                <p className="mt-1 text-sm font-medium text-ivory/80">{item.role}</p>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="card-surface h-full p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-techBlue/25 bg-techBlue/8 text-techBlue">
                  <Layers3 size={22} />
                </span>
                <div>
                  <p className="eyebrow text-techBlue">Formação autodidata</p>
                  <h3 className="mt-3 font-serif-display text-3xl text-ivory">
                    Aprender, aplicar, melhorar.
                  </h3>
                </div>
              </div>
              <p className="mt-6 text-base leading-8 text-muted">
                Mais do que acumular certificados, meu foco sempre foi transformar conhecimento em
                solução. Cursos, documentação, prática e projetos reais fizeram parte da minha evolução.
              </p>

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {educationCards.map(({ title, description, icon: Icon }, index) => (
                  <div
                    key={title}
                    className={`rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/30 ${
                      index === 1 ? "sm:-translate-y-2" : ""
                    }`}
                  >
                    <Icon className="text-techBlue" size={22} />
                    <h4 className="mt-4 font-serif-display text-xl text-ivory">{title}</h4>
                    <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card-surface h-full p-7 sm:p-8">
              <p className="eyebrow mb-5 text-techBlue">Stack</p>
              <h3 className="font-serif-display text-3xl text-ivory">
                Tecnologias que já fizeram parte da jornada.
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                Uma base ampla, formada por sistemas corporativos, web, banco de dados, automações,
                integrações e produtos digitais.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-xs text-ivory/82 transition hover:border-techBlue/35 hover:text-techBlue"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="/docs/curriculo-ronaldo-da-rocha.pdf"
                target="_blank"
                className="primary-button mt-8 inline-flex h-12 items-center justify-center gap-3 px-6 text-sm font-semibold"
              >
                Baixar currículo completo <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
