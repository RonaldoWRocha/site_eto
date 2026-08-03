import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    project: "Configurar sistema de pagamento para SaaS",
    quote:
      "Me pediu 3 dias, finalizou em menos de 1! O rapaz é rápido, eficiente e dá o feedback padrão. Contratarei mais vezes, certeza!",
    rating: "5.0",
    period: "jun. 2026"
  },
  {
    project: "Site institucional moderno",
    quote:
      "Com a entrega adiantada, a empresa pôde iniciar campanhas de marketing mais cedo, economizando e otimizando o ROI.",
    rating: "5.0",
    period: "set. 2025"
  },
  {
    project: "Landing page comercial minimalista",
    quote:
      "Entrega rápida e precisa. O projeto foi lançado dias antes do previsto, economizando custos de mídia paga e gerando leads imediatamente.",
    rating: "5.0",
    period: "set. 2025"
  },
  {
    project: "Edição de tema Shopify",
    quote:
      "Um ótimo freela, comunicativo e prestativo!",
    rating: "5.0",
    period: "cancelado"
  },
  {
    project: "Integração Gerencianet e CRM Perfex",
    quote:
      "Excelente atendimento. Super dedicado. Entrega o prometido.",
    rating: "5.0",
    period: "abr. 2022"
  },
  {
    project: "Plugin WordPress + ViaCep",
    quote:
      "Recomendo o trabalho do Ronaldo. Foi educado, atencioso e preciso. Resolveu rapidamente uma funcionalidade que eu precisava.",
    rating: "5.0",
    period: "abr. 2022"
  }
];

export function TestimonialsSection() {
  return (
    <section id="relatos" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 text-techBlue">Relatos</p>
            <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl xl:text-6xl">
              Clientes que confiaram na entrega.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted">
            Projetos diferentes, com o mesmo foco: resolver o problema com clareza, velocidade e responsabilidade.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.filter((item) => item.period !== "cancelado").map((item, index) => (
            <Reveal key={item.project} delay={index * 0.04}>
              <article className="card-surface group flex h-full min-w-0 flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-techBlue/35 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex gap-1 text-[#F6B83B]" aria-label={`Avaliação ${item.rating}`}>
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} size={16} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-xs text-ivory/80">
                    {item.rating}
                  </span>
                </div>

                <blockquote className="mt-5 flex-1 text-sm leading-7 text-ivory/90 sm:mt-6 sm:text-base sm:leading-8">
                  “{item.quote}”
                </blockquote>

                <div className="mt-7 border-t border-white/8 pt-5">
                  <h3 className="font-serif-display text-2xl leading-tight text-ivory">{item.project}</h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-techBlue">{item.period}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
