export type ExperienceCategory = 'gestao' | 'pericia' | 'vendas';
export type CourseCategory = 'montadoras' | 'pericia' | 'gestao';

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  place: string;
  role: string;
  category: ExperienceCategory;
  lead: string;
  bullets: string[];
}

export interface EducationItem {
  type: string;
  course: string;
  institution: string;
  period: string;
}

export interface CourseItem {
  name: string;
  institution: string;
  category: CourseCategory;
}

export const PROFILE = {
  name: 'Jairo Araujo Rocha',
  monogram: 'JR',
  headline:
    'Gestão de Pós-vendas, Consultoria Comercial, Perícia Automotiva e Planejamento',
  summary:
    'Mais de 30 anos de atuação na Bahia liderando equipes de pós-vendas em concessionárias, vendendo frotas pesadas, regulando sinistros para seguradoras e conduzindo planejamento operacional e de custos.',
  mobileLead:
    'Mais de 30 anos na Bahia em pós-vendas de concessionárias, perícia automotiva, vendas de frotas e planejamento.',
  city: 'Vitória da Conquista, BA',
  region: 'Sul e Extremo Sul da Bahia',
  whatsappDisplay: '(73) 98118-7114',
  whatsappHref:
    'https://wa.me/5573981187114?text=Ol%C3%A1%20Jairo%2C%20vi%20seu%20curr%C3%ADculo%20online%20e%20gostaria%20de%20conversar.',
  email: 'jarbahia@hotmail.com',
  quote:
    'Ética acima de tudo. Gestão orientada a resultados, controle de custos e qualidade no atendimento, mantendo o respeito às pessoas.',
  coursesFootnote:
    '+ 500 horas em cursos, workshops e seminários ao longo da carreira.',
} as const;

export const INDICATORS = [
  { value: '30+', label: 'Anos de mercado' },
  { value: '9', label: 'Empresas de destaque' },
  { value: '2', label: 'Pós-graduações' },
  { value: '500h+', label: 'Em capacitação' },
] as const;

