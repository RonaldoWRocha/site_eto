"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Braces, Database, FileSpreadsheet, Gauge, Server, Workflow } from "lucide-react";
import { useState } from "react";

const stages = [
  { at: "00", title: "Processo manual", text: "Dados espalhados, retrabalho e pouca rastreabilidade.", icon: FileSpreadsheet },
  { at: "01", title: "Estrutura", text: "Entidades, regras e fluxo passam a ter forma.", icon: Database },
  { at: "02", title: "Backend", text: "APIs conectam sistemas, automações e dados.", icon: Server },
  { at: "03", title: "Produto", text: "A operação vira uma interface clara e utilizável.", icon: Gauge },
];

export function ScrollBuild() {
  const [active, setActive] = useState(0);

  return (
    <section id="build" className="relative overflow-hidden border-t border-white/[0.06] bg-[#02050b] py-20 lg:py-28">
      <div className="absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="hero-grid absolute inset-0 opacity-35" />

      <div className="container-page relative z-10 grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
        <div>
          <p className="eyebrow text-cyan-300">Experiência / 01</p>
          <h2 className="mt-5 text-4xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-5xl lg:text-6xl">
            Do caos operacional ao <span className="text-gradient">software.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/50">
            Clique nas etapas. A interface muda para mostrar como um processo manual ganha estrutura, integração e vira produto.
          </p>

          <div className="mt-9 grid gap-2">
            {stages.map(({ at, title, text, icon: Icon }, i) => {
              const selected = active === i;
              return (
                <button
                  key={at}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`grid w-full grid-cols-[38px_1fr] gap-3 rounded-xl border p-3 text-left transition-all duration-300 ${
                    selected
                      ? "border-cyan-300/20 bg-cyan-300/[0.055] shadow-[0_12px_40px_rgba(34,211,238,.06)]"
                      : "border-white/[0.06] bg-white/[0.018] hover:border-white/[0.12] hover:bg-white/[0.03]"
                  }`}
                >
                  <span className={`grid h-9 w-9 place-items-center rounded-lg border ${selected ? "border-cyan-300/20 bg-cyan-300/[0.07]" : "border-white/[0.07] bg-white/[0.025]"}`}>
                    <Icon size={15} className={selected ? "text-cyan-300" : "text-blue-300/70"} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-cyan-300">{at}</span>
                      <strong className={selected ? "text-sm text-white" : "text-sm text-white/55"}>{title}</strong>
                    </div>
                    <p className={selected ? "mt-1 text-xs leading-5 text-white/48" : "mt-1 text-xs leading-5 text-white/25"}>{text}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto h-[590px] w-full max-w-[760px]">
          <div className="absolute inset-0 rounded-[32px] border border-white/[0.06] bg-[#040914]/75 shadow-[0_60px_150px_rgba(0,0,0,.45)] backdrop-blur-sm" />

          <AnimatePresence mode="wait">
            {active === 0 && <ManualPanel key="manual" />}
            {active === 1 && <StructurePanel key="structure" />}
            {active === 2 && <BackendPanel key="backend" />}
            {active === 3 && <ProductPanel key="product" />}
          </AnimatePresence>

          <div className="absolute bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.08] bg-[#07101c]/90 px-3 py-2 backdrop-blur-md">
            {stages.map((s, i) => (
              <button
                key={s.at}
                type="button"
                aria-label={`Abrir etapa ${s.title}`}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${active === i ? "w-6 bg-cyan-300" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container-page relative z-10 mt-12 border-t border-white/[0.07] pt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/28">Processo → arquitetura → integração → produto</p>
          <a href="#lab" className="font-mono text-[10px] uppercase tracking-[.14em] text-cyan-300/80 transition hover:text-cyan-200">Ver a stack em ação ↓</a>
        </div>
      </div>
    </section>
  );
}

const panelMotion = {
  initial: { opacity: 0, y: 16, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 },
  transition: { duration: 0.28 },
};

function ManualPanel() {
  return (
    <motion.div {...panelMotion} className="absolute inset-6 z-40 overflow-hidden rounded-2xl border border-emerald-300/15 bg-[#07110e] p-5 sm:inset-10 sm:p-7">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3"><FileSpreadsheet size={18} className="text-emerald-300"/><span className="font-mono text-xs text-white/70">controle_operacao_FINAL_v7.xlsx</span></div>
        <span className="rounded bg-amber-400/10 px-2 py-1 font-mono text-[9px] uppercase text-amber-300">manual</span>
      </div>
      <div className="mt-5 grid grid-cols-5 overflow-hidden rounded-lg border border-white/[0.08] text-[10px] sm:text-xs">
        {['MOTORISTA','PLACA','LITROS','VALOR','STATUS'].map(h => <div key={h} className="border-b border-r border-white/[0.06] bg-white/[0.04] p-3 font-mono text-white/35">{h}</div>)}
        {Array.from({length:20}).map((_,i)=><div key={i} className="h-11 border-b border-r border-white/[0.05] p-3 text-white/40">{['Carlos','ABC1D23','87,4','R$ 532','PEND.'][i%5]}</div>)}
      </div>
      <div className="mt-5 flex gap-2"><span className="rounded-md bg-red-400/10 px-3 py-2 font-mono text-[9px] text-red-300">3 ERROS</span><span className="rounded-md bg-amber-400/10 px-3 py-2 font-mono text-[9px] text-amber-300">12 PENDÊNCIAS</span></div>
    </motion.div>
  );
}

function StructurePanel() {
  const fields = ['driver_id','vehicle_id','fuel_liters','amount','odometer','timestamp'];
  return (
    <motion.div {...panelMotion} className="absolute inset-6 z-40 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#06101b] p-6 sm:inset-10 sm:p-8">
      <div className="flex items-center gap-3 border-b border-white/[0.08] pb-5"><Database size={18} className="text-cyan-300"/><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-cyan-300">data model</p><p className="mt-1 text-sm text-white/60">A informação ganha forma e regra.</p></div></div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fields.map((x,i)=><motion.div key={x} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.045}} className="rounded-xl border border-cyan-300/15 bg-[#07121d] p-4 shadow-xl"><p className="font-mono text-[9px] uppercase tracking-[.12em] text-cyan-300">FIELD_0{i+1}</p><p className="mt-2 text-sm text-white/80">{x}</p><div className="mt-4 h-1 rounded bg-white/[0.04]"><div className="h-full rounded bg-cyan-300/40" style={{width:`${45+i*8}%`}}/></div></motion.div>)}
      </div>
      <div className="mt-7 grid grid-cols-3 gap-3 font-mono text-[9px] uppercase tracking-[.1em] text-white/30"><span className="rounded-lg border border-white/[0.06] p-3">validate()</span><span className="rounded-lg border border-white/[0.06] p-3">normalize()</span><span className="rounded-lg border border-white/[0.06] p-3">persist()</span></div>
    </motion.div>
  );
}

function BackendPanel() {
  return (
    <motion.div {...panelMotion} className="absolute inset-6 z-40 overflow-hidden rounded-2xl border border-blue-300/15 bg-[#050d18] p-6 sm:inset-10 sm:p-8">
      <div className="flex items-center gap-3"><Braces size={18} className="text-blue-300"/><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-blue-300">integration layer</p><p className="mt-1 text-sm text-white/60">Serviços começam a conversar.</p></div></div>
      <div className="mt-9 grid gap-4">
        {[['TRUCKS / ERP','GET /external/data'],['API','POST /api/v1/fuelings'],['AUTOMAÇÃO','workflow.operation.updated'],['POSTGRESQL','transaction committed']].map(([a,b],i)=><motion.div key={a} initial={{opacity:0,x:-14}} animate={{opacity:1,x:0}} transition={{delay:i*.08}} className="relative flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"><span className="grid h-9 w-9 place-items-center rounded-lg border border-blue-300/15 bg-blue-400/[0.06] font-mono text-[9px] text-blue-200">0{i+1}</span><div><strong className="text-sm text-white/80">{a}</strong><p className="mt-1 font-mono text-[10px] text-white/30">{b}</p></div>{i<3&&<span className="absolute -bottom-4 left-[33px] h-4 w-px bg-gradient-to-b from-cyan-300/50 to-transparent"/>}</motion.div>)}
      </div>
      <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-400/10 bg-emerald-400/[0.035] p-4"><span className="font-mono text-[10px] uppercase tracking-[.12em] text-emerald-300">4 serviços conectados</span><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/></div>
    </motion.div>
  );
}

function ProductPanel() {
  return (
    <motion.div {...panelMotion} className="absolute inset-5 z-50 overflow-hidden rounded-2xl border border-blue-300/20 bg-[#050b15] shadow-[0_40px_100px_rgba(0,0,0,.65)] sm:inset-8">
      <div className="flex h-12 items-center border-b border-white/[0.07] px-4"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70"/><span className="h-2 w-2 rounded-full bg-amber-300/70"/><span className="h-2 w-2 rounded-full bg-emerald-400/70"/></div><span className="ml-4 font-mono text-[9px] uppercase tracking-[.15em] text-white/30">operation.center</span><span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-1 font-mono text-[8px] uppercase text-emerald-300">live</span></div>
      <div className="grid h-[calc(100%-48px)] grid-cols-[70px_1fr] sm:grid-cols-[150px_1fr]">
        <aside className="border-r border-white/[0.07] p-3"><div className="mb-6 h-7 rounded bg-blue-500/15"/>{['Visão geral','Abastec.','Jornadas','Financeiro','Frota'].map((x,i)=><div key={x} className={`mb-2 rounded px-2 py-2 text-[9px] sm:text-[11px] ${i===0?'bg-white/[0.06] text-white':'text-white/30'}`}>{x}</div>)}</aside>
        <div className="p-4 sm:p-6"><div className="flex items-start justify-between"><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-cyan-300">dashboard</p><h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">Operação de hoje</h3></div><Workflow size={18} className="text-white/25"/></div><div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">{[['28','jornadas'],['R$ 18,4k','abastec.'],['96%','conciliação']].map(([v,l])=><div key={l} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 sm:p-4"><strong className="block text-sm text-white sm:text-xl">{v}</strong><span className="mt-1 block text-[8px] uppercase text-white/25 sm:text-[9px]">{l}</span></div>)}</div><div className="mt-4 h-36 rounded-xl border border-white/[0.07] bg-[linear-gradient(rgba(96,165,250,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.04)_1px,transparent_1px)] bg-[size:20px_20px] p-4"><div className="flex h-full items-end gap-2">{[35,60,45,78,54,86,68,92,74,98,62].map((h,i)=><motion.div key={i} initial={{height:0}} animate={{height:`${h}%`}} transition={{delay:.08+i*.035}} className="flex-1 rounded-t bg-gradient-to-t from-blue-600/30 to-cyan-300/60"/>)}</div></div></div>
      </div>
    </motion.div>
  );
}
