# CAIOBASF

Portfólio de Caio Ferreira, desenvolvedor fullstack. É uma página só, com seções para o recrutador chegar direto onde quer: sobre, projetos, carreira, estudos e contato. Tem animações presas à rolagem, tema claro e escuro e uma tela 404 própria.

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

## Menu e tema

| Menu | Tema claro |
| --- | --- |
| ![Menu](screenshots/menu.png) | ![Tema claro](screenshots/tema-claro.png) |

Na hero, o header mostra nome, função e local, mais as seções e o botão de tema. Ao rolar, ele troca isso pela logo e pelo menu, que abre num card com as mesmas seções.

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
