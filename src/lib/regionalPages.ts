import { ZONA_BAIRROS } from "./bairros";

export type RegionalZone = "norte" | "oeste" | "leste" | "sul";
export type RegionalKind = "box" | "vidracaria";
export const REGIONAL_RULES = {
  prazo: "O prazo oficial é a partir de 10 dias úteis. O cronograma do projeto é informado no orçamento, conforme o modelo e as condições de instalação.",
  medicao: "A medição no local é gratuita somente após a aprovação do orçamento. Envie fotos e medidas aproximadas pelo WhatsApp para iniciar o atendimento; a medição no local após a aprovação do orçamento confirma as medidas do projeto.",
  pelicula: "A Película Box + Seguro é um adicional vendido à parte e pode ser adicionada ao projeto. Solicite sua inclusão no orçamento para conhecer as condições desse adicional.",
  experiencia: "experiência no ramo de vidros desde 1991",
};

type Region = { label: string; bairros: { nome: string; to: string }[]; boxIntro: string; intro: string; article?: string };
const bairroLinks = (items: [string, string][]) => items.map(([nome, slug]) => ({ nome, to: `/servicos/${slug}` }));
export const REGIONS: Record<RegionalZone, Region> = {
  norte: {
    label: "Zona Norte",
    bairros: ZONA_BAIRROS.norte.map(b => ({ nome: b.nome, to: `/servicos/${b.slug}` })),
    boxIntro: "De Santana e Tucuruvi aos banheiros de casas no Imirim e Mandaqui, cada ambiente pede uma solução de abertura diferente. A Projeto Vidros atende a Zona Norte de São Paulo com box de banheiro sob medida, considerando a circulação, a posição da bancada e o espaço disponível para usar o banheiro com conforto.",
    intro: "Na Zona Norte, a Projeto Vidros atende projetos de vidro sob medida para casas, apartamentos e espaços comerciais.",
  },
  oeste: {
    label: "Zona Oeste",
    bairros: bairroLinks([["Pinheiros", "pinheiros"], ["Perdizes", "perdizes"], ["Lapa", "lapa"], ["Vila Madalena", "vila-madalena"], ["Alto de Pinheiros", "alto-de-pinheiros"], ["Pompéia", "pompeia"], ["Butantã", "butanta"], ["Vila Leopoldina", "vila-leopoldina"], ["Jaguaré", "jaguare"], ["Barra Funda", "barra-funda"]]),
    boxIntro: "Reformar um banheiro em Pinheiros, Perdizes ou na Lapa exige conciliar o novo box com a estrutura que já existe. Na Zona Oeste de São Paulo, a Projeto Vidros planeja o box de vidro conforme o vão, o acesso ao ambiente e o estilo do acabamento, com opções de correr, abrir e articuladas para diferentes plantas.",
    intro: "Na Zona Oeste de São Paulo, reformas de apartamentos e adaptações de espaços comerciais pedem soluções que respeitem o ambiente existente. A Projeto Vidros reúne box, espelhos, portas, divisórias e fechamento de sacada sob medida, ajudando a escolher o serviço adequado para projetos em Pinheiros, Perdizes, Lapa e nos demais bairros atendidos.",
    article: "/blog/vidracaria-zona-oeste-sao-paulo-projetos-vidro-design",
  },
  leste: {
    label: "Zona Leste",
    bairros: bairroLinks([["Tatuapé", "tatuape"], ["Mooca", "mooca"], ["Anália Franco", "analia-franco"], ["Vila Formosa", "vila-formosa"], ["Belém", "belem"], ["Penha", "penha"], ["Vila Prudente", "vila-prudente"], ["Carrão", "carrao"], ["Itaquera", "itaquera"], ["Aricanduva", "aricanduva"]]),
    boxIntro: "Para aproveitar melhor o espaço entre o chuveiro, a bancada e a porta do banheiro, a escolha da abertura do box faz diferença. A Projeto Vidros atende a Zona Leste de São Paulo, incluindo Tatuapé, Mooca, Penha e Itaquera, com box de banheiro em vidro sob medida para reformas e novos ambientes, do banheiro compacto à suíte com vão maior.",
    intro: "Casas, apartamentos e comércios da Zona Leste de São Paulo têm necessidades diferentes de circulação, iluminação e divisão de ambientes. A Projeto Vidros atende Tatuapé, Mooca, Penha, Itaquera e região com projetos sob medida: do box para um banheiro compacto aos espelhos, portas e divisórias que reorganizam o espaço, além do envidraçamento de sacada.",
    article: "/blog/vidracaria-zona-leste-sao-paulo-box-vidro-sob-medida",
  },
  sul: {
    label: "Zona Sul",
    bairros: bairroLinks([["Moema", "moema"], ["Vila Mariana", "vila-mariana"], ["Campo Belo", "campo-belo"], ["Brooklin", "brooklin"], ["Morumbi", "morumbi"], ["Santo Amaro", "santo-amaro"], ["Ipiranga", "ipiranga"], ["Jabaquara", "jabaquara"], ["Saúde", "saude"], ["Vila Mascote", "vila-mascote"]]),
    boxIntro: "Nos projetos de banheiro em Moema, Vila Mariana, Brooklin e Santo Amaro, o box precisa combinar com a bancada, os revestimentos e a rotina da casa. A Projeto Vidros atende a Zona Sul de São Paulo com box de vidro sob medida, avaliando a abertura e o acabamento para integrar a área de banho ao ambiente sem comprometer a passagem.",
    intro: "Integrar vidro e decoração é uma escolha importante nas reformas de suítes, salas e varandas da Zona Sul de São Paulo. A Projeto Vidros atende Moema, Vila Mariana, Campo Belo, Brooklin e região com box de banheiro, espelhos sob medida e com LED, portas, divisórias e envidraçamento de sacada, considerando o uso do espaço e a composição dos acabamentos.",
    article: "/blog/vidracaria-zona-sul-sao-paulo-design-luxo-sob-medida",
  },
};

