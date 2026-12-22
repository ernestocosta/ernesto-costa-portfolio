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
    eyebrow: "Ernesto Costa · Full Stack Developer",
    titleLead: "Sistemas hospitalares,",
    titleAccent: "do banco ao deploy.",
    lead: "Desenvolvo os sistemas que o Hospital Beneficente Portuguesa do Pará usa todo dia: integrados ao Oracle Soul MV, empacotados em Docker e publicados nos servidores que eu mesmo administro.",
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
      "Portfólio de Ernesto Bertoldo Brito Costa, Full Stack Developer no Hospital Beneficente Portuguesa do Pará: sistemas em React, Node.js e FastAPI integrados ao Oracle Soul MV, com deploy em Docker.",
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
      "Sou Ernesto Bertoldo Brito Costa, Full Stack Developer e Engenheiro da Computação pela CESUPA. Gosto de pegar um sistema do zero e levar até produção: a tela que o usuário vê, o banco por trás dela e o servidor que mantém tudo no ar.",
      "No HBP escrevo o front em React e TypeScript, o back em Node.js ou FastAPI, leio o prontuário e o faturamento direto do Oracle Soul MV e publico tudo em Docker com Nginx e CI/CD no GitLab. Os servidores são monitorados com Wazuh e com um painel de observabilidade que eu mesmo fiz.",
      "Estou terminando a pós em Full Stack Development na FIAP e tenho certificação Cisco CCNAv7. Fiquei em 2º lugar no Amazon Hacking e fui destaque técnico pelo Clube de Engenharia do Estado do Pará.",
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
    { title: "Dados", items: ["Oracle (Soul MV)", "PostgreSQL", "SQL Server (TOTVS RM)", "Knex"] },
    {
      title: "Infra & DevOps",
      items: ["Docker", "Nginx", "Linux", "GitLab CI/CD", "Wazuh", "Active Directory"],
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
      outcome: "A planilha manual saiu de cena e o fechamento mensal virou um relatório filtrado.",
      tech: ["React", "Node.js", "Express", "PostgreSQL", "Oracle"],
      github: gh("hbp-farmacia"),
      mock: "farmacia",
    },
    {
      area: "Infraestrutura",
      title: "HBPLab Monitor — observabilidade dos servidores",
      problem:
        "O servidor de aplicações roda cerca de 50 containers em 2 núcleos e menos de 2 GB de RAM; achar o sistema que travava tudo exigia SSH e comando por comando.",
      built: [
        "CPU, RAM, swap e disco do host, e CPU e memória de cada container em tempo real",
        "Histórico por serviço a cada 30 segundos e diagnóstico de containers parados por falta de memória",
        "Reinício de serviço e terminal no navegador, protegidos por token validado no back-end",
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
        { role: "Analista de TI", period: "Fev/2026 – Set/2026" },
      ],
      bullets: [
        "Construí e mantenho mais de 10 sistemas em produção: farmácia, oncologia, enfermagem, patrimônio, portal corporativo e ramais",
        "Integração com o Oracle Soul MV (prontuário, faturamento e estoque) só com leitura e login pelos usuários do MV",
        "ePRO da Oncologia: acompanhamento de reações adversas pelo WhatsApp depois da quimioterapia",
        "Portal de NFS-e em equipe (Soul MV e SEFIN Belém, ABRASF 2.03): pipeline de testes e deploy",
        "CI/CD no GitLab com runners próprios e deploy em Docker e Nginx nos servidores do hospital",
        "Monitoramento dos servidores com Wazuh e com um painel próprio de observabilidade dos containers",
      ],
    },
    {
      company: "Hospital Beneficente Portuguesa do Pará",
      roles: [{ role: "Desenvolvedor Back-end (Estágio)", period: "Nov/2024 – Dez/2025" }],
      bullets: [
        "Consultas SQL no Soul MV para relatórios dos setores",
        "Integração de dados entre o MV e outros sistemas do hospital",
        "Rotinas automatizadas que tiraram etapas manuais dos processos",
      ],
    },
    {
      company: "CTIC — CESUPA",
      roles: [{ role: "Estagiário de Tecnologia da Informação", period: "Nov/2023 – Out/2024" }],
      bullets: [
        "Suporte à infraestrutura de TI dos laboratórios e setores acadêmicos",
        "Atendimento de chamados de hardware e software",
        "Configuração e padronização de equipamentos",
      ],
    },
    {
      company: "Escritório de Engenharia — CESUPA",
      roles: [
        { role: "Estágio em Automação e Manutenção de Hardware", period: "Jan/2021 – Nov/2023" },
      ],
      bullets: [
        "Manutenção de sistemas de automação e equipamentos eletrônicos",
        "Montagem e testes de circuitos para projetos educacionais",
      ],
    },
  ] as ExperienceItem[],

  /** Seção "Formação, Certificações & Conquistas" */
  credentials: [
    { title: "Bacharelado em Engenharia da Computação", caption: "CESUPA" },
    { title: "Pós-graduação em Full Stack Development", caption: "FIAP · em andamento" },
    { title: "Certificação Cisco CCNAv7", caption: "Redes & infraestrutura" },
    { title: "2º lugar — Amazon Hacking", caption: "Hackathon" },
    { title: "Destaque técnico", caption: "Clube de Engenharia do Estado do Pará" },
    { title: "Programa SinapseBio", caption: "Inovação tecnológica" },
    { title: "Presidente do CAENC", caption: "Centro Acadêmico de Eng. da Computação" },
  ] as Credential[],

  /** Seção "Contato" */
  contact: {
    title: "Procurando um Full Stack que também cuida do deploy?",
    subtitle: "Aberto a oportunidades e conversas sobre projetos. Respondo em até 24h.",
  },

  /** Rodapé */
  footer: {
    tagline: "Full Stack Developer · Sistemas hospitalares · Engenheiro da Computação",
  },
};

export type Profile = typeof profile;
