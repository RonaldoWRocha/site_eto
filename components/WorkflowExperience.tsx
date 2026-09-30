"use client";
import { useId, useRef } from "react";
import { ArrowDown, ArrowUpRight, Bot, Check, Code2, Database, GitBranch, Layers, Play, Search, Send, Webhook, Zap } from "lucide-react";
import { AboutSection } from "./AboutSection";
import { ScrollCircuit } from "./ScrollCircuit";
import { AutomationLab } from "./AutomationLab";
const contact = "https://wa.me/5548998328004?text=Ol%C3%A1%2C%20%C3%89to.%20Quero%20conversar%20sobre%20um%20projeto.";
const steps = [["Diagnóstico", "Entender o contexto e os objetivos."], ["Planejamento", "Arquitetura e estratégia técnica."], ["Desenvolvimento", "Construção, testes e iterações."], ["Entrega", "Implementação e suporte."]];
function Label({ n, children }: { n: string; children: React.ReactNode }) { return <div className="flow-label"><span className="flow-marker" data-flow-anchor>{n}</span><span>{children}</span></div>; }
function Workflow({ compact = false, stage = -1 }: { compact?: boolean; stage?: number }) {
 const wireGradient = useId();
 const nodes = compact ? [["Entrada", "dados, eventos, APIs", Webhook], ["Processamento", "lógica, IA, regras", Bot], ["Resultado", "ações, insights, sistemas", Layers]] as const : [["Trigger", "Nova mensagem", Zap], ["AI Agent", "Analisar e processar", Bot], ["Integração", "Enviar dados", Webhook], ["Base de dados", "Salvar registro", Database], ["Notificação", "Equipe / Slack", Send]] as const;
 return <div className={`workflow-canvas ${compact ? "compact" : ""}`}>
 {!compact && <div className="canvas-toolbar"><span><GitBranch size={13} /> meu-primeiro-fluxo</span><span className="running-dot">Fluxo conectado</span></div>}
 <svg className="node-wires" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
   <defs>{(compact ? [[110,150,510,150]] : [[0,80,0,105],[0,105,0,225],[0,130,0,225]]).map(([x1,y1,x2,y2], i) => <linearGradient key={i} id={`${wireGradient}-${i}`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}><stop stopColor="var(--brand-purple)"/><stop offset=".5" stopColor="var(--brand-blue)"/><stop offset="1" stopColor="var(--brand-cyan)"/></linearGradient>)}</defs>
   {(compact ? ["M110 150 C180 150 190 150 300 150 S430 150 510 150"] : ["M110 105 C190 105 185 80 295 80 S420 105 510 105", "M295 105 C295 205 235 155 235 225", "M510 130 C510 190 430 150 430 225"]).map((d, i) => <path key={i} style={{ stroke: `url(#${wireGradient}-${i})` }} d={d}/>)}
 </svg>
 {nodes.map(([title, subtitle, Icon], i) => <div key={title} className={`workflow-node node-${i} ${stage >= i ? "node-done" : ""}`}><span className={`node-icon color-${i}`}><Icon size={19} /></span><div><strong>{title}</strong><small>{subtitle}</small></div><i className="port port-in" /><i className="port port-out" />{stage >= i && <Check className="node-check" size={12} />}</div>)}
 {!compact && <span className="canvas-caption">AUTOMAÇÃO<br />INTEGRAÇÃO<br />INTELIGÊNCIA REAL</span>}</div>;
}
export function WorkflowExperience({ cases }: { cases: React.ReactNode }) {
 const root = useRef<HTMLElement>(null);
 return <main ref={root} className="flow-page">
 <ScrollCircuit container={root}/>
 <section id="inicio" className="flow-hero flow-section"><Label n="01">INTRODUÇÃO</Label><div className="hero-copy"><h1>Ideias que<br/>viram <em>sistemas</em><br/>reais.</h1><p>Desenvolvo automações, integrações e produtos de software que conectam tecnologia, dados e pessoas — do conceito ao resultado.</p><div className="flow-actions"><a className="primary-button" href={contact} target="_blank" rel="noreferrer">Conversar sobre um projeto <ArrowUpRight size={15}/></a><a className="outline-button" href="#projetos">Ver projetos</a></div><a href="#build" className="scroll-hint"><span><ArrowDown size={15}/></span>Role para explorar<br/>o meu processo</a></div><div className="hero-workflow"><Workflow/></div></section>
 <section id="build" className="flow-section flow-panel architecture"><Label n="02">ARQUITETURA</Label><div><h2>Da ideia à execução<br/>em um fluxo conectado.</h2><p>Transformo problemas complexos em arquiteturas claras, escaláveis e orientadas a resultado.</p><div className="tech-tags"><span><Search/>Mapeamento</span><span><Database/>Arquitetura</span><span><GitBranch/>Integrações</span><span><Play/>Execução</span></div></div><Workflow compact/></section>
 <section id="lab" className="flow-section flow-panel interactive-lab"><Label n="03">LAB / TECNOLOGIA</Label><AutomationLab/></section>
 <div className="flow-section flow-panel cases-wrapper"><Label n="04">CASES</Label>{cases}</div>
 <section id="processo" className="flow-section flow-panel process-section"><Label n="05">PROCESSO</Label><div><h2>Um processo claro,<br/>do início ao fim.</h2><p>Metodologia prática e colaborativa para transformar ideias em soluções que funcionam de verdade.</p><a className="text-link" href={contact} target="_blank" rel="noreferrer">Vamos construir juntos <ArrowUpRight size={15}/></a></div><div className="process-nodes">{steps.map(([title, description], i) => <article key={title}><span className="process-icon">{i === 0 ? <Search size={17}/> : i === 1 ? <Layers size={17}/> : i === 2 ? <Code2 size={17}/> : <Send size={17}/>}</span><small>0{i + 1}</small><h3>{title}</h3><p>{description}</p><i className="port port-out"/></article>)}</div></section>
 <div className="flow-section flow-panel about-wrapper"><Label n="06">SOBRE</Label><AboutSection/></div>
 <section id="contato" className="flow-section flow-panel contact-section"><Label n="07">CONTATO</Label><div><h2>Vamos construir<br/>algo incrível juntos?</h2><p>Se você tem um projeto, uma ideia ou um desafio, vamos conversar e encontrar o melhor caminho.</p><div className="flow-actions"><a className="primary-button" href={contact} target="_blank" rel="noreferrer">Conversar sobre um projeto <ArrowUpRight size={15}/></a><a className="outline-button" href="mailto:ronaldo@etorocha.com.br">Enviar e-mail <Send size={14}/></a></div></div><div className="contact-terminal"><Send size={30}/><h3>Tecnologia<br/>que resolve</h3><span className="terminal-line"/><small>PRÓXIMO NÓ: SEU PROJETO</small></div></section>
 </main>;
}
