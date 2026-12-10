# CAIOBASF

Portfólio de Caio Ferreira, desenvolvedor fullstack. É uma página só, com seções para o recrutador chegar direto onde quer: sobre, projetos, carreira, estudos e contato. Tem animações presas à rolagem, tema que acompanha o do sistema (com opção de forçar claro ou escuro), com a paleta em preto e branco suave e uma tela 404 própria.

![Landing do portfólio](screenshots/hero.png)

## Carreira

Cada experiência mostra a logo, a empresa, o período e um resumo do que foi feito. O botão da seção abre a versão completa, separada por grupos, sem sair da página. Ao rolar, a logo e os dados ficam presos no topo e uma linha desce junto, com um ponto na altura da logo, até a próxima experiência assumir o lugar.

![Seção de carreira](screenshots/carreira.png)

## Contato

Só as redes de contato, sem formulário e sem coleta de dados. Ao chegar na seção, os ícones do dock voam até as linhas de contato.

![Seção de contato](screenshots/contato.png)

## Conversa

A conversa rápida abre com `Ctrl + K` (`⌘ K`) e responde perguntas prontas sobre mim, avisando que não é IA.

![Conversa rápida](screenshots/conversa.png)

## Menu

![Menu](screenshots/menu.png)

O header só aparece na hero: o campo de pesquisa à esquerda, as seções no centro e, na ponta, o botão de tema e o avatar, com um anel parado dividido em quatro partes, nas cores do Google. Os botões das seções rolam a página acelerando no começo e desacelerando no fim. O botão de tema alterna entre sistema (ícone de computador), claro e escuro, e começa seguindo o tema do computador. No celular, as seções e o tema ficam num menu em card. A pesquisa (`/` foca o campo) busca palavras-chave em todo o conteúdo do site e mostra os resultados numa lista logo abaixo do campo, que leva à seção.

## No celular

<p>
  <img src="screenshots/mobile-hero.png" alt="Landing no celular" width="260">
  <img src="screenshots/mobile-carreira.png" alt="Carreira no celular" width="260">
</p>

## Como foi feito

- Next.js (App Router) e TypeScript.
- Tailwind v4 com tokens de cor. Não há cor de acento: a ênfase é a inversão entre fundo e texto.
- GSAP (ScrollTrigger) nas travas entre seções, na linha da carreira e no voo do dock. Lenis na rolagem suave.
- Motion nas transições da interface.
- Archivo, Urbanist e Geist Mono, servidas de `public/fonts`.
- As animações ficam sempre ligadas, sem seguir o `prefers-reduced-motion` do sistema. Para manter a rolagem fluida, só `transform` e `opacity` se animam, sem `backdrop-filter` nem `blur` em elementos que se movem, e o giro da stack roda em CSS.
- Textos e dados vivem num arquivo só, `src/content/site.ts`.

## Rodando

```bash
npm install
npm run dev
```

O servidor abre em http://localhost:3000.

## Licença

Todos os direitos reservados. O código está público apenas para consulta; veja o `LICENSE`.
