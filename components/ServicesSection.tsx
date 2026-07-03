import { Braces, LayoutDashboard, PenTool, Settings2 } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    title: "Desenvolvimento web",
    description:
      "Sites, landing pages, aplicações e interfaces com performance, consistência visual e foco em conversão.",
    icon: Braces
  },
  {
    title: "Sistemas sob medida",
    description:
      "Plataformas personalizadas para centralizar operações, automatizar processos e escalar a rotina do negócio.",
    icon: Settings2
  },
  {
    title: "Dashboards & automações",
    description:
      "Integrações, fluxos operacionais e painéis que transformam dados em visibilidade e decisão.",
    icon: LayoutDashboard
  },
  {
    title: "Consultoria técnica",
    description:
      "Apoio estratégico para estruturar produto, refinar experiência, validar escopo e acelerar entregas.",
    icon: PenTool
  }
];

export function ServicesSection() {
  return (
    <section id="servicos" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5 text-techBlue">Serviços</p>
          <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl">
            Serviços & expertise
          </h2>
          <p className="mt-5 text-base leading-8 text-muted">
            Trabalho com tecnologia de ponta a ponta: do conceito ao produto funcionando, sempre com
            atenção à clareza, performance e valor de negócio.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div className="card-surface h-full p-5 sm:p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-techBlue/25 bg-techBlue/8 text-techBlue">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-serif-display text-2xl text-ivory">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
