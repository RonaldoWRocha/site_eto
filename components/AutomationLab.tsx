"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Check, CheckCircle2, GitBranch, Package, Play, RotateCcw, Truck } from "lucide-react";

const examples = [
  {
    id: "atendimento", label: "Agendar atendimento", icon: CalendarDays,
    problem: "Trocar várias mensagens para encontrar um horário toma tempo de quem atende e de quem precisa de atendimento.",
    source: "Mensagem recebida", input: "Olá! Quero marcar um atendimento amanhã à tarde.",
    steps: [
      ["Receber", "A mensagem inicia o fluxo."],
      ["Entender", "Pedido identificado: agendamento para amanhã à tarde."],
      ["Consultar", "A agenda de exemplo tem um horário às 14h30."],
      ["Organizar", "Uma sugestão de horário fica pronta para confirmação."],
    ],
    result: "Sugestão de agendamento pronta", badge: "Aguardando confirmação",
    fields: [["Serviço", "Atendimento inicial"], ["Quando", "Amanhã · 14h30"], ["Canal", "WhatsApp"]],
    reply: "Tenho um horário amanhã às 14h30. Posso confirmar para você?",
    benefit: "A equipe recebe um pedido organizado, sem precisar repetir as mesmas perguntas.",
  },
  {
    id: "pedido", label: "Integrar um pedido", icon: Package,
    problem: "Copiar pedidos da loja para outro sistema gera retrabalho e abre espaço para erros de digitação.",
    source: "Evento da loja", input: "Pedido #1042 aprovado · 2 itens · R$ 249,90 · pagamento confirmado.",
    steps: [
      ["Receber", "A aprovação do pedido inicia o fluxo."],
      ["Validar", "Itens, valor e situação do pagamento conferidos."],
      ["Integrar", "Os dados são organizados no formato do sistema de gestão."],
      ["Notificar", "Um aviso para a expedição fica pronto."],
    ],
    result: "Pedido organizado para expedição", badge: "Pronto para separar",
    fields: [["Pedido", "#1042"], ["Total", "R$ 249,90 · 2 itens"], ["Pagamento", "Confirmado"]],
    reply: "Pedido #1042 disponível para separação. Pagamento confirmado e dados conferidos.",
    benefit: "O mesmo pedido segue da venda à operação sem ser digitado novamente.",
  },
  {
    id: "frota", label: "Acompanhar uma frota", icon: Truck,
    problem: "Procurar manualmente situações fora do esperado em vários veículos dificulta agir no momento certo.",
    source: "Evento de telemetria", input: "Veículo F-023 · parado há 35 minutos fora de um ponto de entrega.",
    steps: [
      ["Receber", "Uma nova posição do veículo chega ao fluxo."],
      ["Comparar", "Tempo parado acima do limite de exemplo: 30 minutos."],
      ["Identificar", "Parada fora de um ponto de entrega identificado."],
      ["Alertar", "Um alerta com o contexto fica pronto para a operação."],
    ],
    result: "Exceção identificada na operação", badge: "Verificar parada",
    fields: [["Veículo", "F-023"], ["Tempo parado", "35 minutos"], ["Regra", "Limite de 30 minutos"]],
    reply: "Verificar F-023: parada de 35 minutos fora de um ponto de entrega. Entre em contato com o motorista.",
    benefit: "A equipe pode olhar primeiro para o que precisa de atenção, com o contexto em mãos.",
  },
];

export function AutomationLab() {
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [running, setRunning] = useState(false);
  const example = examples[selected];
  const finished = completed === example.steps.length;
  const Icon = example.icon;

  useEffect(() => {
    if (!running) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (reduced) { setCompleted(example.steps.length); setRunning(false); return; }
      setCompleted(value => value + 1);
      if (completed + 1 === example.steps.length) setRunning(false);
    }, reduced ? 0 : 850);
    return () => window.clearTimeout(timer);
  }, [running, completed, selected, example.steps.length]);

  const whatsapp = `https://wa.me/5548998328004?text=${encodeURIComponent(`Olá, Éto! Vi a demonstração de "${example.label}" no seu site e quero conversar sobre algo assim na minha empresa.`)}`;

  return <div className="automation-lab">
    <div className="demo-intro"><div><span className="demo-kicker">DO PROBLEMA AO RESULTADO</span><h2>Veja uma tarefa<br/>virar automação.</h2></div><p>Escolha uma situação e acompanhe o que cada etapa resolve. Tecnologia faz mais sentido quando você vê onde ela ajuda.</p></div>
    <div className="demo-choices" role="group" aria-label="Escolha uma situação para simular">
      {examples.map((item, index) => { const ChoiceIcon = item.icon; return <button key={item.id} type="button" aria-pressed={selected === index} onClick={() => { setSelected(index); setCompleted(0); setRunning(false); }}><ChoiceIcon size={19}/>{item.label}</button>; })}
    </div>
    <div className="demo-workspace">
      <div className="demo-input"><span className="demo-kicker">01 / O QUE CHEGA</span><h3>{example.source}</h3><blockquote>{example.input}</blockquote><p>{example.problem}</p><button type="button" className="demo-run" disabled={running} onClick={() => { setCompleted(0); setRunning(true); }}>{finished ? <RotateCcw size={16}/> : <Play size={16}/>} {running ? "Percorrendo o fluxo…" : finished ? "Simular novamente" : "Simular automação"}</button><small>Simulação com dados fictícios. Nenhuma mensagem é enviada e nenhum sistema externo é alterado.</small></div>
      <div className="demo-flow"><span className="demo-kicker"><GitBranch size={14}/>02 / COMO SE CONECTA</span><ol>{example.steps.map(([title, explanation], index) => <li key={`${example.id}-${title}`} className={`${completed > index ? "is-complete" : ""} ${running && completed === index ? "is-executing" : ""}`} aria-current={running && completed === index ? "step" : undefined}><span className="demo-step-number">{completed > index ? <Check size={15}/> : `0${index + 1}`}</span><div><h3>{title}</h3><p>{explanation}</p></div></li>)}</ol><span className="demo-progress" role="status" aria-live="polite">{finished ? "Fluxo concluído. Confira o resultado ao lado." : running ? `Etapa ${completed + 1} de ${example.steps.length}: ${example.steps[completed][0]}` : "Pronto para simular"}</span></div>
      <div className={`demo-result ${finished ? "is-ready" : ""}`}>
        <span className="demo-kicker">03 / O QUE MUDA</span>
        {finished ? <div key={example.id} className="demo-result-content"><span className="demo-result-icon"><Icon size={25}/></span><span className="demo-badge"><CheckCircle2 size={13}/>{example.badge}</span><h3>{example.result}</h3><dl>{example.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="demo-message"><small>{selected === 0 ? "RESPOSTA SUGERIDA" : "AVISO SUGERIDO"}</small><p>{example.reply}</p></div><p className="demo-benefit">{example.benefit}</p><a href={whatsapp} target="_blank" rel="noreferrer" className="demo-contact">Quero isso na minha empresa <ArrowUpRight size={16}/></a></div> : <div className="demo-result-placeholder"><Icon size={34}/><h3>{running ? "Construindo o resultado…" : "O próximo passo aparece aqui."}</h3><p>{running ? "Acompanhe as etapas do fluxo. Cada conexão aproxima a entrada de uma ação útil." : "Execute o exemplo para ver como essa tarefa chega organizada à sua equipe."}</p></div>}
      </div>
    </div>
  </div>;
}
