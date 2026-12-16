/**
 * Arquivo central de configuração do portfólio.
 *
 * Tudo que aparece no site (nome, bio, projetos, links, experiência, stack,
 * certificações, redes sociais, SEO...) é definido aqui.
 * Para atualizar o conteúdo do portfólio, edite apenas este arquivo — não é
 * necessário tocar nos componentes em `src/components/portfolio`.
 */

/** Qual tela ilustrativa desenhar no card quando o projeto ainda não tem print */
export type MockKind = "epro" | "plantao" | "farmacia" | "monitor";

export type FeaturedProject = {
  /** Etiqueta curta acima do título (setor ou área) */
  area: string;
  title: string;
  /** Uma frase: o problema que o sistema resolve */
  problem: string;
  /** O que foi construído, em 2 a 3 itens */
  built: string[];
  /** Decisões técnicas e trade-offs (o que um revisor de código quer ver) */
  decisions: string[];
  /** Resultado / fato concreto */
  outcome: string;
  tech: string[];
  github?: string;
  live?: string;
  /**
   * Caminho de um print real do sistema dentro de /public
   * (ex: "/projects/epro.webp"). Enquanto estiver vazio, o card mostra
   * uma tela ilustrativa desenhada em código (ver ProjectMock.tsx).
   * Use dados fictícios ou borrados nos prints.
   */
  image?: string;
  mock: MockKind;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  /** Mostra o selo "coautoria" quando o sistema foi feito em parceria */
  coauthor?: boolean;
};

export type ExperienceRole = {
  role: string;
  period: string;
};

export type ExperienceItem = {
  company: string;
  roles: ExperienceRole[];
  bullets: string[];
};

export type StackGroup = {
  title: string;
  /** Nomes que existem no mapa de ícones de Stack.tsx (ou caem no ícone genérico) */
  items: string[];
};

export type StatItem = {
  label: string;
  value: number;
  suffix?: string;
};

export type Credential = {
  title: string;
  caption: string;
};

const gh = (repo: string) => `https://github.com/ernestocosta/${repo}`;

