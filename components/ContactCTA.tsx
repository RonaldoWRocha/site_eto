import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactCTA() {
  return (
    <section id="contato" className="py-8 sm:py-10">
      <Reveal className="container-page">
        <div className="card-surface flex flex-col gap-6 rounded-[1.25rem] p-5 sm:rounded-[2rem] sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl">
              Vamos tirar sua ideia do papel.
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Se você precisa de um sistema, dashboard, automação ou um produto digital bem executado,
              podemos conversar sobre o melhor caminho.
            </p>
            <p className="mt-3 text-sm text-techBlue">WhatsApp: (48) 99832-8004</p>
          </div>
          <a
            href="https://wa.me/5548998328004"
            target="_blank"
            rel="noreferrer"
            className="primary-button inline-flex h-13 shrink-0 items-center justify-center gap-3 px-6 text-sm font-semibold sm:h-14 sm:px-8"
          >
            Falar no WhatsApp <ArrowRight size={17} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
