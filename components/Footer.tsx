import { Github, Globe, Mail, MessageCircle, Youtube } from "lucide-react";

const navigation = [
  ["Início", "#inicio"],
  ["Portfólio", "#portfolio"],
  ["Serviços", "#servicos"],
  ["Sobre", "#sobre"],
  ["Trajetória", "#trajetoria"],
  ["Relatos", "#relatos"],
  ["YouTube", "#youtube"]
];

export function Footer() {
  return (
    <footer className="section-border pt-12">
      <div className="container-page grid gap-8 pb-10 sm:gap-10 md:grid-cols-[0.95fr_1fr_1fr] md:items-end">
        <div>
          <img src="/images/eto-logo.svg" alt="ÉTO" className="h-12 w-auto object-contain" />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
            Portfólio de Éto Rocha. Sistemas, produtos digitais, automações e conteúdo apresentados com clareza e direção.
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-2 text-sm text-muted sm:grid-cols-3 md:grid-cols-1 md:justify-self-center">
          {navigation.map(([item, href]) => (
            <a key={item} href={href} className="transition hover:text-ivory">
              {item}
            </a>
          ))}
        </nav>

        <div className="md:justify-self-end">
          <div className="grid gap-3 text-sm text-muted">
            <a className="transition hover:text-ivory" href="https://etorocha.com.br" target="_blank" rel="noreferrer">
              <span className="inline-flex items-center gap-2"><Globe size={16} /> etorocha.com.br</span>
            </a>
            <a className="transition hover:text-ivory" href="mailto:contato@etorocha.com.br">
              <span className="inline-flex items-center gap-2"><Mail size={16} /> contato@etorocha.com.br</span>
            </a>
            <a className="transition hover:text-ivory" href="https://wa.me/5548998328004" target="_blank" rel="noreferrer">
              <span className="inline-flex items-center gap-2"><MessageCircle size={16} /> (48) 99832-8004</span>
            </a>
          </div>
          <div className="mt-5 flex gap-3">
            {[
              [Youtube, "YouTube", "https://www.youtube.com/channel/UCtGm1YeKDFpiu2e_XYy1ldw"],
              [Github, "GitHub", "https://github.com/RonaldoWRocha"]
            ].map(([Icon, label, href]) => (
              <a
                key={label as string}
                href={href as string}
                target="_blank"
                rel="noreferrer"
                aria-label={label as string}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-techBlue/40 hover:text-techBlue"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/8 py-5">
        <div className="container-page flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Éto Rocha. Todos os direitos reservados.</p>
          <p>Do conceito ao produto.</p>
        </div>
      </div>
    </footer>
  );
}
