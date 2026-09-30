"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Braces, CheckCircle2, Code2, Database, Play, RotateCcw, TerminalSquare, Zap } from "lucide-react";
import { useMemo, useState } from "react";

type Skill = { id:string; label:string; role:string; color:string; code:string[]; output:string[] };
const skills: Skill[] = [
  {id:'python',label:'Python',role:'AUTOMAÇÃO / DADOS / BACKEND',color:'#60a5fa',code:['def normalize(records):','    valid = [r for r in records if validate(r)]','    return group_by_vehicle(valid)','','result = normalize(payload)'],output:['152 registros recebidos','147 registros normalizados','5 inconsistências isoladas','processamento: 38ms']},
  {id:'node',label:'Node.js',role:'APIs / EVENTOS / INTEGRAÇÕES',color:'#86efac',code:["app.post('/telemetry', async (req, res) => {",'  const event = await parse(req.body)','  await bus.publish("vehicle.updated", event)','  res.status(202).send()','})'],output:['POST /telemetry 202','event → vehicle.updated','3 subscribers notified','latency: 24ms']},
  {id:'js',label:'JavaScript',role:'INTERFACE / INTERAÇÃO / PRODUTO',color:'#fde047',code:['const interface = createExperience({','  motion: true,','  realtime: true,','  accessible: true','})','','interface.mount()'],output:['motion engine ready','interaction layer mounted','60 fps target','0 blocking tasks']},
  {id:'php',label:'PHP',role:'BACKEND / SISTEMAS WEB',color:'#c4b5fd',code:['$order = Order::create($payload);','$invoice = $billing->issue($order);','$events->dispatch(new OrderCreated($order));','','return response()->json($order, 201);'],output:['order persisted','invoice generated','event dispatched','HTTP 201']},
  {id:'n8n',label:'n8n',role:'AUTOMAÇÃO / WORKFLOWS / INTEGRAÇÕES',color:'#ff8a65',code:['Webhook → validar entrada','      ↓','HTTP Request → consultar sistema','      ↓','IF → aplicar regra de negócio','      ↓','PostgreSQL → persistir evento','      ↓','WhatsApp / API → notificar'],output:['webhook recebido','3 serviços orquestrados','dados persistidos','workflow concluído: 184ms']},
  {id:'advpl',label:'ADVPL',role:'ERP / TOTVS / REGRA DE NEGÓCIO',color:'#67e8f9',code:['User Function SyncERP()','  DbSelectArea("SA1")','  While !Eof()','    ProcessCustomer(SA1->A1_COD)','    DbSkip()','  EndDo','Return'],output:['ambiente ERP conectado','cadastros validados','regra de negócio aplicada','sincronização concluída']},
  {id:'sql',label:'SQL',role:'DADOS / MODELAGEM / PERFORMANCE',color:'#fda4af',code:['SELECT vehicle_id,','       SUM(amount) total,','       AVG(km_per_liter) efficiency','FROM fuelings','GROUP BY vehicle_id','ORDER BY efficiency DESC;'],output:['query plan optimized','18.204 rows scanned','42 vehicles grouped','execution: 12ms']},
];