export const FRONTS = [
  {
    brands: 'Fiat · Volkswagen · GM',
    title: 'Concessionárias e Pós-vendas',
    description:
      'Liderança de mecânicos, consultores e equipe administrativa, padronização de oficina, uso de CRM, controle de produtivos e acompanhamento de índices de satisfação (CSI).',
  },
  {
    brands: 'Sul América · Autovis',
    title: 'Perícia e Regulação de Sinistros',
    description:
      'Vistoria técnica in loco, elaboração de laudos para automóveis, RCF e caminhões, precificação em Audatex avançado e conformidade com as normas da SUSEP.',
  },
  {
    brands: 'Ford Trucks · Bueno Engenharia',
    title: 'Frotas Pesadas e Planejamento',
    description:
      'Venda consultiva de caminhões com foco em custo total de propriedade (TCO), planejamento de equipes por frente de serviço, medição de produção e controle de cronograma e custos.',
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'jd-autocenter',
    period: 'Atuação Atual',
    company: 'JD Auto Center',
    place: 'Teixeira de Freitas · BA',
    role: 'Sócio-proprietário',
    category: 'gestao',
    lead: 'Direção e gestão operacional de centro automotivo multimarcas especializado em funilaria, pintura e mecânica, atuando como oficina referenciada por seguradoras.',
    bullets: [
      'Conduz a gestão administrativa, comercial e técnica da oficina, do orçamento à entrega final dos veículos.',
      'Atende clientes particulares e seguradoras parceiras como oficina credenciada/referenciada (incluindo rede MAPFRE), garantindo padrão de reparo e cumprimento de prazos.',
      'Aplica a experiência em concessionárias, perícia automotiva e planejamento operacional para controle de custos e qualidade do serviço.',
    ],
  },
  {
    id: 'ceolin-fiat',
    period: 'Ago 2013 – Jun 2017',
    company: 'Ceolin Fiat',
    place: 'Teixeira de Freitas · BA',
    role: 'Gerente de Pós-vendas',
    category: 'gestao',
    lead: 'Gestão completa da área de pós-vendas em concessionária Fiat, liderando mecânicos, consultores de serviço e equipe administrativa.',
    bullets: [
      'Implantou processos internos de atendimento, padronizou fluxos de oficina e conduziu programas de treinamento da equipe.',
      'Realizou visitas comerciais em conjunto com a área de vendas para fidelizar clientes e ampliar o retorno à oficina.',
      'Acompanhou agendamentos, histórico de clientes e índices de satisfação (CSI) via CRM, mantendo a conformidade com os padrões Fiat.',
    ],
  },
  {
    id: 'anira-caminhoes',
    period: 'Mar 2011 – Mai 2012',
    company: 'Anira Caminhões',
    place: 'Ford Trucks · BA',
    role: 'Consultor de Vendas',
    category: 'vendas',
    lead: 'Consultoria comercial para a linha de caminhões Ford (Cargo, F-Max e derivados) atendendo transportadoras, construtoras e clientes pessoa física no sul da Bahia.',
    bullets: [
      'Estruturou propostas técnicas com foco em custo total de propriedade e retorno sobre investimento, aplicando os treinamentos Ford (Euro 05 e Custos Operacionais).',
      'Atuou na prospecção ativa de frotas corporativas e no desenvolvimento de carteira regional.',
      'Acompanhou o processo de financiamento junto às instituições financeiras parceiras até a entrega dos veículos.',
    ],
  },
  {
    id: 'bueno-engenharia',
    period: 'Fev 2009 – Dez 2009',
    company: 'Bueno Engenharia',
    place: 'Construção Civil · BA',
    role: 'Técnico em Planejamento',
    category: 'vendas',
    lead: 'Planejamento e acompanhamento diário da produção em canteiro de obras, integrando dados de campo entre engenharia e gestão de equipes.',
    bullets: [
      'Planejou a alocação das equipes por frente de serviço e conduziu a medição diária de quantitativos executados.',
      'Alimentou relatórios técnicos de produção utilizados pela engenharia no controle de cronograma e custos da obra.',
      'Acompanhou o controle de ponto eletrônico e apoiou o RH na apuração de horas extras e faltas.',
    ],
  },
  {
    id: 'autovis',
    period: 'Mar 2005 – Mai 2008',
    company: 'Autovis',
    place: 'Serviços Técnicos · BA',
    role: 'Perito de Sinistro',
    category: 'pericia',
    lead: 'Regulação de sinistros de automóveis, veículos de carga (RCF) e caminhões para seguradoras de grande porte no sul e extremo sul da Bahia.',
    bullets: [
      'Executou vistorias técnicas in loco, elaborou laudos de avaliação de danos e calculou indenizações no sistema Audatex.',
      'Negociou franquias e orçamentos diretamente com segurados e oficinas credenciadas.',
      'Gerenciou o fluxo completo de veículos sinistrados da abertura à liquidação, assegurando prazos e conformidade com as normas da SUSEP.',
    ],
  },
  {
    id: 'sul-america',
    period: 'Dez 2002 – Jan 2005',
    company: 'Sul América Seguros',
    place: 'Perito Sênior · BA',
    role: 'Perito Sênior',
    category: 'pericia',
    lead: 'Regulação sênior de sinistros automotivos, RCF e caminhões, com autonomia técnica para vistoria, laudo e liquidação de casos de alta complexidade e valor.',
    bullets: [
      'Atendeu simultaneamente múltiplos processos abertos em toda a cobertura do sul e extremo sul da Bahia.',
      'Utilizou Audatex avançado para precificação precisa de danos, mão de obra e peças.',
      'Manteve relacionamento direto com a rede de oficinas credenciadas para garantir qualidade dos reparos e controle de custos à seguradora.',
    ],
  },
  {
    id: 'nossa-terra',
    period: 'Jan 2000 – Nov 2002',
    company: 'Nossa Terra',
    place: 'Volkswagen · BA',
    role: 'Consultor Técnico',
    category: 'gestao',
    lead: 'Atendimento técnico-comercial a clientes particulares e seguradoras em concessionária autorizada Volkswagen.',
    bullets: [
      'Realizou a recepção de veículos sinistrados e orientou clientes sobre coberturas e andamento dos reparos.',
      'Controlou os produtivos da oficina para cumprir metas de horas produtivas e prazos combinados.',
      'Acompanhou cada veículo até a entrega técnica com checklist de qualidade e comunicação ativa ao segurado.',
    ],
  },
  {
    id: 'tratocar',
    period: 'Nov 1998 – Jan 2000',
    company: 'Tratocar',
    place: 'Veículos e Máquinas · GM · BA',
    role: 'Consultor Técnico',
    category: 'gestao',
    lead: 'Consultoria técnica em concessionária General Motors (GM) no atendimento a clientes e seguradoras para veículos sinistrados.',
    bullets: [
      'Organizou o fluxo de produção da oficina, distribuindo serviços entre os técnicos conforme especialidade e disponibilidade.',
      'Monitorou prazos de execução para assegurar entregas programadas sem retrabalho.',
      'Aplicou os padrões técnicos aprendidos no treinamento oficial GM na validação final dos reparos.',
    ],
  },
  {
    id: 'cresauto',
    period: 'Mar 1994 – Out 1997',
    company: 'Cresauto',
    place: 'FIAT · BA',
    role: 'Consultor de Funilaria e Pintura',
    category: 'gestao',
    lead: 'Início da trajetória no setor automotivo em concessionária FIAT, com atuação dedicada a serviços de funilaria e pintura para particulares e seguradoras.',
    bullets: [
      'Elaborou orçamentos detalhados de reparos e controlou a entrada e saída de veículos na oficina.',
      'Acompanhou o desempenho dos produtivos e o cumprimento dos prazos acordados.',
      'Conduziu o atendimento direto ao cliente com orientação clara sobre etapas e previsões do serviço.',
    ],
  },
];

