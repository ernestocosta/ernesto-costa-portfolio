/**
 * Arquivo central de configuração do portfólio.
 *
 * Tudo que aparece no site (nome, bio, projetos, links, experiência, stack,
 * especialidades, certificações, redes sociais, SEO...) é definido aqui.
 * Para atualizar o conteúdo do portfólio, edite apenas este arquivo — não é
 * necessário tocar nos componentes em `src/components/portfolio`.
 */

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  /** Classe Tailwind do gradiente decorativo do card (ex: "from-blue-500/30 to-cyan-400/20") */
  accent: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type StackGroup = {
  title: string;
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
  tagline:
    "Desenvolvimento Full Stack com infraestrutura própria  do código ao deploy em containers, sempre com foco em performance e escalabilidade.",
  availabilityBadge: "Disponível para novos projetos",
  avatarAlt: "Ernesto Bertoldo Brito Costa, Full Stack Developer",

  /** Frases que aparecem no efeito de "digitação" do Hero */
  typingRoles: ["Full Stack Developer", "Node.js Developer", "React Developer", "DevOps & Cloud"],

  /** Selos flutuantes ao lado do avatar no Hero */
  heroBadges: {
    status: "Open to work",
    stack: "React · Node · Docker",
  },

  /** SEO / metadados (usados em index.html) */
  seo: {
    title: "Ernesto Bertoldo Brito Costa — Full Stack Developer | Docker & Cloud",
    description:
      "Portfólio de Ernesto Bertoldo Brito Costa, Desenvolvedor Full Stack com infraestrutura própria em Docker, Linux e PostgreSQL — do código ao deploy.",
    ogTitle: "Ernesto Bertoldo Brito Costa — Full Stack Developer",
    ogDescription:
      "Desenvolvimento Full Stack com infraestrutura própria  do código ao deploy em containers.",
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
    { id: "about", label: "Sobre" },
    { id: "stack", label: "Stack" },
    { id: "projects", label: "Projetos" },
    { id: "experience", label: "Experiência" },
    { id: "github", label: "GitHub" },
    { id: "contact", label: "Contato" },
  ],

  /** Seção "Sobre" */
  about: {
    kicker: "Sobre mim",
    title: "Full Stack, do código à infraestrutura.",
    subtitle:
      "Desenvolvimento completo de sistemas — interface, backend, banco de dados e a infraestrutura que os mantém no ar.",
    bio: [
      "Sou Ernesto Bertoldo Brito Costa, Desenvolvedor Full Stack e Engenheiro da Computação. Gosto de pegar um sistema do zero e levar até produção: a tela que o usuário vê, o banco por trás dela e o servidor que mantém tudo no ar.",
      "Atuo no Hospital Beneficente Portuguesa do Pará, desenvolvendo sistemas corporativos usados no dia a dia do hospital. No front uso React e TypeScript, no back Node.js e PostgreSQL, e cuido da infraestrutura com Docker, Nginx e Linux, monitorando os servidores com Wazuh. Sou formado em Engenharia da Computação pela CESUPA, estou terminando a pós em Full Stack Development pela FIAP e tenho certificação Cisco CCNAv7.",
      "Fui reconhecido pelo Clube de Engenharia do Estado do Pará, fiquei em 2º lugar no Amazon Hacking e participei do programa SinapseBio. A saúde é onde mais aplico essa experiência hoje, mas o mesmo tipo de sistema  robusto, com infraestrutura própria  serve pra qualquer negócio que leve tecnologia a sério.",
    ],
    stats: [
      { label: "Sistemas em Produção", value: 10, suffix: "+" },
      { label: "Tecnologias Dominadas", value: 15, suffix: "+" },
      { label: "Usuários Impactados", value: 1000, suffix: "+" },
      { label: "Certificações & Reconhecimentos", value: 4, suffix: "+" },
    ] as StatItem[],
  },

  /** Seção "Stack tecnológica" */
  stack: [
    { title: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind"] },
    { title: "Backend", items: ["Node.js", "Express", "PostgreSQL", "REST API"] },
    { title: "Infraestrutura", items: ["Docker", "Linux", "Nginx", "GitHub"] },
    { title: "Ferramentas", items: ["Git", "VS Code", "Figma", "Postman"] },
  ] as StackGroup[],

  /** Seção "Projetos" */
  projects: [
    {
      title: "Sistema de Farmácia Hospitalar",
      description: "Controle de antibióticos, insumos, indicadores e dashboards hospitalares.",
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
      github: "https://github.com/ernestocosta/farmacia-hospitalar",
      accent: "from-blue-500/30 to-cyan-400/20",
    },
    {
      title: "Sistema de Oncologia",
      description: "Gerenciamento de protocolos e acompanhamento de pacientes oncológicos.",
      tech: ["React", "Node.js", "PostgreSQL"],
      github: "https://github.com/ernestocosta/Sistema-oncologico", // TODO: substituir pelo link real
      accent: "from-violet-500/30 to-fuchsia-400/20",
    },
    {
      title: "Portal Corporativo",
      description: "Portal centralizado para acesso aos sistemas institucionais da empresa.",
      tech: ["React", "PostgreSQL", "Docker", "Nginx"],
      github: "https://github.com/ernestocosta/portal-intranet-corporativo", // TODO: substituir pelo link real
      accent: "from-indigo-500/30 to-blue-400/20",
    },
    {
      title: "Sistema de Rastreamento Patrimonial",
      description: "Rastreamento de equipamentos, movimentações e histórico completo de ativos.",
      tech: ["React", "Node.js", "PostgreSQL", "Docker"],
      github: "https://github.com/ernestocosta/patrimonio-ti", // TODO: substituir pelo link real
      accent: "from-emerald-500/30 to-teal-400/20",
    },
    {
      title: "Gestão de Orçamentos Hospitalares",
      description:
        "Sistema completo de controle de orçamentos cirúrgicos, devoluções e check-ups, com fluxo de aprovação por perfis e criptografia de valores sensíveis.",
      tech: ["React", "Node.js", "PostgreSQL", "Recharts"],
      github: "https://github.com/ernestocosta/gestao-orcamentos-hospitalares", // TODO: substituir pelo link real
      accent: "from-amber-500/30 to-orange-400/20",
    },
    {
      title: "Plataforma de Vídeos Corporativos",
      description: "Portal de vídeos e treinamentos com upload, categorização, comentários e painel administrativo.",
      tech: ["Docker", "Linux", "Node.js", "PostgreSQL"],
      github: "https://github.com/ernestocosta/corporate-video-hub", // TODO: substituir pelo link real
      accent: "from-rose-500/30 to-red-400/20",
    },
    {
      title: "Classificação de Vulnerabilidades com Wazuh (TCC)",
      description:
        "API para processamento, organização e priorização de vulnerabilidades (CVEs) coletadas via SIEM Wazuh, com critérios de severidade e impacto operacional.",
      tech: ["Python", "FastAPI", "Wazuh (SIEM)", "CVE/CVSS"],
      // github: "", // TODO: adicionar link quando o repositório for publicado
      accent: "from-cyan-500/30 to-sky-400/20",
    },
  ] as Project[],

  /** Seção "Experiência" */
  experience: [
    {
      company: "Hospital Beneficente Portuguesa do Pará",
      role: "Analista de TI / Desenvolvedor Full Stack",
      period: "Fev/2026 – Atual",
      bullets: [
        "Desenvolvimento de sistemas corporativos e hospitalares",
        "Infraestrutura e orquestração com Docker e Linux",
        "Monitoramento de servidores e ambientes com Wazuh",
        "Modelagem e administração de bancos de dados PostgreSQL",
        "Dashboards estratégicos e indicadores em tempo real",
        "Integração de sistemas hospitalares (MV / SoulMV)",
        "Administração de servidores Linux e ambientes Nginx",
      ],
    },
    {
      company: "Hospital Beneficente Portuguesa do Pará",
      role: "Desenvolvedor Back-end (Estágio)",
      period: "Nov/2024 – Dez/2025",
      bullets: [
        "Atuação em sistema hospitalar MV, com foco na extração, organização e análise de dados operacionais",
        "Desenvolvimento e manutenção de consultas SQL para relatórios internos",
        "Apoio à integração de dados entre o MV e outros sistemas corporativos",
        "Criação de rotinas automatizadas para otimização de processos",
      ],
    },
    {
      company: "CTIC — CESUPA",
      role: "Estagiário de Tecnologia da Informação",
      period: "Nov/2023 – Out/2024",
      bullets: [
        "Suporte à infraestrutura de TI dos ambientes computacionais",
        "Atendimento e resolução de chamados técnicos de hardware e software",
        "Manutenção, configuração e padronização de equipamentos",
        "Organização e controle de recursos tecnológicos dos setores acadêmicos",
      ],
    },
    {
      company: "Escritório de Engenharia — CESUPA",
      role: "Estágio em Automação e Manutenção de Hardware",
      period: "Jan/2021 – Nov/2023",
      bullets: [
        "Manutenção e suporte a sistemas de automação e equipamentos eletrônicos",
        "Montagem, testes e ajustes de circuitos eletrônicos para projetos educacionais",
        "Suporte técnico em atividades de laboratório e projetos acadêmicos",
      ],
    },
  ] as ExperienceItem[],

  /** Seção "Formação, Certificações & Conquistas" */
  credentials: [
    { title: "Bacharelado em Engenharia da Computação", caption: "CESUPA" },
    { title: "Pós-graduação em Full Stack Development", caption: "FIAP · em andamento" },
    { title: "Certificação Cisco CCNAv7", caption: "Redes & Infraestrutura" },
    { title: "Presidente do CAENC", caption: "Liderança estudantil · Centro Acadêmico de Eng. da Computação" },
    { title: "2º lugar — Amazon Hacking", caption: "Competição de hackathon" },
    { title: "Destaque técnico", caption: "Clube de Engenharia do Estado do Pará" },
    { title: "Programa SinapseBio", caption: "Inovação tecnológica" },
    { title: "Docker & Linux", caption: "Infraestrutura e deploy" },
    { title: "Wazuh", caption: "Monitoramento de infraestrutura" },
    { title: "PostgreSQL", caption: "Administração e performance" },
  ] as Credential[],

  /**
   * Seção "GitHub stats": os números (repositórios, seguidores, stars,
   * linguagens) agora são buscados ao vivo na API pública do GitHub pelo
   * componente GitHubStats.tsx — não há mais dados fixos aqui.
   */

  /** Rodapé */
  footer: {
    tagline: "Full Stack Developer · Docker & Cloud · Engenheiro da Computação",
  },
};

export type Profile = typeof profile;