export const profile = {
  /** Identidade */
  firstName: "Ernesto",
  lastName: "Costa",
  /** Nome usado em lugares compactos: navbar, footer, copyright */
  fullName: "Ernesto Costa",
  /** Nome legal completo — usado em SEO, metadados e na seção "Sobre" */
  legalName: "Ernesto Bertoldo Brito Costa",
  initials: "EC",
  role: "Full Stack Developer",
  subRole: "Engenheiro da Computação",
  avatarAlt: "Ernesto Bertoldo Brito Costa, Full Stack Developer",

  /** Hero */
  hero: {
    eyebrow: "Full Stack Developer · React · Node.js · FastAPI",
    titleLead: "Sistemas hospitalares,",
    titleAccent: "do banco ao deploy.",
    lead: "Projeto e entrego sistemas web de ponta a ponta para o Hospital Beneficente Portuguesa do Pará: APIs em Node.js e FastAPI, interfaces em React e TypeScript, integrações com o Oracle Soul MV e entrega contínua com Docker e GitLab CI.",
    facts: [
      { value: "15", label: "sistemas do HBP com código público" },
      { value: "9", label: "integrados ao Oracle Soul MV" },
      { value: "2 anos", label: "de desenvolvimento no HBP" },
    ],
  },

  /** SEO / metadados (replicar em index.html) */
  seo: {
    title: "Ernesto Costa — Full Stack Developer | Sistemas hospitalares do banco ao deploy",
    description:
      "Portfólio de Ernesto Bertoldo Brito Costa, Full Stack Developer: sistemas web em React, TypeScript, Node.js e FastAPI integrados ao Oracle Soul MV, com entrega contínua em Docker e GitLab CI.",
    ogTitle: "Ernesto Costa — Full Stack Developer",
    ogDescription:
      "Sistemas hospitalares integrados ao Oracle Soul MV, do banco ao deploy em Docker.",
    themeColor: "#0F172A",
  },

  /** Redes sociais e contato — altere aqui para atualizar em todo o site */
  social: {
    email: "costaernesto710@gmail.com",
    github: "https://github.com/ernestocosta",
    githubUsername: "ernestocosta",
    /** Deixe vazio ("") enquanto não tiver o link — o site mostra "Em breve" automaticamente */
    linkedin: "https://www.linkedin.com/in/ernestobritocosta/",
    whatsapp: "+55 91 99180-0935",
  },

  /** Links da navbar (precisam corresponder aos `id` das seções) */
  navLinks: [
    { id: "hero", label: "Início" },
    { id: "projects", label: "Projetos" },
    { id: "about", label: "Sobre" },
    { id: "stack", label: "Stack" },
    { id: "experience", label: "Experiência" },
    { id: "contact", label: "Contato" },
  ],

  /** Seção "Sobre" */
  about: {
    kicker: "Sobre mim",
    title: "Engenheiro da Computação que gosta de ver o sistema rodando.",
    bio: [
      "Sou Ernesto Costa, desenvolvedor full stack e Engenheiro da Computação pela CESUPA. Gosto de pegar um problema real de um setor do hospital e entregar o sistema inteiro: modelagem dos dados, API, interface e deploy.",
      "No dia a dia uso React e TypeScript no front, Node.js e FastAPI no back e PostgreSQL como banco, com integrações só de leitura ao Oracle do Soul MV. A entrega também é minha: imagens Docker, Nginx e pipelines no GitLab CI.",
      "Estou terminando a pós em Full Stack Development na FIAP. Fiquei em 2º lugar no Amazon Hacking e fui destaque técnico pelo Clube de Engenharia do Estado do Pará.",
    ],
    stats: [
      { label: "sistemas do HBP com código público", value: 15 },
      { label: "integrados ao Oracle Soul MV", value: 9 },
      { label: "anos desenvolvendo no HBP", value: 2 },
      { label: "lugar no Amazon Hacking", value: 2, suffix: "º" },
    ] as StatItem[],
  },

  /** Seção "Stack" */
  stack: [
    {
      title: "Front-end",
      items: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS", "Angular"],
    },
    {
      title: "Back-end",
      items: ["Node.js", "Express", "Python", "FastAPI", "Prisma", "WebSocket"],
    },
    {
      title: "Dados e integrações",
      items: [
        "Oracle (Soul MV)",
        "PostgreSQL",
        "SQL Server (TOTVS RM)",
        "Knex",
        "LDAP / AD",
        "WhatsApp",
      ],
    },
    {
      title: "Entrega",
      items: ["Docker", "Nginx", "GitLab CI/CD", "Linux"],
    },
  ] as StackGroup[],

  /**
   * Projetos em destaque (cases). Para trocar a tela ilustrativa por um
   * print real, salve a imagem em /public/projects e preencha `image`.
   */
  featured: [
    {
      area: "Oncologia",
      title: "ePRO — reações adversas pós-quimioterapia",
      problem:
        "Depois da quimioterapia o paciente vai para casa, e uma reação grave só chegava à equipe quando ele voltava ao hospital.",
      built: [
        "A API lê a agenda de quimioterapia no Soul MV a cada 15 minutos e agenda um envio pelo WhatsApp 48 horas depois da sessão",
        "O paciente responde o questionário no celular, sem login, e cada resposta é classificada em verde, amarelo ou vermelho",
        "Alertas vermelhos chegam na hora para a enfermagem; nenhuma mensagem leva nome, CPF ou diagnóstico",
      ],
      decisions: [
        "Integração só de leitura: a API consulta a agenda do Soul MV a cada 15 minutos em vez de alterar o ERP",
        "Nenhum dado sensível sai pelo WhatsApp: a mensagem leva só o link do questionário, que abre sem login",
        "A regra de risco fica no back-end, então o alerta vermelho chega à enfermagem no momento da resposta",
      ],
      outcome: "Em piloto na Oncologia do HBP, aberto como aba dentro do Sistema de Oncologia.",
      tech: ["TanStack Start", "Node.js", "PostgreSQL", "WhatsApp", "Oracle"],
      github: gh("bp-epro-oncologia"),
      mock: "epro",
    },
    {
      area: "Enfermagem",
      title: "Passagem de plantão integrada ao prontuário",
      problem:
        "A passagem de plantão era feita em papel, no formulário FOR_GEF.02, copiando à mão dados que já estavam no prontuário.",
      built: [
        "Ao abrir a unidade, os pacientes internados vêm do Soul MV; o login usa o usuário e o cargo cadastrados no MV",
        "Dieta, pele, dispositivos, riscos e NEWS chegam preenchidos a partir da SBAR e da prescrição, e a enfermeira confirma",
        "Uma passagem por paciente por dia, com histórico e registro de quem alterou cada campo",
      ],
      decisions: [
        "Login com o usuário e o cargo do Soul MV, sem uma base de usuários paralela para manter",
        "O sistema sugere os dados da SBAR e da prescrição, mas quem confirma é a enfermeira",
        "Uma passagem por paciente por dia, garantida pela regra de negócio, com histórico campo a campo",
      ],
      outcome: "O formulário oficial da enfermagem virou digital, com auditoria de cada alteração.",
      tech: ["React", "Node.js", "Prisma", "PostgreSQL", "Oracle"],
      github: gh("hbp-passagem-plantao"),
      mock: "plantao",
    },
    {
      area: "Farmácia",
      title: "Controle de antimicrobianos",
      problem:
        "O controle de antibióticos ficava numa planilha compartilhada, digitada à mão, com dados duplicados e sem saber quem mudou o quê.",
      built: [
        "O farmacêutico digita o atendimento e o sistema traz paciente, convênio e leito do Soul MV",
        "Dispensação por setor e relatórios por período exportados em PDF e Excel",
        "Perfis de acesso, auditoria por registro e backup diário do banco",
      ],
      decisions: [
        "Paciente, convênio e leito vêm do Soul MV na hora da digitação, o que elimina a cópia manual e a duplicidade",
        "Permissões por perfil e auditoria por registro: dá para saber quem mudou cada dado",
        "Relatórios por período em PDF e Excel no lugar da planilha compartilhada",
      ],
      outcome: "A planilha manual saiu de cena e o fechamento mensal virou um relatório filtrado.",
      tech: ["React", "Node.js", "Express", "PostgreSQL", "Oracle"],
      github: gh("hbp-farmacia"),
      mock: "farmacia",
    },
    {
      area: "Plataforma interna",
      title: "HBPLab Monitor — observabilidade dos containers",
      problem:
        "O servidor de aplicações roda cerca de 50 containers em 2 núcleos e menos de 2 GB de RAM; achar o sistema que travava tudo exigia SSH e comando por comando.",
      built: [
        "CPU, RAM, swap e disco do host, e CPU e memória de cada container em tempo real",
        "Histórico por serviço a cada 30 segundos e diagnóstico de containers parados por falta de memória",
        "Reinício de serviço e terminal no navegador, protegidos por token validado no back-end",
      ],
      decisions: [
        "Métricas por container a cada 30 segundos, com histórico por serviço para comparar antes e depois de um deploy",
        "Atualização em tempo real por WebSocket, sem recarregar a página",
        "Ações sensíveis (reinício e terminal) protegidas por token validado no back-end",
      ],
      outcome:
        "Um painel só mostra qual sistema está pesando no servidor e permite agir sem abrir SSH.",
      tech: ["TanStack Start", "Express", "Prisma", "WebSocket", "Docker"],
      github: gh("hbplab-monitor"),
      mock: "monitor",
    },
  ] as FeaturedProject[],

  /** Demais projetos (lista compacta) */
  projects: [
    {
      title: "Sistema de Oncologia",
      description: "Pacientes, tratamentos, agenda e eventos adversos da Oncologia.",
      tech: ["React", "Node.js", "Knex", "Oracle"],
      github: gh("hbp-sistema-oncologia"),
    },
    {
      title: "PRISM III",
      description:
        "Escore de mortalidade da UTI Pediátrica calculado dentro do prontuário (Soul MV).",
      tech: ["React", "Node.js", "Oracle"],
      github: gh("hbp-prism-iii"),
    },
    {
      title: "Portal Corporativo",
      description: "Catálogo dos sistemas do hospital sincronizado com o Nginx e o DNS.",
      tech: ["React", "Node.js", "PostgreSQL", "Nginx"],
      github: gh("hbp-portal"),
    },
    {
      title: "Inventário de TI",
      description: "Patrimônio de TI com GLPI, Active Directory, SNMP e mapa da rede.",
      tech: ["React", "Node.js", "Prisma", "SNMP"],
      github: gh("hbp-patrimonio-ti"),
    },
    {
      title: "Central de Abastecimento Farmacêutico",
      description: "Indicadores da CAF lidos do Soul MV, com permissões por módulo.",
      tech: ["React", "Node.js", "Prisma", "Oracle"],
      github: gh("hbp-caf"),
    },
    {
      title: "Escala de Consultórios",
      description: "Escala, uso e faturamento dos consultórios médicos.",
      tech: ["TanStack Start", "PostgreSQL", "Oracle"],
      github: gh("hbp-escala-medica"),
    },
    {
      title: "Intranet",
      description:
        "Documentos por perfil, CMS, escala e comissões hospitalares, com login pelo AD.",
      tech: ["React", "Express", "PostgreSQL", "LDAP"],
      github: gh("hbp-intranet"),
    },
    {
      title: "Ramal Fácil",
      description: "Lista telefônica interna com consulta pública e gestão pelo Active Directory.",
      tech: ["TanStack Start", "PostgreSQL", "LDAP"],
      github: gh("hbp-ramal"),
    },
    {
      title: "BP Data Studio",
      description:
        "Plataforma de indicadores no estilo Power BI, com alertas por e-mail e WhatsApp.",
      tech: ["FastAPI", "React", "PostgreSQL", "Oracle"],
      github: gh("hbp-data-studio"),
      coauthor: true,
    },
    {
      title: "Orçamentos Cirúrgicos",
      description: "Orçamentos, devoluções, CME e check-ups com fluxo de aprovação por perfil.",
      tech: ["React", "Express", "Knex", "Oracle"],
      github: gh("hbp-orcamento"),
      coauthor: true,
    },
    {
      title: "OPME Gestão",
      description: "Estoque de OPME sincronizado com o Soul MV: lotes, rastreabilidade e alertas.",
      tech: ["FastAPI", "React", "PostgreSQL"],
      github: gh("hbp-opme-gestao"),
      coauthor: true,
    },
    {
      title: "WZ-Risk API (TCC)",
      description: "Priorização de vulnerabilidades (CVEs) coletadas pelo SIEM Wazuh.",
      tech: ["Python", "FastAPI", "Wazuh"],
      github: gh("-WZ-Risk-API"),
    },
  ] as Project[],

  /** Seção "Experiência" */
  experience: [
    {
      company: "Hospital Beneficente Portuguesa do Pará",
      roles: [
        { role: "Full Stack Developer", period: "Set/2026 – Atual" },
        { role: "Analista de Sistemas", period: "Fev/2026 – Set/2026" },
      ],
      bullets: [
        "Responsável, do requisito ao deploy, por mais de 10 sistemas em produção: farmácia, oncologia, enfermagem, patrimônio, portal corporativo e ramais",
        "Integrações só de leitura com o Oracle Soul MV (prontuário, faturamento e estoque), com login pelos usuários do próprio MV",
        "ePRO da Oncologia: envio automático de questionários pelo WhatsApp depois da quimioterapia, com classificação de risco e alertas",
        "API em FastAPI para emitir NFS-e entre o Soul MV e a SEFIN Belém (padrão ABRASF 2.03)",
        "Pipelines de CI/CD no GitLab com runners próprios e deploy em containers Docker atrás de Nginx",
        "Painel de observabilidade dos containers em tempo real, usado para achar gargalos de memória",
      ],
    },
    {
      company: "Hospital Beneficente Portuguesa do Pará",
      roles: [{ role: "Desenvolvedor Back-end (Estágio)", period: "Nov/2024 – Dez/2025" }],
      bullets: [
        "Consultas SQL no Oracle do Soul MV para os relatórios dos setores",
        "Integração de dados entre o MV e outros sistemas do hospital",
        "Automação de rotinas que tiraram etapas manuais dos processos",
      ],
    },
    {
      company: "CTIC — CESUPA",
      roles: [{ role: "Estagiário de Tecnologia da Informação", period: "Nov/2023 – Out/2024" }],
      bullets: [
        "Base em redes e infraestrutura (CCNA) que hoje uso para cuidar do deploy dos meus próprios sistemas",
      ],
    },
    {
      company: "Escritório de Engenharia — CESUPA",
      roles: [
        { role: "Estágio em Automação e Manutenção de Hardware", period: "Jan/2021 – Nov/2023" },
      ],
      bullets: ["Automação e eletrônica: montagem e testes de circuitos em projetos educacionais"],
    },
  ] as ExperienceItem[],

  /** Seção "Formação, Certificações & Conquistas" */
  credentials: [
    { title: "Bacharelado em Engenharia da Computação", caption: "CESUPA" },
    { title: "Pós-graduação em Full Stack Development", caption: "FIAP · em andamento" },
    { title: "2º lugar — Amazon Hacking", caption: "Hackathon" },
    { title: "Destaque técnico", caption: "Clube de Engenharia do Estado do Pará" },
    { title: "Certificação Cisco CCNAv7", caption: "Redes" },
    { title: "Programa SinapseBio", caption: "Inovação tecnológica" },
    { title: "Presidente do CAENC", caption: "Centro Acadêmico de Eng. da Computação" },
  ] as Credential[],

  /** Seção "Contato" */
  contact: {
    title: "Tem uma vaga full stack no seu time?",
    subtitle:
      "Estou aberto a oportunidades como desenvolvedor full stack pleno, presencial ou híbrido em Belém e Ananindeua, ou remoto. Respondo em até 24h.",
  },

  /** Rodapé */
  footer: {
    tagline: "Full Stack Developer · React, Node.js e FastAPI · Sistemas em produção na saúde",
  },
};

export type Profile = typeof profile;
