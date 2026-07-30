import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

const metrics = [
  ["+10", "anos de experiência"],
  ["+50", "projetos entregues"],
  ["Foco", "resultado real"]
];

const bullets = [
  "Tecnologia aplicada com propósito.",
  "Comunicação clara e execução consistente.",
  "Produtos pensados para uso real, não só para apresentação."
];

export function AboutSection() {
  return (
    <section id="sobre" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page grid gap-6 lg:grid-cols-[0.44fr_1.06fr] lg:gap-8">
        <Reveal>
          <div className="card-surface group relative overflow-hidden p-4 sm:p-5">
            <div className="absolute left-8 top-8 h-28 w-28 rounded-full bg-techBlue/18 blur-3xl" />
            <div className="relative mx-auto aspect-[4/4.6] max-h-[520px] max-w-[420px] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[radial-gradient(circle_at_38%_16%,rgba(37,99,235,0.28),transparent_34%),linear-gradient(180deg,#081120,#05070d)] sm:rounded-[1.8rem]">
              <Image
                src="/images/eto-rocha-cutout.png"
                alt="Éto Rocha"
                fill
                sizes="(max-width: 1024px) 90vw, 30vw"
                className="object-contain object-top px-3 pt-3 transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute left-3 top-3 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/90 backdrop-blur-md sm:left-4 sm:top-4 sm:text-[11px]">
                Éto Rocha
              </div>
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/10 bg-black/45 p-3 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:p-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-techBlue sm:text-xs">Desenvolvedor & criador digital</p>
                <p className="mt-2 text-xs leading-5 text-ivory/88 sm:text-sm sm:leading-6">
                  Do conceito ao produto, com estratégia, clareza e foco em resultado.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card-surface relative h-full overflow-hidden p-5 sm:p-7 lg:p-9">
            <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.10),transparent_60%)] sm:block" />
            <p className="eyebrow mb-4 text-techBlue sm:mb-5">Sobre</p>
            <h2 className="max-w-4xl font-serif-display text-4xl leading-[1.02] text-ivory sm:text-5xl xl:text-6xl">
              Tecnologia é meio. O impacto é o que fica.
            </h2>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
              Sou desenvolvedor e criador de produtos digitais. Gosto de transformar complexidade em
              soluções claras, eficientes e bonitas de usar. Meu trabalho combina visão de produto,
              execução técnica e cuidado visual.
            </p>

            <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              {metrics.map(([value, label]) => (
                <div key={value} className="rounded-[1.2rem] border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/30 hover:bg-white/[0.035]">
                  <strong className="font-serif-display text-3xl text-ivory">{value}</strong>
                  <p className="mt-2 text-sm text-muted">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 grid gap-5 xl:grid-cols-[1fr_auto] xl:items-end">
              <div className="grid gap-3">
                {bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3 text-sm leading-7 text-muted">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-techBlue" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/30 xl:max-w-[300px]">
                <p className="text-xs uppercase tracking-[0.18em] text-techBlue">Presença digital</p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Este site é o meu portfólio em <span className="text-ivory">etorocha.com.br</span>: um espaço para apresentar sistemas,
                  serviços, trajetória e produtos digitais construídos para uso real.
                </p>
                <a href="#leadflow" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-techBlue transition hover:text-ivory">
                  Conhecer o LeadFlow <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
