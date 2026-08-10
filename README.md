# SiteGen Clone — Landing Cinematográfica

Versão refeita com foco em impacto visual, interatividade e conversão.

## O que mudou

- Hero cinematográfica em tema escuro com profundidade, partículas/labels técnicos e parallax de cursor.
- Espaço principal de vídeo movido para a Hero, pronto para receber o vídeo oficial.
- Scroll experience longa e interativa: referência → captura → organização → pacote → editor.
- Cards 3D com tilt no mouse.
- CTAs magnéticos, barra de progresso de scroll e CTA de compra flutuante.
- Seções Standard x Forense com tratamento visual diferente.
- Segunda área de demonstração reservada para case/comparativo, evitando repetir o vídeo principal.
- WhatsApp configurado para +55 45 99931-7831 com a mensagem solicitada.
- Preço exibido: R$ 39,90.

## Onde colocar o vídeo

No `index.html`, localize:

`<div class="video-placeholder hero-video-placeholder" id="video">`

Substitua o conteúdo interno por um elemento `<video>` 16:9. Exemplo:

```html
<video autoplay muted loop playsinline poster="/assets/poster.jpg">
  <source src="/assets/sitegen-demo.mp4" type="video/mp4">
</video>
```

Depois, em `styles.css`, use:

```css
.hero-video-placeholder video{width:100%;height:100%;object-fit:cover}
```

## Checkout

O checkout está centralizado em `script.js`:

```js
const CHECKOUT_URL = "#checkout";
```

Troque apenas esse valor pelo URL definitivo.

## Dependência visual

A página usa GSAP + ScrollTrigger via CDN para a experiência de scroll.

## Publicação

Esta versão foi criada como pacote de revisão. Não faz push nem deploy automaticamente.
