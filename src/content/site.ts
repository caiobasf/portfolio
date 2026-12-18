export type TrechoBio = { texto: string; destaque?: boolean; href?: string };

export const profile = {
  nickname: "CAIOBASF",
  name: "Caio Ferreira",
  fullName: "Caio Bruno Alves Santana Ferreira",
  role: "Desenvolvedor Fullstack",
  location: "Brasil",
  bio: [
    [
      { texto: "Possuo " },
      { texto: "3 anos de experiência", destaque: true },
      { texto: " com desenvolvimento fullstack, criando " },
      { texto: "soluções e automações", destaque: true },
      { texto: " para empresas e pessoas ao redor do mundo." },
    ],
    [
      { texto: "Exerço " },
      { texto: "trabalhos voluntários", destaque: true },
      { texto: " para organizações internacionais como a " },
      { texto: "FIA", destaque: true, href: "https://www.fia.com" },
      { texto: " e a " },
      { texto: "FIM", destaque: true, href: "https://www.fim-moto.com" },
      { texto: ", produzindo softwares inspirados nelas e adaptando-os ao cenário nacional da " },
      { texto: "CBA", destaque: true, href: "https://www.cba.org.br" },
      { texto: " e da " },
      { texto: "CBM", destaque: true, href: "https://www.cbm.esp.br" },
      { texto: "." },
    ],
    [
      { texto: "Tenho interesse na área de " },
      { texto: "desenvolvimento de software", destaque: true },
      { texto: " e " },
      { texto: "análise de dados", destaque: true },
      { texto: "." },
    ],
  ] as TrechoBio[][],
  email: "caiobasff@gmail.com",
  resumeUrl: "/curriculo-caio-ferreira.pdf",
};

export const seo = {
  siteUrl: "https://caiobasf.com.br",
  displayName: "Caio Bruno Ferreira",
  handle: "caiobasf",
  title: "Caio Bruno Ferreira (caiobasf) | Desenvolvedor",
  description:
    "Caio Bruno Ferreira (caiobasf) é desenvolvedor fullstack no Brasil, com 3 anos de experiência criando softwares, automações e análises de dados. Veja projetos, carreira e contato.",
  alternateNames: ["caiobasf", "Caio Ferreira", "Caio Bruno Ferreira", "Caio Bruno Alves Santana Ferreira"],
  ogImage: "/og.jpg",
};

export const bioEmTexto =profile.bio.map((paragrafo) => paragrafo.map((trecho) => trecho.texto).join("")).join(" ");

export const hero = {
  saudacao: "Olá, meu nome é",
  apelido: "Caiobasf",
  nomeCompleto: "Caio Bruno Alves Santana Ferreira",
  resumo: "Sou desenvolvedor Fullstack há 3 anos",
  lead: "Eu planejo, desenvolvo e publico",
  leadStrong: "softwares que fazem a diferença.",
  more: "Conheça mais sobre mim",
};

export const about = {
  titleLight: "Sobre",
  titleStrong: "mim",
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
  label: "Pesquisar no site",
  placeholder: "Pesquisar palavras-chave",
  empty: "Nada encontrado para",
  emptyHint: "Tente outra palavra, como Next.js, PostgreSQL ou CS50.",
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
    logo: "/logos/theled.webp",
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
    logo: "/logos/concentrix.webp",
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
  resume: "Baixar currículo",
  seeFull: "Veja toda minha experiência",
  seeLess: "Mostrar só o resumo",
};

export type Progresso = {
  total: number;
  concluidos: number;
  atual: string;
};

export type Curso = {
  institution: string;
  name: string;
  course: string;
  status: string;
  href: string;
  logo: string;
  certificate: string;
  progress: Progresso | null;
};

export type Topico = {
  titulo: string;
  itens: string[];
};

export type Fase = {
  numero: string;
  nome: string;
  esquerda: Topico[];
  direita: Topico[];
};

export type Roadmap = {
  name: string;
  fases: Fase[];
};

