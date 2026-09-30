import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Crosshair, MapPinned, Printer, Truck } from "lucide-react";

const cases = [
  {
    id: "leadflow", name: "LeadFlow", category: "Prospecção comercial", icon: Crosshair,
    headline: "Da busca manual a uma base de leads escalável.",
    problem: "A captação de leads era feita manualmente na internet e organizada em planilhas, consumindo tempo a cada nova pesquisa.",
    contribution: "Criei o sistema do zero para buscar leads por categoria e região indicadas pelo usuário e organizar os contatos em uma base de dados.",
    outcome: "Ganho de tempo na captação e uma base escalável no lugar do trabalho manual em planilhas.",
    role: "Desenvolvimento do zero", features: ["Busca por categoria", "Filtro por região", "Base de leads"],
    imageAlt: "LeadFlow: visão geral, pipeline comercial e lista de leads",
  },
  {
    id: "norte", name: "Telemetria Trucks para a Norte", category: "Integração e telemetria", icon: MapPinned,
    headline: "Dados da frota disponíveis para a operação.",
    problem: "O cliente precisava receber os dados da Trucks e apresentá-los em um painel próprio para acompanhar a frota.",
    contribution: "Desenvolvi a base do painel e a integração funcional com a Trucks, apresentando localização dos veículos em tempo real, eventos acionados e resultados de viagem.",
    outcome: "Integração em operação, com os dados da telemetria disponíveis em uma interface própria para consulta e acompanhamento.",
    role: "Base do painel e integração Trucks", features: ["Localização em tempo real", "Eventos dos veículos", "Resultados de viagem"],
    imageAlt: "Norte: mapa da frota e painel com dados dos veículos integrados à Trucks",
  },
  {
    id: "studio-3d", name: "Gestão de estúdio de impressão 3D", category: "Gestão e produção", icon: Printer,
    headline: "Dos materiais ao orçamento, uma gestão conectada.",
    problem: "Um estúdio de impressão 3D precisava gerenciar seus materiais e a elaboração de orçamentos em um sistema próprio.",
    contribution: "Criei do zero um sistema de gestão para o estúdio, abrangendo o controle dos materiais e os orçamentos de impressão 3D.",
    outcome: "Materiais e orçamentos reunidos em uma ferramenta desenvolvida para a rotina do estúdio.",
    role: "Desenvolvimento do zero", features: ["Gestão de materiais", "Orçamentos", "Rotina do estúdio"],
    imageAlt: "DK Studio 3D: dashboard com pedidos, estoque e etapas de produção",
  },
  {
    id: "transportadora", name: "Gestão de transportadora", category: "Gestão operacional e OCR", icon: Truck,
    headline: "O histórico saiu das planilhas. A operação ganhou um sistema.",
    problem: "Uma transportadora de pequeno porte registrava tudo no Excel. Para consultar dados antigos, era necessário procurar a planilha em que cada informação estava.",
    contribution: "Criei o sistema do zero, centralizei os lançamentos e implementei OCR para agilizar a entrada de notas de manutenção e abastecimento.",
    outcome: "Lançamentos e histórico centralizados, com leitura de notas por OCR para facilitar o registro das informações.",
    role: "Desenvolvimento do zero", features: ["Histórico centralizado", "OCR de notas", "Manutenção e abastecimento"],
    imageAlt: "Sistema de transportadora: painel de custos por placa, abastecimentos e resultados por veículo, com dados e identificação ocultados",
  },
];

function screenshotFor(id: string) {
  const filename = ["png", "jpg", "jpeg", "webp"].map(extension => `${id}.${extension}`)
    .find(file => existsSync(path.join(process.cwd(), "public", "images", "cases", file)));
  return filename ? `/images/cases/${filename}` : null;
}

export function SystemsShowcase() {
  return <section id="projetos" className="real-cases">
    <div className="real-cases-heading"><h2>Problemas reais.<br/>Software feito para resolver.</h2><p>Quatro projetos, contextos diferentes e uma preocupação em comum: transformar tarefas manuais e dados dispersos em ferramentas úteis para a operação.</p></div>
    <div className="real-cases-grid">
      {cases.map((item, index) => {
        const Icon = item.icon;
        const screenshot = screenshotFor(item.id);
        const contact = `https://wa.me/5548998328004?text=${encodeURIComponent(`Olá, Éto! Vi o case ${item.name} no seu site e gostaria de conversar sobre um projeto parecido.`)}`;
        return <article key={item.id} className="real-case">
          <div className="real-case-top"><span>CASE / 0{index + 1}</span><span><Icon size={15}/>{item.category}</span></div>
          {screenshot && <figure className="real-case-figure"><div className="real-case-image"><Image src={screenshot} alt={item.imageAlt} width={1920} height={920} sizes="(max-width: 900px) 90vw, 560px" unoptimized/></div><figcaption>Tela do sistema · dados sensíveis ocultados</figcaption></figure>}
          <div className="real-case-body"><h3>{item.name}</h3><p className="real-case-headline">{item.headline}</p><span className="real-case-role"><CheckCircle2 size={14}/>{item.role}</span>
            <dl><div><dt>O desafio</dt><dd>{item.problem}</dd></div><div><dt>O que desenvolvi</dt><dd>{item.contribution}</dd></div><div className="real-case-outcome"><dt>O resultado</dt><dd>{item.outcome}</dd></div></dl>
            <ul className="real-case-features">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <a className="real-case-contact" href={contact} target="_blank" rel="noreferrer">Tenho um desafio parecido <ArrowUpRight size={15}/></a>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
