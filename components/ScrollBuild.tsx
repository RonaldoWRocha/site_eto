"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Database,
  FileSpreadsheet,
  Gauge,
  Layers3,
  Link2,
  Network,
  ScanSearch,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

type Stage = {
  id: string;
  index: string;
  title: string;
  copy: string;
  note: string;
  icon: any;
  color: string;
  range: [number, number];
};

const stages: Stage[] = [
  {
    id: "diagnostico",
    index: "00",
    title: "Diagnóstico",
    copy: "O primeiro passo é entender onde o processo quebra e o que realmente precisa mudar.",
    note: "Processo manual • fricção • retrabalho",
    icon: ScanSearch,
    color: "#7dd3fc",
    range: [0.04, 0.18],
  },
  {
    id: "dados",
    index: "01",
    title: "Dados estruturados",
    copy: "As informações deixam de ficar espalhadas e passam a ter regra, forma e rastreabilidade.",
    note: "Modelagem • regras • consistência",
    icon: Database,
    color: "#60a5fa",
    range: [0.16, 0.34],
  },
  {
    id: "integracoes",
    index: "02",
    title: "Integrações",
    copy: "Sistemas, APIs, telemetria e ERPs passam a conversar em vez de competir pelo mesmo dado.",
    note: "APIs • webhooks • legado",
    icon: Link2,
    color: "#8b5cf6",
    range: [0.32, 0.52],
  },
  {
    id: "automacao",
    index: "03",
    title: "Automação",
    copy: "As conexões viram fluxos: validação, gatilhos, eventos e ações acontecendo no tempo certo.",
    note: "n8n • eventos • orquestração",
    icon: Workflow,
    color: "#34d399",
    range: [0.5, 0.72],
  },
  {
    id: "produto",
    index: "04",
    title: "Produto pronto",
    copy: "No final, a operação ganha interface, clareza e um sistema que realmente sustenta o negócio.",
    note: "UI • dashboards • uso real",
    icon: Gauge,
    color: "#22d3ee",
    range: [0.7, 0.94],
  },
];

