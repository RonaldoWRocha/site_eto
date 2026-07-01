import type { LucideIcon } from "lucide-react";
import { ArrowRight, BriefcaseBusiness, Boxes, PlayCircle, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";

type Pillar = {
  title: string;
  text: string;
  icon: LucideIcon;
  href: string;
};

const pillars: Pillar[] = [
  {
    title: "Sistemas",
    text: "Sistemas web, automações, integrações e produtos digitais personalizados.",
    icon: Boxes,
    href: "#sistemas"
  },
  {
    title: "Freelas",
    text: "Sites, landing pages, APIs, melhorias e soluções digitais sob medida.",
    icon: BriefcaseBusiness,
    href: "#freelas"
  },
  {
    title: "Vídeos",
    text: "Conteúdo sobre tecnologia, produtividade, reflexões e construção de projetos.",
    icon: PlayCircle,
    href: "#videos"
  },
  {
    title: "Projetos",
    text: "Produtos próprios, experimentos e ideias que viram soluções reais.",
    icon: Rocket,
    href: "#projetos"
  }
];

export function PillarCards() {
  return (
    <section className="container-page relative pb-16">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title} delay={index * 0.05}>
              <article className="card-surface group h-full p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/45">
                <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-ivory transition group-hover:border-gold/50 group-hover:text-gold">
                  <Icon size={29} strokeWidth={1.45} />
                </span>
                <h2 className="font-serif-display text-2xl text-ivory">{pillar.title}</h2>
                <p className="mt-3 min-h-20 text-sm leading-6 text-muted">{pillar.text}</p>
                <a href={pillar.href} className="gold-link mt-5">
                  Saiba mais <ArrowRight size={15} />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
