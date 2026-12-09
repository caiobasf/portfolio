export const profile = {
  nickname: "CAIOBASF",
  name: "Caio Ferreira",
  fullName: "Caio Bruno Alves Santana Ferreira",
  role: "Desenvolvedor Fullstack",
  location: "Brasil",
  bio: "[BIO] Duas ou três linhas sobre quem você é, o que constrói e o que procura.",
  topics: ["[TEMA 1]", "[TEMA 2]", "[TEMA 3]"],
  now: "[AGORA]",
  email: "caiobasff@gmail.com",
  resumeUrl: "[URL DO CURRÍCULO]",
};

export const hero = {
  lead: "Eu planejo, desenvolvo e publico",
  leadStrong: "softwares que fazem a diferença.",
  primary: { label: "Ver projetos", href: "#projetos" },
  secondary: { label: "Falar comigo", href: "#contato" },
  more: "Conheça mais sobre mim",
};

export const about = {
  titleLight: "Um pouco sobre",
  titleStrong: "quem eu sou",
  facts: { name: "Nome", role: "Função", location: "Local", now: "Agora" },
  topics: "posso falar sobre",
};

export const notFoundPage = {
  eyebrow: "erro 404",
  title: "Página não encontrada",
  titleLight: "Essa página não existe",
  titleStrong: "ou mudou de lugar.",
  description: "O endereço que você abriu não leva a lugar nenhum. O portfólio inteiro está na página inicial.",
  back: "Voltar para o início",
};

export const search = {
  trigger: "Pesquisar",
  label: "Pesquisar no site",
  placeholder: "Busque por projeto, empresa, tecnologia…",
  sections: "Ir para a seção",
  empty: "Nada encontrado para",
  emptyHint: "Tente outra palavra, como Next.js, THE LED, PostgreSQL ou CS50.",
  close: "Fechar pesquisa",
  hints: { navigate: "navegar", open: "abrir", close: "fechar" },
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Carreira", href: "/#carreira" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Estudos", href: "/#estudos" },
  { label: "Contato", href: "/#contato" },
];

export type SocialKey = "github" | "linkedin" | "gmail" | "instagram";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/caiobasf" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/caiobasf/" },
  { key: "gmail", label: "Gmail", href: `mailto:${profile.email}` },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/caiobasf/" },
];

export const contact = {
  eyebrow: "contato",
  titleLight: "Quer conversar comigo?",
  titleStrong: "Me chame por onde preferir.",
  channels: [
    { key: "github", label: "github", value: "@caiobasf", action: "Abrir perfil" },
    { key: "linkedin", label: "linkedin", value: "/in/caiobasf", action: "Conectar" },
    { key: "gmail", label: "gmail", value: profile.email, action: "Enviar e-mail" },
    { key: "instagram", label: "instagram", value: "@caiobasf", action: "Seguir" },
  ] satisfies { key: SocialKey; label: string; value: string; action: string }[],
  copy: "Copiar",
  copied: "Copiado ✓",
};

export const greetings = [
  "Olá",
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "Hallo",
  "こんにちは",
  "안녕하세요",
  "你好",
  "Привет",
  "नमस्ते",
  "Bem-vindo",
];

export type CareerSection = {
  title?: string;
  items: string[];
};

export type CareerItem = {
  company: string;
  role: string;
  period: string;
  logo: string | null;
  photos: [string, string] | null;
  summary: string[];
  sections: CareerSection[];
};

const ledPlatform =
  "Arquitetei e desenvolvi uma plataforma web escalável (Next.js, TypeScript, PostgreSQL) para diversos setores internos, incluindo Financeiro, Departamento Pessoal, RH e Comercial.";
const ledOnboarding =
  "Automatizei a admissão e o desligamento de colaboradores com webhooks da Sólides e Microsoft Graph, criando ou bloqueando e-mails e atribuindo ou removendo licenças.";
const ledPayroll =
  "Automatizei o processamento e envio mensal da folha de pagamento para 350+ colaboradores via Microsoft Graph, reduzindo o tempo de trabalho de 6 horas para 10 minutos.";
const ledPipeline =
  "Implementei um pipeline de CI/CD com validação antes do deploy, evitando 50+ quedas da aplicação por falhas de build, e criei workflows com agentes e MCPs no Claude Code para agilizar o desenvolvimento.";
