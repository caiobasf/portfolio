import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
import { LinkCurriculo } from "@/app/carreira/_componentes/link-curriculo";
import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { careerPage } from "@/content/site";

export default function PaginaCarreira() {
  return (
    <ContainerDePagina>
      <CabecalhoDePagina
        eyebrow={careerPage.eyebrow}
        title={careerPage.fullTitle}
        description={careerPage.fullDescription}
        action={<LinkCurriculo>{careerPage.resume}</LinkCurriculo>}
      />
      <div className="mt-14">
        <ListaDeExperiencias variante="completa" />
      </div>
    </ContainerDePagina>
  );
}
