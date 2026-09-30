"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Braces, Database, FileSpreadsheet, Gauge, Server, Workflow } from "lucide-react";
import { useRef } from "react";

const stages = [
  { at: "00", title: "Processo manual", text: "Dados espalhados, retrabalho e pouca rastreabilidade.", icon: FileSpreadsheet },
  { at: "01", title: "Estrutura", text: "Entidades, regras e fluxo passam a ter forma.", icon: Database },
  { at: "02", title: "Backend", text: "APIs conectam sistemas, automações e dados.", icon: Server },
  { at: "03", title: "Produto", text: "A operação vira uma interface clara e utilizável.", icon: Gauge },
];

export function ScrollBuild() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sheetOpacity = useTransform(scrollYProgress, [0, .18, .34], [1, 1, 0]);
  const dataOpacity = useTransform(scrollYProgress, [.18, .34, .58], [0, 1, 0.35]);
  const apiOpacity = useTransform(scrollYProgress, [.38, .56, .78], [0, 1, 0.55]);
  const appOpacity = useTransform(scrollYProgress, [.58, .76, 1], [0, 1, 1]);
  const appScale = useTransform(scrollYProgress, [.58, .9], [.84, 1]);
  const glow = useTransform(scrollYProgress, [0, .5, 1], [.15, .35, .55]);
  const handoffOpacity = useTransform(scrollYProgress, [.82, .92, 1], [0, 1, 1]);
  const handoffY = useTransform(scrollYProgress, [.82, .94], [16, 0]);

  return (
    <section ref={ref} className="relative h-[220vh] border-t border-white/[0.06]" id="build">
      <div className="sticky top-[76px] flex h-[calc(100vh-76px)] min-h-[640px] items-center overflow-hidden bg-[#02050b]">
        <motion.div style={{ opacity: glow }} className="absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/30 blur-[150px]" />
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="container-page relative z-10 grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
          <div>
            <p className="eyebrow text-cyan-300">Scroll experience / 01</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-5xl lg:text-6xl">
              Do caos operacional ao <span className="text-gradient">software.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/50">
              Role a página. A própria interface mostra como eu penso: entender dados, estruturar regras, conectar serviços e entregar uma experiência utilizável.
            </p>
            <div className="mt-9 grid gap-2">
              {stages.map(({ at, title, text, icon: Icon }, i) => (
                <StageRow key={at} progress={scrollYProgress} index={i} at={at} title={title} text={text} Icon={Icon} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto h-[590px] w-full max-w-[760px]">
            <div className="absolute inset-0 rounded-[32px] border border-white/[0.06] bg-[#040914]/70 shadow-[0_60px_150px_rgba(0,0,0,.55)] backdrop-blur-sm" />

            <motion.div style={{ opacity: sheetOpacity }} className="absolute inset-6 z-40 overflow-hidden rounded-2xl border border-emerald-300/15 bg-[#07110e] p-5 sm:inset-10 sm:p-7">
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

            <motion.div style={{ opacity: dataOpacity }} className="absolute inset-x-10 top-16 z-30 grid grid-cols-2 gap-3 sm:inset-x-20 sm:grid-cols-3">
              {['driver_id','vehicle_id','fuel_liters','amount','odometer','timestamp'].map((x,i)=><motion.div key={x} initial={false} className="rounded-xl border border-cyan-300/15 bg-[#07121d]/95 p-4 shadow-xl"><p className="font-mono text-[9px] uppercase tracking-[.12em] text-cyan-300">FIELD_0{i+1}</p><p className="mt-2 text-sm text-white/80">{x}</p></motion.div>)}
            </motion.div>

            <motion.div style={{ opacity: apiOpacity }} className="absolute bottom-16 left-8 right-8 z-35 rounded-2xl border border-blue-400/20 bg-[#06101e]/95 p-5 shadow-2xl sm:left-16 sm:right-16">
              <div className="flex items-center gap-3"><Braces size={18} className="text-blue-300"/><span className="font-mono text-[11px] text-white/75">POST /api/v1/fuelings</span><span className="ml-auto h-2 w-2 animate-pulse rounded-full bg-emerald-400"/></div>
              <div className="mt-4 grid gap-2 font-mono text-[10px] text-white/35 sm:grid-cols-3"><span>validate(payload)</span><span>persist(transaction)</span><span>emit(operation.updated)</span></div>
            </motion.div>

            <motion.div style={{ opacity: appOpacity, scale: appScale }} className="absolute inset-5 z-50 overflow-hidden rounded-2xl border border-blue-300/20 bg-[#050b15] shadow-[0_40px_100px_rgba(0,0,0,.65)] sm:inset-8">
              <div className="flex h-12 items-center border-b border-white/[0.07] px-4"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70"/><span className="h-2 w-2 rounded-full bg-amber-300/70"/><span className="h-2 w-2 rounded-full bg-emerald-400/70"/></div><span className="ml-4 font-mono text-[9px] uppercase tracking-[.15em] text-white/30">operation.center</span><span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-1 font-mono text-[8px] uppercase text-emerald-300">live</span></div>
              <div className="grid h-[calc(100%-48px)] grid-cols-[70px_1fr] sm:grid-cols-[150px_1fr]">
                <aside className="border-r border-white/[0.07] p-3"><div className="mb-6 h-7 rounded bg-blue-500/15"/>{['Visão geral','Abastec.','Jornadas','Financeiro','Frota'].map((x,i)=><div key={x} className={`mb-2 rounded px-2 py-2 text-[9px] sm:text-[11px] ${i===0?'bg-white/[0.06] text-white':'text-white/30'}`}>{x}</div>)}</aside>
                <div className="p-4 sm:p-6"><div className="flex items-start justify-between"><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-cyan-300">dashboard</p><h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">Operação de hoje</h3></div><Workflow size={18} className="text-white/25"/></div><div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">{[['28','jornadas'],['R$ 18,4k','abastec.'],['96%','conciliação']].map(([v,l])=><div key={l} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 sm:p-4"><strong className="block text-sm text-white sm:text-xl">{v}</strong><span className="mt-1 block text-[8px] uppercase text-white/25 sm:text-[9px]">{l}</span></div>)}</div><div className="mt-4 h-36 rounded-xl border border-white/[0.07] bg-[linear-gradient(rgba(96,165,250,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.04)_1px,transparent_1px)] bg-[size:20px_20px] p-4"><div className="flex h-full items-end gap-2">{[35,60,45,78,54,86,68,92,74,98,62].map((h,i)=><div key={i} className="flex-1 rounded-t bg-gradient-to-t from-blue-600/30 to-cyan-300/60" style={{height:`${h}%`}}/>)}</div></div></div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          style={{ opacity: handoffOpacity, y: handoffY }}
          className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/[0.08] bg-[#07101c]/80 px-4 py-2 font-mono text-[9px] uppercase tracking-[.14em] text-white/38 backdrop-blur-md lg:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.7)]" />
          software pronto · agora veja o que existe por trás dele
        </motion.div>
      </div>
    </section>
  );
}

function StageRow({ progress, index, at, title, text, Icon }: any) {
  const start = index * .23;
  const active = useTransform(progress, [Math.max(0,start-.04), start, Math.min(1,start+.24)], [.25, 1, index===3?1:.45]);
  const x = useTransform(progress, [Math.max(0,start-.04), start], [-8, 0]);
  return <motion.div style={{opacity:active,x}} className="grid grid-cols-[38px_1fr] gap-3 rounded-xl border border-white/[0.06] bg-white/[0.018] p-3"><span className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.025]"><Icon size={15} className="text-blue-300"/></span><div><div className="flex items-center gap-2"><span className="font-mono text-[9px] text-cyan-300">{at}</span><strong className="text-sm text-white">{title}</strong></div><p className="mt-1 text-xs leading-5 text-white/35">{text}</p></div></motion.div>
}
