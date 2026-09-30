import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section id="sobre" className="section-border py-16 sm:py-20 lg:py-28">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-[460px]">
            <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-[90px]" />
            <div className="relative aspect-[4/4.7] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#0d1a31] to-[#050810]">
              <Image src="/images/eto-rocha-cutout.png" alt="Éto Rocha, desenvolvedor de aplicações e automações" fill sizes="(max-width: 1024px) 90vw, 35vw" className="object-contain object-bottom px-3 pt-5" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-300">Éto Rocha</p>
                <p className="mt-2 text-sm text-white/70">Desenvolvedor full stack e especialista em automações</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="eyebrow text-techBlue">Quem estará no seu projeto</p>
          <h2 className="mt-5 max-w-3xl font-serif-display text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">Eu não começo pelo código. Começo entendendo como a operação funciona.</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Há mais de 10 anos transformo problemas de negócio em sistemas que funcionam no dia a dia. Uno visão de produto, desenvolvimento e automação para entregar soluções claras, confiáveis e agradáveis de usar.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Contato direto com quem desenvolve", "Decisões técnicas explicadas com clareza", "Experiência com operações reais", "Cuidado com experiência e acabamento"].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm leading-6 text-white/70"><CheckCircle2 className="mt-0.5 shrink-0 text-blue-400" size={17} />{item}</div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