const concentrixIntegration =
  "Integrei uma planilha Excel na nuvem à ferramenta de análise de atendimento iX Hello, reduzindo o tempo de análise de 30 para 5 minutos por ligação.";
const concentrixSpreadsheets =
  "Estruturei e automatizei planilhas em Excel com fórmulas avançadas (PROCV), validação de dados e recursos visuais, facilitando a análise de informações e a tomada de decisões.";
const concentrixPresentations =
  "Desenvolvi apresentações executivas em PowerPoint com foco em clareza e hierarquia visual, seguindo as diretrizes de comunicação da empresa.";
const concentrixCommunication =
  "Criei um projeto de comunicação em uma plataforma interna, divulgando novidades da empresa e do mercado, além de relatos de colaboradores, para todo o setor de Operações.";

export const career: CareerItem[] = [
  {
    company: "THE LED",
    role: "Jovem Aprendiz TI",
    period: "MAI 2026",
    logo: "/logos/theled.png",
    photos: ["/fotos/theled-1.webp", "/fotos/theled-2.webp"],
    summary: [ledPlatform, ledPayroll, ledOnboarding, ledPipeline],
    sections: [
      {
        title: "Desenvolvimento",
        items: [
          ledPlatform,
          "Desenvolvi a gestão de licenças (Adobe, AutoCAD, Vivo) e de ativos, integrada a Microsoft Graph, Deskmanager, RD Station e DocuSign, com atualização em tempo real e termo de responsabilidade por equipamento. Identifiquei mais de 100 licenças ociosas, economizando cerca de R$ 5.000 por mês.",
          ledOnboarding,
          ledPayroll,
          "Desenvolvi uma PWA de registro de ponto com validação por geolocalização do local onde o colaborador está alocado.",
          "Criei um painel de auditoria com IA (API DeepSeek) para detectar oscilações e requisições anômalas.",
          ledPipeline,
        ],
      },
      {
        title: "Suporte de TI",
        items: [
          "Auxiliei na formatação, configuração, limpeza e manutenção de notebooks e desktops corporativos (Windows, Linux e macOS).",
          "Realizei atendimento Help Desk N1 e N2, presencial e remoto, investigando e solucionando problemas de hardware, software, rede e acessos dos colaboradores.",
          "Prestei suporte ao Microsoft 365, resolvendo falhas de e-mail, Teams e OneDrive, redefinindo senhas e ajustando permissões de usuários.",
          "Diagnostiquei problemas de infraestrutura envolvendo conexão, VPN, Wi-Fi e impressoras, escalando os casos mais complexos.",
          "Solucionei erros em sistemas corporativos, instalei programas e configurei licenças.",
          "Registrei e acompanhei chamados no Deskmanager até a solução.",
        ],
      },
    ],
  },
  {
    company: "Concentrix",
    role: "Jovem Aprendiz Operações",
    period: "NOV 2025 — MAI 2026",
    logo: "/logos/concentrix.png",
    photos: null,
    summary: [concentrixIntegration, concentrixSpreadsheets, concentrixPresentations, concentrixCommunication],
    sections: [
      {
        items: [
          concentrixIntegration,
          concentrixSpreadsheets,
          concentrixPresentations,
          concentrixCommunication,
        ],
      },
    ],
  },
];

export const careerPage = {
  eyebrow: "carreira",
  title: "Por onde passei",
  resume: "Baixar currículo (PDF)",
  seeFull: "Veja toda minha experiência",
  seeLess: "Mostrar só o resumo",
};

export type Roadmap = {
  name: string;
  status: string;
  note: string;
};

export const studies = {
  title: "Como estou estudando",
  main: {
    institution: "Harvard",
    name: "CS50",
    course: "Introdução à Ciência da Computação",
    href: "https://cs50.harvard.edu/x/",
    status: "Em andamento",
    totalModules: 11,
    completedModules: 0,
    currentModule: "Módulo 1 · Scratch",
    certificate: "O certificado verificável entra aqui quando eu concluir.",
  },
  roadmaps: [
    { name: "Backend", status: "[STATUS]", note: "[Onde estou e o que vem a seguir.]" },
    { name: "[NOME DO ROADMAP]", status: "[STATUS]", note: "[Onde estou e o que vem a seguir.]" },
  ] satisfies Roadmap[],
};

export type Project = {
  name: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  images: string[];
  href: string | null;
  status: string | null;
};

