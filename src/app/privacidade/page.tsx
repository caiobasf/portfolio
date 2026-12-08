import type { Metadata } from "next";
import { IndicePrivacidade } from "@/app/privacidade/_componentes/indice-privacidade";
import { SecaoPrivacidade } from "@/app/privacidade/_componentes/secao-privacidade";
import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { privacidade, profile } from "@/content/site";

export const metadata: Metadata = {
  title: `${privacidade.title} — ${profile.nickname}`,
  description: privacidade.description,
};

const itensDoIndice = privacidade.secoes.map(({ id, titulo }) => ({ id, titulo }));

export default function PaginaPrivacidade() {
  return (
    <ContainerDePagina larga>
      <CabecalhoDePagina title={privacidade.title} description={privacidade.description} />
      <div className="mt-14 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-20">
        <IndicePrivacidade itens={itensDoIndice} />
        <div className="max-w-[760px] 2xl:max-w-none">
          <div className="2xl:columns-2 2xl:gap-x-20 4xl:columns-3">
            {privacidade.secoes.map((secao) => (
              <SecaoPrivacidade key={secao.id} secao={secao} />
            ))}
          </div>
          <p className="border-t border-line pt-6 font-mono text-xs text-fg-muted">{privacidade.atualizadoEm}</p>
        </div>
      </div>
    </ContainerDePagina>
  );
}
