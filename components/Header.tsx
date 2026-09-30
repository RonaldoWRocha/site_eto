"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const navItems = [
  ["Experiência", "#build"],
  ["Lab", "#lab"],
  ["Cases", "#projetos"],
  ["Processo", "#processo"],
  ["Sobre", "#sobre"]
];

const whatsapp =
  "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Vi%20seu%20site%20e%20quero%20conversar%20sobre%20uma%20aplica%C3%A7%C3%A3o%20ou%20automa%C3%A7%C3%A3o.";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#030711]/75 backdrop-blur-2xl">
      <div className="container-page flex h-[76px] items-center justify-between">
        <a href="#inicio" aria-label="ÉTO - Início">
          <Image src="/images/eto-logo.png" alt="Éto Rocha — Consultoria & Tecnologia" width={2172} height={724} sizes="(min-width: 1024px) 270px, 216px" priority className="h-auto w-[216px] lg:w-[270px]" />
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex" aria-label="Navegação principal">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="header-nav-link">
              {label}
            </a>
          ))}
        </nav>

        <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button hidden h-11 items-center gap-2 px-5 text-sm font-semibold md:inline-flex">
          Conversar sobre um projeto <ArrowUpRight size={16} />
        </a>

        <button type="button" className="menu-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#030711] px-5 py-4 lg:hidden" aria-label="Navegação mobile">
          <div className="container-page grid gap-1">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="header-nav-link py-3 text-muted" onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button mt-2 rounded-xl px-4 py-3 text-center text-sm font-semibold">Conversar sobre um projeto</a>
          </div>
        </nav>
      )}
    </header>
  );
}
