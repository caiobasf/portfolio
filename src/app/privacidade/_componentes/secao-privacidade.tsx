import { BotaoRedefinirCookies } from "@/app/privacidade/_componentes/botao-redefinir-cookies";
import type { SecaoPrivacidade as DadosDaSecao } from "@/content/site";

const paragrafo = "mt-4 text-base leading-[26px] text-fg-muted";

export function SecaoPrivacidade({ secao }: { secao: DadosDaSecao }) {
  const idDoTitulo = `privacidade-${secao.id}`;

  return (
    <section aria-labelledby={idDoTitulo} className="border-t border-line py-10">
      <h2
        id={idDoTitulo}
        className="font-display text-[26px] leading-tight font-semibold tracking-[-0.02em] [font-stretch:110%]"
      >
        {secao.titulo}
      </h2>

      {secao.paragrafos?.map((texto) => (
        <p key={texto} className={paragrafo}>
          {texto}
        </p>
      ))}

      {secao.lista && (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[26px] text-fg-muted marker:text-fg-muted">
          {secao.lista.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {secao.itens && (
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {secao.itens.map((item) => (
            <div key={item.rotulo} className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className={secao.rotulosEmMono ? "font-mono text-[13px] leading-6" : "text-sm leading-6 font-semibold"}>
                {item.rotulo}
              </dt>
              <dd className="text-[15px] leading-6 text-fg-muted">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="text-fg underline decoration-fg-muted underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    {item.texto}
                  </a>
                ) : (
                  item.texto
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {secao.fecho?.map((texto) => (
        <p key={texto} className={paragrafo}>
          {texto}
        </p>
      ))}

      {secao.botaoRedefinir && <BotaoRedefinirCookies>{secao.botaoRedefinir}</BotaoRedefinirCookies>}
    </section>
  );
}
