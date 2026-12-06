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
  greeting: "Olá, meu nome é",
  name: "Caio",
  lead: "Eu planejo, desenvolvo e publico",
  leadStrong: "softwares que fazem a diferença",
  more: "Conheça mais sobre mim",
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Sobre", href: "/sobre" },
  { label: "Carreira", href: "/#carreira" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Voluntariado", href: "/voluntariado" },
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
  titleStrong: "Me envie uma mensagem!",
  channels: [
    { key: "github", label: "github", value: "@caiobasf", action: "Abrir perfil" },
    { key: "linkedin", label: "linkedin", value: "/in/caiobasf", action: "Conectar" },
    { key: "gmail", label: "gmail", value: profile.email, action: "Enviar e-mail" },
    { key: "instagram", label: "instagram", value: "@caiobasf", action: "Seguir" },
  ] satisfies { key: SocialKey; label: string; value: string; action: string }[],
  copy: "Copiar",
  copied: "Copiado ✓",
  form: {
    name: { label: "Seu nome", placeholder: "Como posso te chamar?" },
    email: { label: "Seu e-mail", placeholder: "voce@email.com" },
    message: { label: "Mensagem", placeholder: "Conta um pouco do que você precisa." },
    submit: "Enviar mensagem",
    sent: "Mensagem enviada",
    missing: "Preencha todos os campos",
    again: "Enviar outra mensagem",
    status: {
      sending: "Enviando a mensagem.",
      sent: "Mensagem enviada.",
      missing: "Não foi possível enviar: preencha todos os campos.",
      error: "Não consegui enviar agora. Tente de novo ou use um dos canais ao lado.",
    },
  },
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
  photos: [string | null, string | null];
  summary: string[];
  sections: CareerSection[];
  stack: string[];
};

const ledPlatform =
  "Arquitetei e desenvolvi uma plataforma web (Next.js, TypeScript, PostgreSQL) com controle de acesso para RH, Contas, TI e Técnicos de Campo, automatizando a gestão de colaboradores, pagamentos, ativos, licenças e processos de desenvolvimento.";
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

export const career: CareerItem[] = [
  {
    company: "THE LED",
    role: "Jovem Aprendiz de TI",
    period: "mai 2026 — atual",
    logo: "/logos/theled.png",
    photos: [null, null],
    summary: [ledPlatform, ledPayroll, ledOnboarding, ledPipeline],
    sections: [
      {
        title: "Desenvolvimento",
        items: [
          ledPlatform,
          "Desenvolvi a gestão de licenças (Adobe, AutoCAD, Vivo) e de ativos, integrada a Microsoft Graph, Deskmanager, RD Station e DocuSign, com atualização em tempo real e termo de responsabilidade por equipamento.",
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
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Microsoft Graph",
      "DocuSign",
      "RD Station",
      "Deskmanager",
      "GitHub Actions",
      "Claude Code",
      "DeepSeek",
    ],
  },
  {
    company: "Concentrix",
    role: "Jovem Aprendiz de Operações",
    period: "fev — mai 2026",
    logo: "/logos/concentrix.png",
    photos: [null, null],
    summary: [concentrixIntegration, concentrixSpreadsheets],
    sections: [
      {
        items: [
          concentrixIntegration,
          concentrixSpreadsheets,
          "Desenvolvi apresentações executivas em PowerPoint com foco em clareza e hierarquia visual, seguindo as diretrizes de comunicação da empresa.",
          "Criei um projeto de comunicação em uma plataforma interna, divulgando novidades da empresa e do mercado, além de relatos de colaboradores, para todo o setor de Operações.",
        ],
      },
    ],
    stack: ["Excel", "PowerPoint", "iX Hello"],
  },
];

export const careerPage = {
  eyebrow: "carreira",
  title: "Por onde passei",
  fullTitle: "Carreira completa",
  fullDescription: "Tudo o que fiz em cada empresa, sem resumo.",
  resume: "Baixar currículo (PDF)",
  about: "o que fiz",
  seeFull: "Ver carreira completa",
};

export type VolunteerItem = {
  organization: string;
  role: string;
  period: string;
  highlights: string[];
};

export const volunteering: VolunteerItem[] = [
  {
    organization: "[ORGANIZAÇÃO]",
    role: "[FUNÇÃO]",
    period: "[ANO] — [ANO]",
    highlights: ["[O que você fez e o que mudou por causa disso.]"],
  },
];

export const volunteeringPage = {
  eyebrow: "voluntariado",
  title: "Trabalho voluntário",
  description: "[CONTEXTO] Uma linha sobre o que move você fora do trabalho.",
};

export type StackItem = { slug: string; name: string };

export type Project = {
  name: string;
  year: string;
  type: string;
  summary: string;
  cover: string | null;
  details: [string | null, string | null];
  stack: StackItem[];
  href: string;
};

export const projects: Project[] = [1, 2, 3, 4].map((n) => ({
  name: `[Nome do projeto ${n}]`,
  year: "[ANO]",
  type: "[TIPO DE PROJETO]",
  summary: "[Duas ou três linhas: o problema, o que você construiu e o resultado.]",
  cover: null,
  details: [null, null],
  stack: [1, 2, 3, 4, 5, 6].map((k) => ({ slug: "[SLUG]", name: `[TECNOLOGIA ${k}]` })),
  href: "[LINK DO PROJETO]",
}));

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
    link: { label: "Ver bio completa", href: "/sobre" },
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
    id: "voluntariado",
    keywords: ["volunt", "ong", "social", "comunidade"],
    answer: "Também faço trabalhos voluntários — estão todos na página de voluntariado.",
    link: { label: "Abrir voluntariado", href: "/voluntariado" },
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

export const terminalBanner = [
  `caiobasf os v0.1 — digite "help" para ver os comandos.`,
  `dica: alguns comandos não aparecem no help. 👀`,
];
