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

export const cookies = {
  rotulo: "Aviso de cookies",
  pergunta: "Posso usar cookies para melhorar a sua experiência?",
  info: "Só coleto o que você digita no formulário de contato (nome, e-mail e mensagem) e guardo a sua escolha de cookies no navegador.",
  aceitar: "Aceitar",
  recusar: "Recusar",
  definicoes: "Definições de cookies",
  aceitos: "Cookies aceitos. Obrigado!",
  recusados: "Cookies descartados. Tudo bem!",
};

export type SecaoPrivacidade = {
  id: string;
  titulo: string;
  paragrafos?: string[];
  lista?: string[];
  itens?: { rotulo: string; texto: string; href?: string }[];
  rotulosEmMono?: boolean;
  fecho?: string[];
  botaoRedefinir?: string;
};

export const privacidade = {
  title: "Privacidade e cookies",
  description:
    "Como este site trata os seus dados, o que diz a LGPD e por que eu só coleto o que você digita no formulário de contato.",
  atualizadoEm: "Atualizado em 7 de dezembro de 2026.",
  secoes: [
    {
      id: "resumo",
      titulo: "Resumo",
      paragrafos: [
        "Este site é um portfólio pessoal. Não tem cadastro, loja nem anúncios, e hoje não usa ferramentas de publicidade ou de análise de audiência.",
        "O único dado pessoal que recebo é o que você mesmo digita no formulário de contato: nome, e-mail e mensagem. Eu uso só para responder a você.",
      ],
    },
    {
      id: "lgpd",
      titulo: "O que é a LGPD",
      paragrafos: [
        "A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, a LGPD) define como pessoas e empresas podem coletar, usar e guardar dados pessoais, inclusive na internet. O objetivo é proteger a liberdade, a privacidade e o livre desenvolvimento da personalidade de cada pessoa.",
        "Dado pessoal é qualquer informação que identifique ou possa identificar uma pessoa, como nome e e-mail. Tratamento é qualquer coisa que se faça com esse dado: coletar, guardar, usar, compartilhar ou apagar.",
      ],
    },
    {
      id: "principios",
      titulo: "Princípios que eu sigo",
      paragrafos: [
        "O art. 6º da LGPD lista princípios que todo tratamento de dados precisa respeitar. Estes são os que mais pesam aqui:",
      ],
      itens: [
        { rotulo: "Finalidade", texto: "Só coleto dados com um propósito claro e informado: responder à sua mensagem." },
        { rotulo: "Necessidade", texto: "Só peço o mínimo indispensável para esse propósito." },
        { rotulo: "Transparência", texto: "Esta página diz com clareza o que é coletado, por quê e por onde passa." },
        { rotulo: "Segurança", texto: "Uso medidas técnicas para proteger o que você envia." },
        {
          rotulo: "Livre acesso",
          texto: "Você pode consultar, corrigir ou pedir a exclusão do que enviou, a qualquer momento.",
        },
      ],
    },
    {
      id: "dados",
      titulo: "O que eu coleto e por quê",
      paragrafos: [
        "Coleto apenas dados de entrada e de contato: o que você escreve no formulário da seção Contato, quando decide enviar uma mensagem.",
      ],
      itens: [
        { rotulo: "Nome", texto: "Para saber como te chamar na resposta." },
        { rotulo: "E-mail", texto: "Para poder te responder. É o único canal de retorno." },
        { rotulo: "Mensagem", texto: "É o assunto em si: o que você precisa ou quer conversar." },
      ],
      fecho: [
        "Não peço telefone, CPF, endereço nem localização, e não crio perfil sobre você. Como eu não preciso desses dados para responder uma mensagem, o princípio da necessidade me impede de coletá-los.",
        "O formulário também tem um campo oculto, que serve só para barrar robôs. Pessoas não o veem; se ele chegar preenchido, a mensagem é descartada.",
      ],
    },
    {
      id: "base-legal",
      titulo: "Base legal",
      paragrafos: [
        "O tratamento acontece com base no seu consentimento (art. 7º, I da LGPD): só recebo seus dados porque você os digita e clica em enviar. Se não quiser, basta não usar o formulário, que o resto do site funciona normalmente.",
        "Não uso seus dados para marketing e não os vendo.",
      ],
    },
    {
      id: "caminho",
      titulo: "Para onde os dados vão",
      paragrafos: [
        "Ao enviar o formulário, sua mensagem vai para o servidor deste site, que a repassa por e-mail para mim. O site não guarda as mensagens em um banco de dados próprio: elas ficam na minha caixa de entrada.",
      ],
      itens: [
        { rotulo: "Resend", texto: "Serviço que envia o e-mail com a sua mensagem." },
        {
          rotulo: "Vercel",
          texto:
            "Hospeda o site e pode registrar dados técnicos de acesso, como o endereço IP, nos logs do servidor, conforme a política dela.",
        },
        { rotulo: "Provedor de e-mail", texto: "Onde a mensagem chega e fica guardada." },
      ],
      fecho: [
        "Alguns desses serviços podem processar dados em servidores fora do Brasil. A LGPD permite essa transferência internacional em hipóteses específicas, como o consentimento do titular (art. 33).",
      ],
    },
    {
      id: "cookies",
      titulo: "Cookies e armazenamento do navegador",
      paragrafos: [
        "Este site não usa cookies de rastreamento nem de publicidade. Ele guarda apenas três pequenos itens no próprio navegador, que ficam no seu aparelho e não são enviados a ninguém:",
      ],
      itens: [
        {
          rotulo: "cookies",
          texto:
            "Guarda se você aceitou ou recusou o aviso de cookies, para não perguntar de novo. Fica salvo até você apagar os dados do navegador.",
        },
        {
          rotulo: "theme",
          texto: "Lembra se você escolheu o tema claro ou escuro. Só é salvo quando você troca o tema.",
        },
        {
          rotulo: "welcomed",
          texto: "Lembra que a tela de boas-vindas já passou. Some quando você fecha a aba.",
        },
      ],
      rotulosEmMono: true,
      fecho: [
        "Tecnicamente, são itens de armazenamento local, não cookies HTTP. Por enquanto, aceitar ou recusar não muda nada na coleta de dados: a sua escolha só é registrada para o aviso não voltar. Se um dia o site passar a usar ferramentas de medição, esta página será atualizada.",
      ],
      botaoRedefinir: "Alterar minha escolha de cookies",
    },
    {
      id: "guarda",
      titulo: "Por quanto tempo eu guardo",
      paragrafos: [
        "As mensagens ficam guardadas enquanto forem necessárias para te responder e acompanhar a conversa, e depois são apagadas. Prazo: [PRAZO DE GUARDA].",
      ],
    },
    {
      id: "seguranca",
      titulo: "Segurança",
      paragrafos: [
        "A conexão com o site é protegida por HTTPS. O servidor valida e limita o tamanho de cada campo, e a chave do serviço de e-mail fica só no servidor, nunca no navegador. Nenhum sistema é inviolável, mas trato o que você envia com cuidado.",
      ],
    },
    {
      id: "direitos",
      titulo: "Seus direitos",
      paragrafos: ["Pelo art. 18 da LGPD, você pode pedir a qualquer momento:"],
      lista: [
        "confirmação de que existe tratamento dos seus dados;",
        "acesso aos dados;",
        "correção de dados incompletos, inexatos ou desatualizados;",
        "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;",
        "portabilidade dos dados;",
        "eliminação dos dados tratados com o seu consentimento;",
        "informação sobre com quem os dados foram compartilhados;",
        "informação sobre a possibilidade de não consentir e sobre as consequências da recusa;",
        "revogação do consentimento.",
      ],
      fecho: [
        "É só escrever para o e-mail da seção abaixo. A confirmação e o acesso em formato simplificado saem de imediato e, se você pedir uma declaração completa, em até 15 dias (art. 19).",
      ],
    },
    {
      id: "contato",
      titulo: "Responsável e contato",
      itens: [
        { rotulo: "Responsável", texto: profile.fullName },
        { rotulo: "E-mail", texto: profile.email, href: `mailto:${profile.email}` },
        {
          rotulo: "Autoridade",
          texto: "ANPD, Autoridade Nacional de Proteção de Dados",
          href: "https://www.gov.br/anpd",
        },
      ],
      fecho: [
        "Se achar que seus dados foram tratados de forma inadequada, você também pode fazer uma reclamação à ANPD.",
      ],
    },
  ] satisfies SecaoPrivacidade[],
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
  fullTitle: "Carreira completa",
  fullDescription: "Tudo o que fiz em cada empresa, sem resumo.",
  resume: "Baixar currículo (PDF)",
  seeFull: "Veja toda minha experiência",
};

export type Roadmap = {
  name: string;
  status: string;
  note: string;
};

export const studies = {
  title: "Meus estudos",
  description: "O que estou estudando agora e por onde estou indo.",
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
  roadmapsTitle: "Roadmaps",
  roadmaps: [
    { name: "[NOME DO ROADMAP]", status: "[STATUS]", note: "[Onde estou e o que vem a seguir.]" },
    { name: "[NOME DO ROADMAP]", status: "[STATUS]", note: "[Onde estou e o que vem a seguir.]" },
  ] satisfies Roadmap[],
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

export type Project = {
  slug: string;
  name: string;
  period: string;
  summary: string;
  highlights: string[];
  images: string[];
  href: string | null;
  status: string | null;
};

export const projects: Project[] = [
  {
    slug: "the-led-ai",
    name: "THE LED AI",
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
    slug: "marshallsclub",
    name: "MarshallsClub",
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
    slug: "libralizei",
    name: "Libralizei",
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
    slug: "oracle-discovery-data",
    name: "Oracle Discovery Data",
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