export const projects: Project[] = [
  {
    name: "THE LED AI",
    category: "Plataforma web",
    period: "MAI 2026 — PRESENTE",
    summary:
      "Plataforma web com controle de acesso para RH, Contas, TI e Técnicos de Campo. Automatiza a folha de 350+ colaboradores (de 6 horas para 10 minutos), identificou mais de 100 licenças ociosas (cerca de R$ 5.000 por mês) e tem um painel de auditoria com IA.",
    highlights: [
      "Arquitetei e desenvolvi uma plataforma web escalável (Next.js, TypeScript, PostgreSQL) com controle de acesso para RH, Contas, TI e Técnicos de Campo, automatizando a gestão de colaboradores, pagamentos, ativos, licenças e processos de desenvolvimento.",
      "Desenvolvi a gestão de licenças (Adobe, AutoCAD, Vivo) e de ativos, integrada a Microsoft Graph, Deskmanager, RD Station e DocuSign. Identifiquei mais de 100 licenças ociosas, economizando cerca de R$ 5.000 por mês.",
      "Automatizei o processamento e envio mensal da folha de pagamento para 350+ colaboradores via Microsoft Graph, reduzindo o tempo de trabalho de 6 horas para 10 minutos.",
      "Criei um painel de auditoria com IA (API DeepSeek) para detectar oscilações e requisições anômalas.",
      "Reforcei a segurança da plataforma: detectei mais de 100 requisições de bots maliciosos e 4 tentativas de invasão por força bruta, com bloqueio por IP, sem nenhuma invasão bem-sucedida.",
    ],
    images: [
      "/projetos/theled-ai-capa.webp",
      "/projetos/theled-ai-detalhe-1.webp",
      "/projetos/theled-ai-detalhe-2.webp",
    ],
    href: "https://theled.ai/",
    status: null,
  },
  {
    name: "MarshallsClub",
    category: "PWA",
    period: "JUL — NOV 2026",
    summary:
      "PWA para Marshalls (comissários de pista) do Brasil e do exterior, acessível pelo navegador, sem depender de loja de aplicativos. Telas no Figma, front-end em Next.js e API com PostgreSQL, com login, cadastro e gestão de equipamentos.",
    highlights: [
      "Concebi e prototipei uma PWA mobile-first para Marshalls (comissários de pista) do Brasil e do exterior, com fluxos para celular e desktop acessíveis pelo navegador, sem depender de loja de aplicativos.",
      "Projetei as telas no Figma e implementei o front-end em Next.js, TypeScript e Tailwind CSS, com fluxos de login, cadastro e gerenciamento de equipamentos em layout responsivo.",
      "Arquitetei a solução com front-end e back-end em repositórios separados, dentro de uma organização no GitHub, e uma API conectada ao PostgreSQL, com migrações (migrations) de banco e testes de build.",
      "Defini o escopo do protótipo a partir de dois objetivos: organizar os fluxos internos de voluntários e aproximar fãs de automobilismo dos bastidores das corridas.",
    ],
    images: [
      "/projetos/marshallsclub-1.webp",
      "/projetos/marshallsclub-2.webp",
      "/projetos/marshallsclub-3.webp",
    ],
    href: null,
    status: "Em produção",
  },
  {
    name: "Libralizei",
    category: "Plataforma web",
    period: "JAN — DEZ 2025",
    summary:
      "Plataforma web full stack feita em equipe de 4 pessoas, com autenticação e banco PostgreSQL com SQL sem ORM. Integra o MediaPipe a um pipeline em tempo real pela câmera, com 75% de precisão no reconhecimento de sinais, e foi testada com mais de 100 usuários.",
    highlights: [
      "Desenvolvi, em equipe de 4 pessoas, a plataforma web full stack, incluindo autenticação e login, e defini a arquitetura e a modelagem do banco PostgreSQL, com consultas SQL sem ORM.",
      "Treinei a rede neural de reconhecimento de sinais e integrei o MediaPipe a um pipeline em tempo real pela câmera, alcançando 75% de precisão no reconhecimento de palavras escolhidas e letras do alfabeto.",
      "Realizei testes presenciais com mais de 100 usuários e coletei 10 feedbacks online.",
      "Recebi o feedback de um usuário que, pela primeira vez, conseguiu soletrar o próprio nome para a mãe, que tem deficiência auditiva.",
    ],
    images: [
      "/projetos/libralizei-1.webp",
      "/projetos/libralizei-2.webp",
      "/projetos/libralizei-3.webp",
    ],
    href: null,
    status: "Em produção",
  },
  {
    name: "Oracle Discovery Data",
    category: "Análise de dados",
    period: "SET 2024",
    summary:
      "Análise de mais de 1.000 dados reais coletados pela Oracle para uma pesquisa sobre o ODS 3 (Saúde e Bem-Estar), com dashboards interativos em BI. Apresentei também um protótipo de realidade aumentada para líderes da Oracle e para o presidente da Oracle no Brasil.",
    highlights: [
      "Desenvolvi a análise de mais de 1.000 dados reais coletados pela Oracle, integrando Python ao Oracle Analytics Cloud (OAC) para estruturar os indicadores de uma pesquisa sobre o ODS 3 (Saúde e Bem-Estar).",
      "Dei suporte à apresentação dos dados por meio de dashboards interativos no OAC, traduzindo a análise em indicadores de Business Intelligence (BI) para a equipe e a liderança.",
      "Apresentei, para líderes da Oracle e para o presidente da Oracle no Brasil, o protótipo de uma solução de realidade aumentada para exercícios físicos, recebendo elogios e a perspectiva de um possível novo negócio para o grupo.",
    ],
    images: [
      "/projetos/oracle-discovery-data-1.webp",
      "/projetos/oracle-discovery-data-2.webp",
      "/projetos/oracle-discovery-data-3.webp",
    ],
    href: "https://www.oraclefoundation.org/",
    status: null,
  },
];

