"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  ["Início", "#inicio"],
  ["Portfólio", "#portfolio"],
  ["Serviços", "#servicos"],
  ["Trajetória", "#trajetoria"],
  ["Relatos", "#relatos"],
  ["LeadFlow", "#leadflow"]
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#040812]/82 backdrop-blur-xl">
      <div className="container-page flex h-[76px] items-center justify-between">
        <a href="#inicio" className="flex items-center gap-4" aria-label="ÉTO - Início">
          <img src="/images/eto-logo.svg" alt="ÉTO" className="h-10 w-auto object-contain" />
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex" aria-label="Navegação principal">
          {navItems.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              className={`relative py-2 transition-colors duration-200 hover:text-ivory ${
                index === 0 ? "text-ivory after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-techBlue" : ""
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/5548998328004"
          target="_blank"
          rel="noreferrer"
          className="hidden h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] px-5 text-sm font-medium text-ivory transition hover:border-techBlue/50 hover:text-techBlue md:inline-flex"
        >
          Falar comigo
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-ivory lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-[#040812] px-5 py-4 lg:hidden" aria-label="Navegação mobile">
          <div className="container-page grid gap-2">
            {[...navItems, ["Contato", "#contato"]].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="py-3 text-base text-muted transition-colors hover:text-ivory"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