export const BOX_MODELS = [
  { name: "Box Flex Articulado", path: "/box-flex", description: "Abertura articulada para avaliar em banheiros com circulação reduzida." },
  { name: "Box Tradicional de Correr", path: "/box-tradicional-kit-reto", description: "Folhas deslizantes para organizar a área de banho." },
  { name: "Box de Canto Kit Reto", path: "/box-de-canto-kit-reto", description: "Solução sob medida para áreas de banho em canto." },
  { name: "Box Piso ao Teto", path: "/box-piso-teto-kit-reto", description: "Fechamento de maior altura, sujeito à avaliação do ambiente." },
  { name: "Box de Abrir para Pequenos Vãos", path: "/box-de-abrir-pequeno-vao", description: "Opção de abertura para vãos compactos, conforme a passagem disponível." },
  { name: "Box Transfer de 3 Folhas", path: "/box-transfer-3-folhas", description: "Folhas móveis para uma solução de acesso sob medida." },
];

export function regionalPage(zone: RegionalZone, kind: RegionalKind) {
  const region = REGIONS[zone];
  const isBox = kind === "box";
  const path = isBox ? `/box-de-vidro-zona-${zone}` : `/vidracaria-zona-${zone}`;
  const h1 = `${isBox ? "Box de Banheiro" : "Vidraçaria"} na ${region.label} de São Paulo`;
  const description = isBox
    ? `Box de banheiro na ${region.label} de São Paulo: box de vidro sob medida, modelos de abrir, correr e articulados. Prazo a partir de 10 dias úteis. Peça orçamento.`
    : `Vidraçaria na ${region.label} de São Paulo: box de banheiro, espelhos, portas, divisórias e envidraçamento de sacada sob medida. Orçamento pelo WhatsApp.`;
  const faq = [
    { q: `Qual é o prazo ${isBox ? "para instalar o box" : "para os serviços de vidraçaria"} na ${region.label}?`, a: REGIONAL_RULES.prazo },
    { q: "Como funciona a medição no local?", a: REGIONAL_RULES.medicao },
    { q: "A Película Box + Seguro faz parte do valor do box?", a: REGIONAL_RULES.pelicula },
    { q: "Há opções de box para banheiro pequeno?", a: "Sim. Modelos articulados, de correr e de abrir para pequenos vãos podem ser avaliados conforme o espaço disponível. A posição da bancada, a passagem e o uso do banheiro orientam a escolha; conheça os modelos de box e envie fotos pelo WhatsApp." },
    { q: `A Projeto Vidros atende meu bairro na ${region.label}?`, a: `Atendemos ${region.bairros.map(b => b.nome).join(", ")}. Envie seu bairro e as informações do serviço pelo WhatsApp para confirmar o atendimento e solicitar um orçamento para o seu endereço.` },
  ];
  const services = [
    { name: `Box de banheiro na ${region.label}`, path: `/box-de-vidro-zona-${zone}`, description: "Modelos de abrir, correr e articulados para a área de banho." },
    { name: "Espelhos sob medida", path: "/espelhos", description: "Espelhos para banheiros, salas e outros ambientes, em diferentes formatos." },
    { name: "Espelhos com LED", path: "/espelhos-led", description: "Modelos retos e orgânicos com iluminação para compor o ambiente." },
    { name: "Portas de vidro", path: "/portas-de-vidro", description: "Aberturas e acabamentos para fachadas e divisões internas." },
    { name: "Divisórias de vidro", path: "/projetos", description: "Consulte os projetos de divisão de ambientes residenciais e comerciais." },
    { name: "Envidraçamento de sacada", path: "/envidracamento-de-sacada", description: "Fechamento de varandas sob medida, conforme as condições do local." },
  ];
  const jsonLd: Record<string, unknown>[] = [
    { "@context": "https://schema.org", "@type": "Service", name: h1, url: `https://www.projetovidros.com.br${path}`, description, serviceType: isBox ? "Instalação de box de banheiro em vidro sob medida" : "Serviços de vidraçaria sob medida", areaServed: { "@type": "Place", name: `${region.label} de São Paulo` }, provider: { "@type": "LocalBusiness", name: "Projeto Vidros", telephone: "+5511915485945", url: "https://www.projetovidros.com.br" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return { ...region, zone, kind, isBox, path, h1, title: isBox ? `Box de Banheiro e Box de Vidro na ${region.label} SP | Projeto Vidros` : `Vidraçaria na ${region.label} de São Paulo | Projeto Vidros`, description, intro: isBox ? region.boxIntro : region.intro, faq, services, jsonLd, landingPath: zone === "norte" ? "/" : `/vidracaria-zona-${zone}` };
}

export const REGIONAL_PAGES = [
  ...(["norte", "oeste", "leste", "sul"] as RegionalZone[]).map(z => regionalPage(z, "box")),
  ...(["oeste", "leste", "sul"] as RegionalZone[]).map(z => regionalPage(z, "vidracaria")),
];