export type ChatIntent = {
  id: string;
  suggestion?: string;
  keywords: string[];
  answer: string;
  link?: { label: string; href: string };
};

const chatIntents: ChatIntent[] = [
  {
    id: "quem",
    suggestion: "Quem é você?",
    keywords: ["quem", "sobre", "apresenta", "bio", "nome", "idade"],
    answer: `Sou ${profile.name}, ${profile.role.toLowerCase()} no ${profile.location}. ${profile.bio}`,
    link: { label: "Ver sobre mim", href: "/#sobre" },
  },
  {
    id: "carreira",
    suggestion: "Onde você trabalhou?",
    keywords: ["trabalh", "empresa", "carreira", "emprego", "experiencia", "cargo"],
    answer: "Passei por algumas empresas — está tudo na seção de carreira da página inicial.",
    link: { label: "Ver carreira", href: "/#carreira" },
  },
  {
    id: "projetos",
    suggestion: "Quais projetos você fez?",
    keywords: ["projeto", "portfolio", "fez", "construiu", "app", "site"],
    answer: "Tenho alguns projetos pessoais e profissionais. Dá uma olhada na seção de projetos.",
    link: { label: "Ver projetos", href: "/#projetos" },
  },
  {
    id: "stack",
    suggestion: "Qual sua stack?",
    keywords: ["stack", "tecnologia", "linguagem", "ferramenta", "react", "next", "typescript"],
    answer: "[STACK] Liste aqui suas principais tecnologias.",
  },
  {
    id: "contato",
    suggestion: "Como falo com você?",
    keywords: ["contato", "email", "falo", "falar", "contrat", "vaga", "linkedin", "instagram"],
    answer: `O jeito mais rápido é por e-mail (${profile.email}) ou pelo LinkedIn — os dois estão no dock aqui embaixo.`,
    link: { label: "Mandar e-mail", href: `mailto:${profile.email}` },
  },
  {
    id: "oi",
    keywords: ["oi", "ola", "eai", "hey", "hello", "bom dia", "boa tarde", "boa noite"],
    answer: "Oi! Tudo bem? Pode perguntar sobre carreira, projetos, stack ou contato.",
  },
  {
    id: "obrigado",
    keywords: ["obrigad", "valeu", "thanks", "vlw"],
    answer: "Imagina! Se quiser conversar de verdade, me chama no e-mail. 👋",
  },
];

export const chat = {
  greeting:
    "Oi! Eu sou a versão de bolso do Caio. Pergunte algo simples sobre mim — ou escolha uma das sugestões.",
  intents: chatIntents,
  fallback:
    "Ainda não sei responder isso — sou só um chat com respostas prontas. Tente uma das sugestões abaixo.",
};