export const COMPETENCY_PILLARS = [
  {
    title: 'Gestão de Pós-vendas e Equipes',
    description:
      'Liderança de mecânicos, consultores de serviço e equipe administrativa; padronização de fluxos de oficina, CRM, indicadores CSI e treinamento contínuo.',
  },
  {
    title: 'Perícia e Regulação de Sinistros',
    description:
      'Vistoria técnica in loco, laudos de avaliação e liquidação de automóveis, RCF e caminhões com Audatex avançado, negociação com oficinas e conformidade SUSEP.',
  },
  {
    title: 'Vendas Técnicas e Frotas',
    description:
      'Consultoria comercial para linha pesada Ford (Cargo e F-Max), análise de custo total de propriedade, prospecção B2B e acompanhamento de financiamentos.',
  },
  {
    title: 'Logística, Planejamento e Custos',
    description:
      'Planejamento de frentes de trabalho, alocação de produtivos, medição diária de produção, controle de cronogramas e redução de custos operacionais.',
  },
] as const;

export const TOOLS = [
  { name: 'Audatex', level: 'Avançado' },
  { name: 'CRM e Indicadores CSI', level: 'Gestão de oficina e pós-serviço' },
  { name: 'Word e PowerPoint', level: 'Avançado' },
  { name: 'Excel', level: 'Intermediário' },
] as const;

export const EDUCATION: EducationItem[] = [
  {
    type: 'Pós-graduação',
    course: 'Gestão de Pessoas e Negócios',
    institution: 'FASB',
    period: 'Mai 2011 – Dez 2012',
  },
  {
    type: 'Pós-graduação',
    course: 'Logística Empresarial',
    institution: 'UNIME',
    period: 'Mai 2011 – Dez 2012',
  },
  {
    type: 'Graduação',
    course: 'Bacharelado em Administração de Empresas',
    institution: 'UNIME',
    period: 'Fev 2006 – Jun 2010',
  },
  {
    type: 'Especialização / Gestão',
    course: 'Gestão de Seguros',
    institution: 'UNIFACS · Salvador–BA',
    period: 'Mar 2002 – Fev 2003',
  },
  {
    type: 'Técnico',
    course: 'Técnico em Contabilidade',
    institution: 'Escola Técnica M.A · Teixeira de Freitas',
    period: '1990 – 1993',
  },
];

export const COURSES: CourseItem[] = [
  {
    name: 'Inspetor de Dutos e END',
    institution: 'W.E Inspeções',
    category: 'pericia',
  },
  {
    name: 'Técnicas de Perícia I, II e III',
    institution: 'CESVI Brasil',
    category: 'pericia',
  },
  {
    name: 'Mecânica e Eletrônica Veicular',
    institution: 'SENAI · Salvador',
    category: 'pericia',
  },
  {
    name: 'Consultor Técnico — Volkswagen',
    institution: 'Volkswagen do Brasil',
    category: 'montadoras',
  },
  {
    name: 'Consultor Técnico — GM',
    institution: 'GM do Brasil',
    category: 'montadoras',
  },
  {
    name: 'Técnico em Telecomunicações',
    institution: 'Col. Polivalente de Brasília',
    category: 'gestao',
  },
  {
    name: 'Eletrotécnico',
    institution: 'Col. Polivalente de Brasília',
    category: 'gestao',
  },
  {
    name: 'Fundamental de Caminhões',
    institution: 'Ford do Brasil · Recife',
    category: 'montadoras',
  },
  {
    name: 'Negociação e Fechamento',
    institution: 'Ford do Brasil · São Paulo',
    category: 'montadoras',
  },
  {
    name: 'Euro 05',
    institution: 'Ford do Brasil · São Paulo',
    category: 'montadoras',
  },
  {
    name: 'Custos Operacionais',
    institution: 'Ford do Brasil · São Paulo',
    category: 'montadoras',
  },
  {
    name: 'Mister Mind Lince — Liderança',
    institution: 'Napoleon Hill · 2019',
    category: 'gestao',
  },
  {
    name: 'Sistemas e Padrões de Qualidade',
    institution: 'FIAT',
    category: 'montadoras',
  },
  {
    name: 'Treinamento Gerencial',
    institution: 'Formação Continuada',
    category: 'gestao',
  },
];