export function ScrollBuild() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(stages[0].id);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const current = [...stages].reverse().find((stage) => latest >= stage.range[0]) ?? stages[0];
    setActive(current.id);
  });

  const progressLine = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const pulseOpacity = useTransform(scrollYProgress, [0, 0.18, 0.5, 1], [0.18, 0.45, 0.75, 1]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.12], [0.65, 1]);
  const finalOpacity = useTransform(scrollYProgress, [0.82, 0.95], [0, 1]);

  const values = {
    diagn: useTransform(scrollYProgress, stages[0].range, [0, 1]),
    dados: useTransform(scrollYProgress, stages[1].range, [0, 1]),
    integ: useTransform(scrollYProgress, stages[2].range, [0, 1]),
    autom: useTransform(scrollYProgress, stages[3].range, [0, 1]),
    prod: useTransform(scrollYProgress, stages[4].range, [0, 1]),
  };

  return (
    <section id="build" ref={ref} className="relative border-t border-white/[0.06] bg-[#02050b]">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="absolute left-[12%] top-40 h-[360px] w-[360px] rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute right-[8%] top-[24%] h-[420px] w-[420px] rounded-full bg-cyan-400/[0.08] blur-[140px]" />

      <div className="container-page relative z-10 pt-16 lg:pt-20">
        <div className="max-w-3xl">
          <p className="eyebrow text-cyan-300">Scroll experience / 01</p>
          <h2 className="mt-5 text-4xl font-semibold leading-[0.96] tracking-[-.055em] text-white sm:text-5xl lg:text-6xl">
            As conexões aparecem, <span className="text-gradient">puxam o sistema</span> e revelam a estrutura.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/52 sm:text-lg">
            Aqui o scroll não serve só para descer a página. Ele constrói a lógica da aplicação: problema, dados, integrações,
            automação e produto — e volta tudo quando você sobe.
          </p>
        </div>
      </div>

      <div className="relative h-[175vh] min-h-[1300px] lg:h-[185vh]">
        <div className="sticky top-[88px] flex h-[calc(100vh-104px)] min-h-[700px] items-center overflow-hidden">
          <div className="container-page relative z-10 grid h-full gap-8 py-6 lg:grid-cols-[0.84fr_1.16fr] lg:gap-10">
            <motion.div style={{ opacity: introOpacity }} className="flex min-h-0 flex-col justify-center">
              <div className="rounded-[28px] border border-white/[0.08] bg-[linear-gradient(145deg,rgba(8,16,30,.92),rgba(3,7,14,.96))] p-5 shadow-[0_35px_100px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-cyan-300">
                  <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.75)]" />
                  rede viva / arquitetura em movimento
                </div>

                <div className="mt-6 space-y-3">
                  {stages.map((stage) => (
                    <StageItem key={stage.id} stage={stage} active={active === stage.id} />
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-xl border border-white/[0.08] bg-white/[0.04] p-2">
                      {(() => {
                        const Icon = stages.find((stage) => stage.id === active)?.icon ?? Network;
                        return <Icon size={16} className="text-cyan-300" />;
                      })()}
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/35">etapa ativa</p>
                      <p className="mt-2 text-lg font-semibold text-white">{stages.find((stage) => stage.id === active)?.title}</p>
                      <p className="mt-2 text-sm leading-7 text-white/48">{stages.find((stage) => stage.id === active)?.copy}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-blue-400/12 bg-blue-400/[0.045] px-4 py-3 font-mono text-[10px] uppercase tracking-[.14em] text-white/42">
                  <ArrowDown size={13} className="text-blue-300" /> role para conectar • suba para desmontar
                </div>
              </div>
            </motion.div>

            <div className="relative min-h-[620px]">
              <div className="absolute inset-0 rounded-[30px] border border-white/[0.08] bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,.09),transparent_34%),linear-gradient(145deg,rgba(7,14,26,.97),rgba(3,7,14,.98))] shadow-[0_40px_120px_rgba(0,0,0,.48)] backdrop-blur-xl" />
              <div className="absolute inset-[18px] rounded-[24px] border border-white/[0.06] bg-[linear-gradient(rgba(96,165,250,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.035)_1px,transparent_1px),linear-gradient(145deg,rgba(4,9,18,.9),rgba(5,10,18,.7))] bg-[size:32px_32px,32px_32px,100%_100%]" />

              <div className="absolute inset-0">
                <svg viewBox="0 0 860 640" className="absolute inset-0 h-full w-full">
                  <defs>
                    <linearGradient id="routeGradient" x1="0" x2="1">
                      <stop offset="0%" stopColor="#67e8f9" />
                      <stop offset="55%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="successGradient" x1="0" x2="1">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                    <filter id="softGlow">
                      <feGaussianBlur stdDeviation="7" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <path d="M430 58 L430 530" stroke="rgba(255,255,255,0.07)" strokeWidth="2" strokeDasharray="5 10" fill="none" />
                  <motion.path style={{ pathLength: progressLine }} d="M430 58 L430 530" stroke="url(#routeGradient)" strokeWidth="3.5" strokeLinecap="round" fill="none" filter="url(#softGlow)" />

                  <ConnectionPath progress={values.diagn} d="M430 112 L430 132 Q430 156 360 156 L284 156" />
                  <ConnectionPath progress={values.dados} d="M430 194 L430 210 Q430 236 520 236 L590 236" />
                  <ConnectionPath progress={values.integ} d="M430 294 L430 314 Q430 338 355 338 L282 338" />
                  <ConnectionPath progress={values.autom} d="M430 374 L430 392 Q430 420 536 420 L622 420" />
                  <ConnectionPath progress={values.prod} d="M430 486 L430 504 Q430 540 430 540" color="url(#successGradient)" />

                  {[
                    { y: 112, label: '00' },
                    { y: 194, label: '01' },
                    { y: 294, label: '02' },
                    { y: 374, label: '03' },
                    { y: 486, label: '04' },
                  ].map((node, index) => {
                    const mv = [values.diagn, values.dados, values.integ, values.autom, values.prod][index];
                    return (
                      <g key={node.y}>
                        <motion.circle cx="430" cy={node.y} r="18" fill="rgba(4,10,20,.95)" stroke="rgba(255,255,255,.09)" strokeWidth="1.5" style={{ opacity: pulseOpacity }} />
                        <motion.circle cx="430" cy={node.y} r="5.5" fill={index < 4 ? '#67e8f9' : '#34d399'} style={{ scale: mv, opacity: mv }} filter="url(#softGlow)" />
                        <text x="430" y={node.y + 36} textAnchor="middle" fill="rgba(255,255,255,.24)" style={{ fontSize: '10px', fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, monospace', letterSpacing: '0.22em' }}>{node.label}</text>
                      </g>
                    );
                  })}

                  <motion.circle cx="430" cy="530" r="12" fill="#34d399" style={{ opacity: finalOpacity }} filter="url(#softGlow)" />
                </svg>
              </div>

              <SceneCard
                progress={values.diagn}
                className="left-[5%] top-[10%] w-[36%]"
                accent="#7dd3fc"
                kicker="processo manual"
                title="Planilhas, mensagens e etapas soltas"
                icon={<FileSpreadsheet size={16} className="text-cyan-300" />}
              >
                <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                  <div className="grid grid-cols-4 gap-2 font-mono text-[9px] uppercase text-white/30">
                    {['motor.', 'litros', 'valor', 'status'].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2 text-sm text-white/58">
                    <div className="grid grid-cols-4 gap-2"><span>João</span><span>87,4</span><span>532</span><span className="text-amber-300">pend.</span></div>
                    <div className="grid grid-cols-4 gap-2"><span>Carlos</span><span>63,1</span><span>404</span><span className="text-red-300">erro</span></div>
                  </div>
                </div>
              </SceneCard>

              <SceneCard
                progress={values.dados}
                className="right-[4%] top-[21%] w-[34%]"
                accent="#60a5fa"
                kicker="dados"
                title="Campos, entidades e validações"
                icon={<Database size={16} className="text-blue-300" />}
              >
                <div className="mt-4 flex flex-wrap gap-2">
                  {['driver_id', 'vehicle_id', 'fuel_liters', 'amount', 'timestamp'].map((tag) => (
                    <span key={tag} className="rounded-full border border-blue-300/14 bg-blue-400/[0.08] px-3 py-1 font-mono text-[10px] text-blue-100/85">{tag}</span>
                  ))}
                </div>
              </SceneCard>

              <SceneCard
                progress={values.integ}
                className="left-[4.5%] top-[39%] w-[36%]"
                accent="#8b5cf6"
                kicker="integrações"
                title="APIs, telemetria, ERP e serviços"
                icon={<Braces size={16} className="text-violet-300" />}
              >
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {['TRUCKS', 'ERP / ADVPL', 'Webhook', 'PHP legado'].map((tag) => (
                    <div key={tag} className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-3 font-mono text-[10px] uppercase tracking-[.12em] text-white/60">{tag}</div>
                  ))}
                </div>
              </SceneCard>

              <SceneCard
                progress={values.autom}
                className="right-[4.5%] top-[50%] w-[32%]"
                accent="#34d399"
                kicker="automação"
                title="Fluxos puxando ações para dentro"
                icon={<Workflow size={16} className="text-emerald-300" />}
              >
                <div className="mt-4 flex items-center gap-2 overflow-hidden rounded-xl border border-emerald-300/12 bg-emerald-400/[0.045] p-3 font-mono text-[9px] uppercase tracking-[.12em] text-white/65">
                  {['trigger', 'validate', 'route', 'notify'].map((item, i) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-2">{item}</span>
                      {i < 3 && <ArrowUpRight size={12} className="text-emerald-300/85" />}
                    </div>
                  ))}
                </div>
              </SceneCard>

              <SceneCard
                progress={values.prod}
                className="bottom-[6.5%] left-[17%] w-[66%]"
                accent="#22d3ee"
                kicker="produto"
                title="Operação organizada em uma interface utilizável"
                icon={<Layers3 size={16} className="text-cyan-300" />}
                delay={0.08}
              >
                <div className="mt-4 overflow-hidden rounded-[18px] border border-white/[0.07] bg-[#07111d]">
                  <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                    <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70" /><span className="h-2 w-2 rounded-full bg-amber-300/70" /><span className="h-2 w-2 rounded-full bg-emerald-400/70" /></div>
                    <span className="ml-2 font-mono text-[9px] uppercase tracking-[.14em] text-white/28">operation.center</span>
                    <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[.14em] text-emerald-300">online</span>
                  </div>
                  <div className="grid grid-cols-[110px_1fr] gap-0">
                    <div className="border-r border-white/[0.06] p-3">
                      {['Visão geral', 'Abastec.', 'Jornadas', 'Financeiro'].map((item, i) => (
                        <div key={item} className={`mb-2 rounded-lg px-2 py-2 text-[10px] ${i === 0 ? 'bg-white/[0.06] text-white' : 'text-white/30'}`}>{item}</div>
                      ))}
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-3 gap-2">
                        {[['28', 'jornadas'], ['R$ 18,4k', 'abastec.'], ['96%', 'conciliação']].map(([v, l]) => (
                          <div key={l} className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                            <strong className="block text-sm text-white">{v}</strong>
                            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[.14em] text-white/25">{l}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 h-28 rounded-xl border border-white/[0.06] bg-[linear-gradient(rgba(96,165,250,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.04)_1px,transparent_1px)] bg-[size:20px_20px] p-3">
                        <div className="flex h-full items-end gap-1.5">
                          {[35, 54, 48, 70, 64, 82, 68, 88, 72, 96].map((h, i) => (
                            <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-blue-600/30 to-cyan-300/60" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SceneCard>

              <motion.div
                style={{ opacity: finalOpacity }}
                className="absolute bottom-[4%] right-[4%] flex items-center gap-2 rounded-full border border-emerald-300/16 bg-emerald-400/[0.06] px-3 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-emerald-200/80"
              >
                <Sparkles size={12} className="text-emerald-300" /> pronto para virar caso real
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StageItem({ stage, active }: { stage: Stage; active: boolean }) {
  const Icon = stage.icon;

  return (
    <div
      className={`rounded-2xl border px-4 py-4 transition duration-300 ${
        active
          ? "border-white/[0.12] bg-white/[0.05] shadow-[0_16px_40px_rgba(0,0,0,.22)]"
          : "border-white/[0.05] bg-white/[0.02]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 rounded-xl border p-2.5"
          style={{
            borderColor: active ? `${stage.color}33` : "rgba(255,255,255,.06)",
            background: active ? `${stage.color}14` : "rgba(255,255,255,.025)",
          }}
        >
          <Icon size={15} style={{ color: active ? stage.color : "rgba(255,255,255,.35)" }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[.16em] text-white/32">{stage.index}</span>
            <strong className={`text-sm ${active ? "text-white" : "text-white/55"}`}>{stage.title}</strong>
          </div>
          <p className={`mt-1 font-mono text-[10px] uppercase tracking-[.12em] ${active ? "text-white/42" : "text-white/20"}`}>{stage.note}</p>
        </div>
      </div>
    </div>
  );
}

function ConnectionPath({
  progress,
  d,
  color = "url(#routeGradient)",
}: {
  progress: any;
  d: string;
  color?: string;
}) {
  return (
    <>
      <path d={d} stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        style={{ pathLength: progress, opacity: progress }}
        filter="url(#softGlow)"
      />
    </>
  );
}

function SceneCard({
  progress,
  className,
  kicker,
  title,
  icon,
  children,
  accent,
  delay = 0,
}: {
  progress: any;
  className: string;
  kicker: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
  accent: string;
  delay?: number;
}) {
  const y = useTransform(progress, [0, 1], [56 - delay * 100, 0]);
  const opacity = useTransform(progress, [0, 0.28, 1], [0, 0.55, 1]);
  const scale = useTransform(progress, [0, 1], [0.96, 1]);

  return (
    <motion.div
      style={{ y, opacity, scale }}
      className={`absolute rounded-[24px] border border-white/[0.08] bg-[linear-gradient(145deg,rgba(8,14,24,.96),rgba(4,8,16,.98))] p-4 shadow-[0_25px_70px_rgba(0,0,0,.38)] backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl border p-2.5" style={{ borderColor: `${accent}33`, background: `${accent}12` }}>{icon}</div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/32">{kicker}</p>
          <h3 className="mt-1 text-sm font-semibold leading-6 text-white/92 sm:text-[15px]">{title}</h3>
        </div>
      </div>
      {children}
    </motion.div>
  );
}
