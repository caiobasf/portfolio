import { bioEmTexto, career, contact, profile, projects, studies } from "@/content/site";
import { isPlaceholder } from "@/lib/placeholder";

export type EntradaDeBusca = {
  titulo: string;
  secao: string;
  texto: string;
  href: string;
};

export type Trecho = { texto: string; destaque: boolean };

export type ResultadoDeBusca = {
  entrada: EntradaDeBusca;
  titulo: Trecho[];
  trecho: Trecho[];
};

const LIMITE_DE_RESULTADOS = 8;
const TAMANHO_DO_TRECHO = 150;
const RECUO_DO_TRECHO = 45;

export function normalizar(texto: string) {
  return texto
    .split("")
    .map((letra) => {
      const limpa = letra.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
      return limpa.length === 1 ? limpa : letra;
    })
    .join("");
}

const reunir = (partes: (string | null | undefined)[]) =>
  partes.filter((parte): parte is string => !!parte && !isPlaceholder(parte)).join(" · ");

const indice: EntradaDeBusca[] = [
  ...projects.map((p) => ({
    titulo: p.name,
    secao: "Projetos",
    texto: reunir([p.category, p.period, p.status, p.summary, ...p.highlights]),
    href: "/#projetos",
  })),
  ...career.map((c) => ({
    titulo: `${c.company} — ${c.role}`,
    secao: "Carreira",
    texto: reunir([c.period, ...c.sections.flatMap((s) => [s.title, ...s.items])]),
    href: "/#carreira",
  })),
  {
    titulo: profile.name,
    secao: "Sobre",
    texto: reunir([profile.fullName, profile.role, profile.location, bioEmTexto]),
    href: "/#sobre",
  },
  ...studies.courses.map((c) => ({
    titulo: `${c.name} — ${c.institution}`,
    secao: "Estudos",
    texto: reunir([c.course, c.status, c.progress?.atual]),
    href: "/#estudos",
  })),
  {
    titulo: studies.roadmap.name,
    secao: "Estudos",
    texto: reunir(
      studies.roadmap.fases.flatMap((fase) => [
        fase.nome,
        ...[...fase.esquerda, ...fase.direita].flatMap((t) => [t.titulo, ...t.itens]),
      ]),
    ),
    href: "/#estudos",
  },
  ...contact.channels.map((c) => ({
    titulo: c.label,
    secao: "Contato",
    texto: reunir([c.value, c.action]),
    href: "/#contato",
  })),
];

const indiceNormalizado = indice.map((entrada) => ({
  entrada,
  titulo: normalizar(entrada.titulo),
  secao: normalizar(entrada.secao),
  texto: normalizar(entrada.texto),
}));

function destacar(texto: string, termos: string[]): Trecho[] {
  const normalizado = normalizar(texto);
  const marcado = new Array<boolean>(texto.length).fill(false);
  for (const termo of termos) {
    for (let i = normalizado.indexOf(termo); i !== -1; i = normalizado.indexOf(termo, i + termo.length)) {
      marcado.fill(true, i, i + termo.length);
    }
  }
  const partes: Trecho[] = [];
  for (let i = 0; i < texto.length; i++) {
    const ultimo = partes[partes.length - 1];
    if (ultimo && ultimo.destaque === marcado[i]) ultimo.texto += texto[i];
    else partes.push({ texto: texto[i], destaque: marcado[i] });
  }
  return partes;
}

function recortar(texto: string, normalizado: string, termos: string[]) {
  const achados = termos.map((t) => normalizado.indexOf(t)).filter((i) => i !== -1);
  if (!achados.length) return texto.slice(0, TAMANHO_DO_TRECHO) + (texto.length > TAMANHO_DO_TRECHO ? "…" : "");
  const inicio = Math.max(0, Math.min(...achados) - RECUO_DO_TRECHO);
  const fim = Math.min(texto.length, inicio + TAMANHO_DO_TRECHO);
  return (inicio > 0 ? "…" : "") + texto.slice(inicio, fim) + (fim < texto.length ? "…" : "");
}

export function buscar(consulta: string): ResultadoDeBusca[] {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];

  return indiceNormalizado
    .map((item) => {
      const geral = `${item.titulo} ${item.secao} ${item.texto}`;
      if (!termos.every((termo) => geral.includes(termo))) return null;
      const pontos = termos.reduce(
        (soma, termo) => soma + (item.titulo.includes(termo) ? 5 : item.secao.includes(termo) ? 3 : 1),
        0,
      );
      return { item, pontos };
    })
    .filter((resultado): resultado is NonNullable<typeof resultado> => resultado !== null)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, LIMITE_DE_RESULTADOS)
    .map(({ item }) => ({
      entrada: item.entrada,
      titulo: destacar(item.entrada.titulo, termos),
      trecho: destacar(recortar(item.entrada.texto, item.texto, termos), termos),
    }));
}