export function CapabilityLab(){
  const [active,setActive]=useState('python');
  const [run,setRun]=useState(0);
  const skill=useMemo(()=>skills.find(s=>s.id===active)!,[active]);
  return <section id="lab" className="section-border relative overflow-hidden py-20 lg:py-32">
    <div className="absolute right-[-15%] top-[15%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[160px]"/>
    <div className="container-page relative">
      <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-end">
        <div><p className="eyebrow text-cyan-300">Capability lab / 02</p><h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-5xl lg:text-6xl">A stack não fica numa lista. <span className="text-gradient">Ela faz alguma coisa.</span></h2></div>
        <p className="max-w-xl text-base leading-8 text-white/48 lg:justify-self-end">Escolha uma tecnologia e execute a demo. A ideia aqui é mostrar código, lógica e interface funcionando — não só listar ferramentas em uma página.</p>
      </div>

      <div className="mt-12 grid overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#050a12] shadow-[0_40px_100px_rgba(0,0,0,.35)] lg:grid-cols-[250px_1fr]">
        <aside className="border-b border-white/[0.07] p-3 lg:border-b-0 lg:border-r lg:p-4">
          <p className="px-3 pb-3 pt-2 font-mono text-[9px] uppercase tracking-[.18em] text-white/25">runtime modules</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">{skills.map(s=><button key={s.id} onClick={()=>{setActive(s.id);setRun(0)}} className={`group rounded-xl border px-3 py-3 text-left transition ${active===s.id?'border-blue-400/25 bg-blue-400/[0.08]':'border-transparent bg-white/[0.015] hover:border-white/[0.08] hover:bg-white/[0.03]'}`}><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{background:s.color,boxShadow:active===s.id?`0 0 14px ${s.color}`:'none'}}/><strong className="text-sm text-white/85">{s.label}</strong></div><p className="mt-1 hidden pl-4 font-mono text-[8px] uppercase tracking-[.08em] text-white/24 sm:block">{s.role}</p></button>)}</div>
        </aside>

        <div className="min-w-0">
          <div className="flex min-h-14 items-center gap-3 border-b border-white/[0.07] px-4 sm:px-6"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70"/><span className="h-2 w-2 rounded-full bg-amber-300/70"/><span className="h-2 w-2 rounded-full bg-emerald-400/70"/></div><span className="font-mono text-[9px] uppercase tracking-[.16em] text-white/28">eto.dev / interactive-runtime</span><span className="ml-auto hidden items-center gap-2 font-mono text-[9px] uppercase text-emerald-300 sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"/>ready</span></div>
          <div className="grid lg:grid-cols-[1.08fr_.92fr]">
            <div className="min-h-[440px] border-b border-white/[0.07] p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Code2 size={17} className="text-blue-300"/><div><p className="text-sm font-semibold text-white">{skill.label}</p><p className="mt-1 font-mono text-[8px] uppercase tracking-[.12em] text-white/30">{skill.role}</p></div></div><button onClick={()=>setRun(v=>v+1)} className="inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-400/[0.08] px-3 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-400/[0.14]"><Play size={13}/>Executar</button></div>
              <AnimatePresence mode="wait"><motion.pre key={skill.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mt-8 overflow-x-auto font-mono text-[12px] leading-7 sm:text-[13px]">{skill.code.map((line,i)=><div key={i}><span className="mr-5 inline-block w-4 select-none text-right text-white/15">{i+1}</span><span className={line.trim().startsWith('//')?'text-white/25':'text-white/66'}>{line||' '}</span></div>)}</motion.pre></AnimatePresence>
            </div>
            <div className="relative min-h-[440px] p-5 sm:p-7"><div className="flex items-center gap-2"><TerminalSquare size={16} className="text-cyan-300"/><p className="font-mono text-[9px] uppercase tracking-[.16em] text-white/30">output.console</p></div><div className="mt-7 space-y-3 font-mono text-[11px]">{run===0?<div className="rounded-xl border border-dashed border-white/[0.08] p-5 text-white/25">Clique em EXECUTAR para iniciar a simulação.</div>:skill.output.map((x,i)=><motion.div key={`${run}-${x}`} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*.12}} className="flex items-center gap-3"><CheckCircle2 size={13} className="text-emerald-400"/><span className="text-white/55">{x}</span></motion.div>)}</div>{run>0&&<motion.div initial={{scale:.95,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:.55}} className="absolute bottom-6 left-5 right-5 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.045] p-4 sm:left-7 sm:right-7"><div className="flex items-center justify-between"><span className="font-mono text-[9px] uppercase tracking-[.14em] text-emerald-300">execution completed</span><button onClick={()=>setRun(0)} aria-label="Resetar demo"><RotateCcw size={13} className="text-white/30"/></button></div><div className="mt-3 flex items-end gap-1">{[22,45,28,64,50,80,42,72,55,90,67,78,92,70,100].map((h,i)=><motion.span key={i} initial={{height:0}} animate={{height:h*.42}} transition={{delay:.6+i*.025}} className="flex-1 rounded-t bg-blue-400/35"/>)}</div></motion.div>}</div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[['Frontend que responde','Motion, estados, acessibilidade e interfaces que parecem produto.'],['Backend que conversa','APIs, eventos, integrações, regras e dados trabalhando juntos.'],['Legado que não assusta','ADVPL, PHP e sistemas existentes também entram na arquitetura.']].map(([t,d],i)=><div key={t} className="rounded-2xl border border-white/[0.07] bg-white/[0.018] p-5"><div className="flex items-center gap-2">{i===0?<Zap size={15} className="text-blue-300"/>:i===1?<Braces size={15} className="text-cyan-300"/>:<Database size={15} className="text-violet-300"/>}<strong className="text-sm text-white/85">{t}</strong></div><p className="mt-3 text-sm leading-6 text-white/38">{d}</p></div>)}
      </div>
    </div>
  </section>
}
