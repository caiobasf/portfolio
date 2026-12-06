import { Experiencia, type VarianteExperiencia } from "@/app/carreira/_componentes/experiencia";
import { LinhaDoTempo } from "@/app/carreira/_componentes/linha-do-tempo";
import { career } from "@/content/site";

export function ListaDeExperiencias({ variante }: { variante: VarianteExperiencia }) {
  return (
    <LinhaDoTempo>
      {career.map((c, i) => (
        <Experiencia key={i} item={c} variante={variante} />
      ))}
    </LinhaDoTempo>
  );
}
