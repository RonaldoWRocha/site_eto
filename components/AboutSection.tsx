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
    <section id="sobre" className="section-border py-16 lg:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[0.44fr_1.06fr]">
        <Reveal>
          <div className="card-surface group relative h-full overflow-hidden p-4 sm:p-5">
            <div className="absolute left-8 top-8 h-28 w-28 rounded-full bg-techBlue/18 blur-3xl" />
            <div className="absolute right-10 top-16 h-20 w-20 rounded-full bg-white/6 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[radial-gradient(circle_at_38%_16%,rgba(37,99,235,0.28),transparent_34%),linear-gradient(180deg,#081120,#05070d)] aspect-[4/5]">
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04070d] to-transparent" />
              <Image
                src="/images/eto-rocha-cutout.png"
                alt="Éto Rocha"
                fill
                sizes="(max-width: 1024px) 90vw, 30vw"
                className="object-contain object-top scale-[1.08] translate-y-2 transition duration-500 group-hover:scale-[1.12]"
              />
              <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/90 backdrop-blur-md">
                Éto Rocha
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.22em] text-techBlue">Desenvolvedor & criador digital</p>
                <p className="mt-2 text-sm leading-6 text-ivory/88">
                  Do conceito ao produto, com estratégia, clareza e foco em resultado.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card-surface relative h-full overflow-hidden p-7 sm:p-9">
            <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.10),transparent_60%)]" />
            <p className="eyebrow mb-5 text-techBlue">Sobre</p>
            <h2 className="max-w-4xl font-serif-display text-4xl leading-[1.02] text-ivory sm:text-5xl xl:text-6xl">
              Tecnologia é meio. O impacto é o que fica.
            </h2>
            <p className="mt-6 max-w-4xl text-base leading-8 text-muted">
              Sou desenvolvedor e criador de produtos digitais. Gosto de transformar complexidade em
              soluções claras, eficientes e bonitas de usar. Meu trabalho combina visão de produto,
              execução técnica e cuidado visual.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {metrics.map(([value, label], index) => (
                <div
                  key={value}
                  className={`rounded-[1.35rem] border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/30 hover:bg-white/[0.035] ${
                    index === 2 ? "sm:-translate-y-2" : ""
                  }`}
                >
                  <strong className="font-serif-display text-3xl text-ivory">{value}</strong>
                  <p className="mt-2 text-sm text-muted">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 xl:grid-cols-[1fr_auto] xl:items-end">
              <div className="grid gap-3">
                {bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3 text-sm leading-7 text-muted">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-techBlue" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/30 xl:max-w-[260px]">
                <p className="text-xs uppercase tracking-[0.18em] text-techBlue">Presença digital</p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Este site é o meu portfólio em <span className="text-ivory">etorocha.com.br</span>: um espaço para apresentar sistemas,
                  serviços, trajetória e integração com os vídeos do canal.
                </p>
                <a href="#youtube" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-techBlue transition hover:text-ivory">
                  Ver YouTube <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
