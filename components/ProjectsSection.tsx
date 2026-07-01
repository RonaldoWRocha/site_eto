import { Bot, CarFront, ChartNoAxesCombined, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    title: "SecretarIA",
    text: "Assistente inteligente para atendimento e agendamento via WhatsApp.",
    icon: Bot
  },
  {
    title: "Sistema de Telemetria",
    text: "Painel para acompanhamento de veículos, dados e relatórios operacionais.",
    icon: CarFront
  },
  {
    title: "Jogo de Investigação",
    text: "Experiência interativa para grupos com casos, pistas e narrativa investigativa.",
    icon: Sparkles
  },
  {
    title: "Automações com IA",
    text: "Fluxos inteligentes para atendimento, vendas, suporte e processos internos.",
    icon: ChartNoAxesCombined
  }
];

export function ProjectsSection() {
  return (
    <section id="projetos" className="section-border py-16 lg:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
        <Reveal>
          <p className="eyebrow mb-5">Projetos</p>
          <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl">
            Projetos em andamento.
          </h2>
          <p className="mt-5 max-w-md text-base leading-8 text-muted">
            Ideias virando produtos. Experimentação, código e foco em resolver problemas reais.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.title} delay={index * 0.05}>
                <article className="card-surface h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/35">
                  <Icon className="mb-7 text-gold" size={34} strokeWidth={1.35} />
                  <h3 className="font-serif-display text-xl text-ivory">{project.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-muted">{project.text}</p>
                  <p className="mt-5 text-xs text-gold">Em desenvolvimento</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