export const studies = {
  title: "O que estou estudando",
  courses: [
    {
      institution: "Harvard",
      name: "CS50",
      course: "Introdução à Ciência da Computação",
      href: "https://cs50.harvard.edu/x/",
      status: "Em andamento",
      logo: "/logos/harvard.svg",
      certificate: "O certificado verificável entra aqui quando eu concluir.",
      progress: { total: 11, concluidos: 0, atual: "Módulo 1 · Scratch" },
    },
    {
      institution: "GitHub",
      name: "GitHub Foundations",
      course: "Fundamentos de Git e GitHub: repositórios, colaboração, issues, pull requests e GitHub Actions.",
      href: "https://learn.github.com/certification/GHF",
      status: "Em andamento",
      logo: "/logos/github.svg",
      certificate: "O certificado verificável entra aqui quando eu concluir.",
      progress: null,
    },
  ] satisfies Curso[],
  roadmap: {
    name: "Roadmap Java Backend",
    fases: [
      {
        numero: "01",
        nome: "Fundamentos",
        esquerda: [
          {
            titulo: "Como computadores executam programas",
            itens: [
              "CPU, registradores e ciclo de instrução",
              "Memória, cache e hierarquia de armazenamento",
              "Código de máquina e assembly",
              "Compiladores e interpretadores",
              "Linkers, loaders e executáveis",
              "Pilha e heap",
              "Representação de dados: binário, ponto flutuante e Unicode",
              "Chamadas de sistema",
              "Máquinas virtuais e bytecode",
            ],
          },
        ],
        direita: [
          {
            titulo: "Sistema operacional, processos e memória",
            itens: [
              "Processos e threads",
              "Escalonamento de CPU",
              "Memória virtual e paginação",
              "Sistema de arquivos",
              "Entrada e saída",
              "Sinais e comunicação entre processos",
              "Sockets",
              "Deadlocks e condições de corrida",
              "Containers: namespaces e cgroups",
            ],
          },
        ],
      },
      {
        numero: "02",
        nome: "LeetCode",
        esquerda: [
          {
            titulo: "Big O e estruturas de dados fundamentais",
            itens: [
              "Notação Big O",
              "Complexidade de tempo",
              "Complexidade de espaço",
              "Arrays dinâmicos",
              "Listas encadeadas",
              "Pilhas",
              "Filas",
              "Deques",
              "Análise amortizada",
            ],
          },
          {
            titulo: "Algoritmos fundamentais",
            itens: [
              "Busca binária",
              "Ordenação: merge sort e quick sort",
              "Two pointers",
              "Sliding window",
              "Recursão e backtracking",
              "Divisão e conquista",
            ],
          },
          {
            titulo: "Estruturas e padrões de entrevista",
            itens: ["Prefix sum", "Intervalos", "Pilha monotônica", "Union-Find", "Trie", "Manipulação de bits"],
          },
        ],
        direita: [
          {
            titulo: "Hash Tables, Trees, Heaps e Graphs",
            itens: [
              "Hash tables e colisões",
              "Hash sets",
              "Árvores binárias de busca",
              "Árvores balanceadas: AVL e rubro-negra",
              "Heaps",
              "Filas de prioridade",
              "Grafos: lista e matriz de adjacência",
              "BFS e DFS",
              "Ordenação topológica",
            ],
          },
          {
            titulo: "Arrays e Strings",
            itens: [
              "Manipulação in-place",
              "Contagem de frequência com hash map",
              "Anagramas e palíndromos",
              "Substrings e janelas",
              "Matrizes",
              "Parsing de strings",
            ],
          },
          {
            titulo: "Trees, Graphs e problemas recursivos",
            itens: [
              "Travessias de árvore",
              "Menor ancestral comum",
              "Menor caminho com Dijkstra",
              "Componentes conexos",
              "Detecção de ciclos",
              "Memoização",
              "Programação dinâmica básica",
            ],
          },
        ],
      },
      {
        numero: "03",
        nome: "Backend",
        esquerda: [
          {
            titulo: "Redes e HTTP",
            itens: [
              "Modelo TCP/IP",
              "DNS",
              "TCP e UDP",
              "TLS e HTTPS",
              "HTTP/1.1, HTTP/2 e HTTP/3",
              "Métodos e status codes",
              "Headers e cache",
              "Cookies e sessões",
              "CORS",
              "WebSockets e Server-Sent Events",
              "Load balancers e proxies reversos",
            ],
          },
          {
            titulo: "Banco de Dados II — Transações e concorrência",
            itens: [
              "Propriedades ACID",
              "Níveis de isolamento",
              "MVCC",
              "Locks e deadlocks",
              "Transações distribuídas",
              "Replicação",
              "Particionamento (sharding)",
              "Write-ahead log",
              "Backup e recuperação",
              "Connection pooling",
              "Idempotência",
              "Consistência eventual",
            ],
          },
          {
            titulo: "Backend em produção",
            itens: [
              "Docker",
              "Docker Compose",
              "CI/CD com GitHub Actions",
              "Logs estruturados",
              "Métricas",
              "Tracing distribuído",
              "Health checks",
              "Variáveis de ambiente e segredos",
              "Deploy e rollback",
              "Cache com Redis",
              "Filas e mensageria",
            ],
          },
        ],
        direita: [
          {
            titulo: "Banco de Dados I — SQL, índices e performance",
            itens: [
              "Modelagem relacional",
              "Normalização",
              "SELECT, JOIN e agregações",
              "Subqueries e CTEs",
              "Window functions",
              "Índices B-tree",
              "Planos de execução com EXPLAIN",
              "Otimização de queries",
              "Migrations",
              "Constraints",
              "NoSQL e quando usar",
            ],
          },
          {
            titulo: "APIs, autenticação e segurança",
            itens: [
              "Design de APIs REST",
              "Versionamento",
              "Paginação e filtros",
              "Validação de entrada",
              "Tratamento de erros",
              "OpenAPI",
              "Autenticação e sessões",
              "JWT",
              "OAuth2 e OpenID Connect",
              "Autorização com RBAC",
              "OWASP Top 10",
              "Rate limiting",
            ],
          },
        ],
      },
      {
        numero: "04",
        nome: "Java Backend",
        esquerda: [
          {
            titulo: "JVM",
            itens: [
              "Arquitetura da JVM",
              "Class loaders",
              "Bytecode",
              "Memória: heap, stack e metaspace",
              "Garbage collection",
              "G1 e ZGC",
              "Compilação JIT: C1 e C2",
              "Escape analysis",
              "Flags de ajuste",
              "Profiling com JFR",
              "Heap dumps e thread dumps",
              "Java Memory Model",
              "Reflection",
              "Módulos (JPMS)",
            ],
          },
          {
            titulo: "Spring e JPA por baixo",
            itens: [
              "Container IoC",
              "Injeção de dependência",
              "Ciclo de vida dos beans",
              "Proxies e AOP",
              "Autoconfiguração do Spring Boot",
              "Spring MVC e DispatcherServlet",
              "Filtros e interceptors",
              "Spring Security por baixo",
              "Transações com @Transactional",
              "JPA e Hibernate",
              "Persistence context",
              "Lazy loading e problema N+1",
              "Cache de primeiro e segundo nível",
              "Spring Data",
              "Testes com Spring Boot",
              "Testcontainers",
            ],
          },
        ],
        direita: [
          {
            titulo: "Fundamentos de concorrência",
            itens: [
              "Threads e processos",
              "Condições de corrida",
              "Mutex e locks",
              "Semáforos",
              "Variáveis de condição",
              "Deadlock, livelock e starvation",
              "Memória compartilhada e visibilidade",
              "Operações atômicas e CAS",
              "Modelo de atores",
              "Programação assíncrona",
              "I/O assíncrono e event loop",
            ],
          },
          {
            titulo: "Concorrência em Java",
            itens: [
              "Thread e Runnable",
              "synchronized e volatile",
              "java.util.concurrent",
              "ExecutorService",
              "CompletableFuture",
              "Locks e Conditions",
              "Classes atômicas",
              "ConcurrentHashMap",
              "Fork/Join",
              "Virtual threads",
              "Concorrência estruturada",
            ],
          },
        ],
      },
      {
        numero: "05",
        nome: "Sistemas Distribuídos",
        esquerda: [
          {
            titulo: "Mensageria e Event-Driven Architecture",
            itens: [
              "Filas e tópicos",
              "Publish/subscribe",
              "Kafka: tópicos, partições e consumer groups",
              "RabbitMQ: exchanges e filas",
              "Entrega at-least-once, at-most-once e exactly-once",
              "Idempotência dos consumidores",
              "Dead letter queues",
              "Retry com backoff",
              "Ordenação de mensagens",
              "Event sourcing",
              "CQRS",
              "Outbox pattern",
              "Schema registry e evolução de eventos",
            ],
          },
        ],
        direita: [
          {
            titulo: "Falhas e confiabilidade",
            itens: [
              "Modos de falha em sistemas distribuídos",
              "Timeouts",
              "Retries com backoff e jitter",
              "Circuit breaker",
              "Bulkhead",
              "Rate limiting e load shedding",
              "Health checks e failover",
              "SLI, SLO e SLA",
              "Chaos engineering",
            ],
          },
          {
            titulo: "Consistência e transações distribuídas",
            itens: [
              "Teorema CAP",
              "PACELC",
              "Consistência forte e eventual",
              "Relógios lógicos e vetoriais",
              "Consenso: Paxos e Raft",
              "Two-phase commit",
              "Padrão Saga",
              "Quorum de leitura e escrita",
              "CRDTs",
              "Replicação líder-seguidor e multi-líder",
            ],
          },
        ],
      },
      {
        numero: "06",
        nome: "System Design",
        esquerda: [
          {
            titulo: "Fundamentos de System Design",
            itens: [
              "Requisitos funcionais e não funcionais",
              "Estimativa de capacidade",
              "Load balancing",
              "Cache e CDN",
              "Proxy reverso e API gateway",
              "Escala vertical e horizontal",
              "Bancos relacionais e NoSQL",
              "Replicação e sharding",
              "Consistent hashing",
              "Filas e processamento assíncrono",
              "Monolito e microsserviços",
            ],
          },
          {
            titulo: "Prática de System Design I",
            itens: ["Encurtador de URL", "Rate limiter", "Chat em tempo real", "Feed de notícias"],
          },
        ],
        direita: [
          {
            titulo: "Escala, dados e trade-offs",
            itens: [
              "Leitura pesada e escrita pesada",
              "Particionamento de dados",
              "Índices e busca com Elasticsearch",
              "Data lakes e pipelines",
              "Cache: invalidação e estratégias",
              "Hot keys e hot partitions",
              "Armazenamento de objetos",
              "Observabilidade em escala",
              "Custo e performance",
              "Latência e consistência",
              "Disponibilidade e consistência",
            ],
          },
          {
            titulo: "Prática de System Design II",
            itens: [
              "Sistema de notificações",
              "Armazenamento de arquivos",
              "Sistema de pagamentos",
              "Busca com autocompletar",
              "Fila de tarefas distribuída",
              "Streaming de vídeo",
              "Sistema de reservas",
              "Plataforma de métricas",
            ],
          },
        ],
      },
    ],
  } satisfies Roadmap,
  roadmapUi: {
    expandAll: "Expandir tudo",
    collapseAll: "Recolher tudo",
    zoomIn: "Aumentar visualização",
    zoomOut: "Diminuir visualização",
    fit: "Ajustar à tela",
  },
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
    answer: `Sou ${profile.name}, ${profile.role.toLowerCase()} no ${profile.location}. ${bioEmTexto}`,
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
