import { FileSearch, Lightbulb, Rocket, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  ["01", "Entendimento", "Conheço seu processo, os gargalos e o resultado que a solução precisa gerar.", FileSearch],
  ["02", "Plano claro", "Definimos escopo, prioridades, prazo e investimento antes de iniciar.", Lightbulb],
  ["03", "Construção", "Você acompanha a evolução com entregas e validações durante o projeto.", Wrench],
  ["04", "Implantação", "Coloco a solução em uso e acompanho os ajustes para ela funcionar na rotina.", Rocket]
];

export function ProcessSection() {
  return (
    <section id="processo" className="section-border py-16 sm:py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-techBlue">Do problema à solução</p>
          <h2 className="mt-5 font-serif-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">Um processo claro, sem caixa-preta.</h2>
          <p className="mt-5 text-base leading-8 text-muted">Você sabe o que está sendo construído, por quê e qual é o próximo passo.</p>
        </Reveal>
        <div className="relative mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([number, title, description, Icon], index) => {
            const CurrentIcon = Icon as typeof FileSearch;
            return <Reveal key={number as string} delay={index * .05}><article className="card-surface h-full p-6"><div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.2em] text-blue-400">{number as string}</span><CurrentIcon size={20} className="text-white/35" /></div><h3 className="mt-8 font-serif-display text-2xl text-white">{title as string}</h3><p className="mt-4 text-sm leading-7 text-muted">{description as string}</p></article></Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}
