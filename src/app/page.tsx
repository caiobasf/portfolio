import { Apresentacao } from "@/app/_componentes/apresentacao";
import { SecaoSobre } from "@/app/_componentes/secao-sobre";
import { SecaoProjetos } from "@/app/_componentes/secao-projetos";
import { SecaoCarreira } from "@/app/_componentes/secao-carreira";
import { SecaoEstudos } from "@/app/_componentes/secao-estudos";
import { SecaoContato } from "@/app/_componentes/secao-contato";
import { Rodape } from "@/app/_componentes/rodape";
import { TravaDeSecoes } from "@/app/_componentes/trava-de-secoes";

export default function PaginaInicial() {
  return (
    <>
      <Apresentacao />
      <SecaoProjetos />
      <SecaoCarreira />
      <SecaoSobre />
      <SecaoEstudos />
      <SecaoContato />
      <Rodape />
      <TravaDeSecoes />
    </>
  );
}
