"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Compass, Github, Instagram, Mail, MessageCircle, X } from "lucide-react";

const sections = [
  ["01", "Início", "#inicio"], ["02", "Experiência", "#build"],
  ["03", "Lab", "#lab"], ["04", "Cases", "#projetos"],
  ["05", "Processo", "#processo"], ["06", "Sobre", "#sobre"],
  ["07", "Contato", "#contato"],
];
const socialLinks = [
  { label: "GitHub", href: "https://github.com/RonaldoWRocha", icon: Github },
  { label: "Instagram", href: "https://www.instagram.com/etorocha.ti/", icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/5548998328004", icon: MessageCircle },
  { label: "E-mail", href: "mailto:ronaldo@etorocha.com.br", icon: Mail },
];

export function FloatingNavigation() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const update = () => {
      let current = "#inicio";
      for (const [, , href] of sections) {
        const section = document.getElementById(href.slice(1));
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .35) current = href;
      }
      setActiveSection(current);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <div className={`floating-navigation ${open ? "is-open" : ""}`} ref={root}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <button ref={toggle} className="floating-toggle" type="button"
      aria-label={open ? "Fechar navegação e redes" : "Abrir navegação e redes"}
      aria-expanded={open} aria-controls="floating-shortcuts" onClick={() => setOpen(value => !value)}>
      <span className="floating-icon floating-icon-compass" aria-hidden="true"><Compass size={24}/></span>
      <span className="floating-icon floating-icon-close" aria-hidden="true"><X size={23}/></span>
      <span className="floating-toggle-label">Explorar</span>
    </button>
    <div id="floating-shortcuts" inert={!open} aria-hidden={!open}>
      <nav className="floating-panel" aria-label="Atalhos do site">
        <p className="floating-heading">EXPLORE O FLUXO</p>
        <div className="floating-section-links">
          {sections.map(([number, label, href]) => <a key={href} href={href} aria-current={activeSection === href ? "location" : undefined} onClick={() => {
            setOpen(false);
            // Preserve keyboard continuity at the destination after closing the disclosure.
            const destination = document.getElementById(href.slice(1));
            destination?.setAttribute("tabindex", "-1");
            destination?.focus({ preventScroll: true });
          }}><small>{number}</small><span>{label}</span><ArrowUpRight size={13}/></a>)}
        </div>
        <p className="floating-caption">Ou conecte-se comigo ↓</p>
      </nav>
      <nav className="floating-socials" aria-label="Redes sociais e contato">
        {socialLinks.map(({ label, href, icon: Icon }, i) => <a className="floating-social" key={label}
          style={{
            "--social-x": `${Math.cos(i * Math.PI / (2 * (socialLinks.length - 1))) * 148}px`,
            "--social-y": `${Math.sin(i * Math.PI / (2 * (socialLinks.length - 1))) * 148}px`,
            "--open-delay": `${i * 55}ms`,
            "--close-delay": `${(socialLinks.length - 1 - i) * 45}ms`,
          } as CSSProperties}
          href={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noreferrer"
          aria-label={label} onClick={() => { setOpen(false); toggle.current?.focus(); }}>
          <Icon size={20}/><span>{label}</span>
        </a>)}
      </nav>
    </div>
  </div>;
}
