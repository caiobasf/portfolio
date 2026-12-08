# CAIOBASF

Portfólio de Caio Ferreira, desenvolvedor fullstack. A landing tem animações presas à rolagem, tema claro e escuro e um terminal que abre pelo teclado. Sobre e voluntariado têm página própria.

![Landing do portfólio](screenshots/hero.png)

## Carreira

Cada experiência mostra a logo, a empresa, o período e tudo o que foi feito, separado por grupos. Ao rolar, a logo e os dados ficam presos no topo e uma linha desce junto, com um ponto na altura da logo, até a próxima experiência assumir o lugar.

![Seção de carreira](screenshots/carreira.png)

## Contato

Canais diretos e um formulário. O envio passa pelo Resend e, sem a chave configurada, o formulário abre o `mailto:` com a mensagem já preenchida. Ao chegar na seção, os ícones do dock voam até as linhas de contato.

![Seção de contato](screenshots/contato.png)

## Conversa e terminal

Dois atalhos de teclado para quem quiser explorar.

| `Ctrl + K` (`⌘ K`): conversa rápida | ``Ctrl + ` ``: terminal |
| --- | --- |
| ![Conversa rápida](screenshots/conversa.png) | ![Terminal](screenshots/terminal.png) |

A conversa responde perguntas prontas sobre mim e avisa que não é IA. O terminal tem `whoami`, `social`, `theme`, `history` e outros comandos, e alguns nem aparecem no `help`.

## Menu e tema

| Menu | Tema claro |
| --- | --- |
| ![Menu](screenshots/menu.png) | ![Tema claro](screenshots/tema-claro.png) |

O menu abre num card. Nele fica o botão de tema.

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
