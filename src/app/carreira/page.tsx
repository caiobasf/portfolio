import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { careerPage } from "@/content/site";

export default function PaginaCarreira() {
  return (
    <ContainerDePagina>
      <CabecalhoDePagina
        eyebrow={careerPage.eyebrow}
        title={careerPage.fullTitle}
        description={careerPage.fullDescription}
      />
      <div className="mt-14">
        <ListaDeExperiencias variante="completa" />
      </div>
    </ContainerDePagina>
  );
}
