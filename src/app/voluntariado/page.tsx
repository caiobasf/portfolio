import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { ItemVoluntariado } from "@/app/voluntariado/_componentes/item-voluntariado";
import { volunteering, volunteeringPage } from "@/content/site";

export default function PaginaVoluntariado() {
  return (
    <ContainerDePagina>
      <CabecalhoDePagina
        eyebrow={volunteeringPage.eyebrow}
        title={volunteeringPage.title}
        description={volunteeringPage.description}
      />
      <div className="mt-14">
        {volunteering.map((v, i) => (
          <ItemVoluntariado key={i} item={v} />
        ))}
      </div>
    </ContainerDePagina>
  );
}
