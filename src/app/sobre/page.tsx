import { ContainerDePagina, CabecalhoDePagina } from "@/componentes/cabecalho-de-pagina";
import { profile } from "@/content/site";

export default function PaginaSobre() {
  return (
    <ContainerDePagina>
      <CabecalhoDePagina eyebrow="sobre · bio" title={profile.fullName} description={profile.bio} />

      <dl className="mt-12 grid max-w-md grid-cols-[120px_1fr] gap-y-3 border-t border-line pt-6 text-sm">
        <dt className="text-fg-muted">Função</dt>
        <dd>{profile.role}</dd>
        <dt className="text-fg-muted">Local</dt>
        <dd>{profile.location}</dd>
        <dt className="text-fg-muted">Agora</dt>
        <dd>{profile.now}</dd>
        <dt className="text-fg-muted">Contato</dt>
        <dd>{profile.email}</dd>
      </dl>

      <div className="mt-10">
        <p className="eyebrow text-[11px]">posso falar sobre</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.topics.map((t) => (
            <li key={t} className="rounded-full bg-chip px-3 py-1.5 text-[13px] font-medium">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </ContainerDePagina>
  );
}
