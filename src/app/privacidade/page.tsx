import type { Metadata } from "next";
import { SecaoPrivacidade } from "@/app/privacidade/_componentes/secao-privacidade";
import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { privacidade, profile } from "@/content/site";

export const metadata: Metadata = {
  title: `${privacidade.title} — ${profile.nickname}`,
  description: privacidade.description,
};

export default function PaginaPrivacidade() {
  return (
    <ContainerDePagina>
      <CabecalhoDePagina
        eyebrow={privacidade.eyebrow}
        title={privacidade.title}
        description={privacidade.description}
      />
      <div className="mt-14 max-w-[720px]">
        {privacidade.secoes.map((secao) => (
          <SecaoPrivacidade key={secao.id} secao={secao} />
        ))}
        <p className="border-t border-line pt-6 font-mono text-xs text-fg-muted">{privacidade.atualizadoEm}</p>
      </div>
    </ContainerDePagina>
  );
}
