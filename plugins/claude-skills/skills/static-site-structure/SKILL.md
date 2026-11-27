---
name: static-site-structure
description: Boas práticas de organização de código para sites estáticos (HTML + CSS + JS vanilla) — separação do CSS e do JS para fora do HTML, estrutura de pastas, módulos ES, tokens em CSS, assets e links de deploy. Use ao começar um site estático, ao adicionar uma página, folha de estilo ou script a um site existente, ao organizar um HTML que acumulou style e script inline, ou quando o usuário pedir "boas práticas", "organiza isso" ou "separa o CSS do HTML". Não cobre acessibilidade/UX (web-design-guidelines) nem animação (animate).
---
# Estrutura de site estático

Como montar e manter um site de HTML + CSS + JS vanilla sem que o HTML vire
um depósito de estilo e comportamento. A regra que governa tudo: **cada
arquivo tem um trabalho só — HTML descreve conteúdo, CSS descreve aparência,
JS descreve comportamento.**

Esta skill manda em organização de código, para site estático puro, com ou
sem hospedagem na Netlify. Não entra em acessibilidade/UX nem em motion.

## 0. Ordem de trabalho

Siga nesta ordem. Criar HTML antes de existir o `base.css` é exatamente como
o estilo inline nasce.

1. **Pastas** — crie a árvore inteira antes do primeiro arquivo (§1).
2. **`css/base.css`** — tokens e reset primeiro, antes de qualquer página.
3. **HTML da página** — semântico, `<head>` completo, zero estilo e zero
   comportamento dentro (§2, §5).
4. **`css/<pagina>.css`** — só o que é específico daquela página (§3).
5. **`js/`** — apenas se a página tiver comportamento (§4).
6. **Assets** — imagem com dimensão declarada, fonte com preload (§6).
7. **Checklist** — rode antes de entregar ou dar deploy (§8).

Precisa de ponto de partida? Copie a pasta `templates/` desta skill para a
raiz do projeto: já vem com `index.html`, `css/base.css`, `css/index.css` e
`js/main.js` no formato certo.

## 1. Estrutura de pastas

```
projeto/
├── index.html
├── <pagina>.html
├── css/
│   ├── base.css          # tokens, reset, tipografia, header/footer
│   └── <pagina>.css      # só o que é daquela página
├── js/
│   ├── main.js           # ponto de entrada, chama os init()
│   └── <modulo>.js       # uma responsabilidade por arquivo
└── assets/
    ├── img/
    └── fonts/
```

Regras:

- HTML na raiz. Subpasta por página só quando o site passa de ~10 páginas.
- Um `.css` por página, nunca um `styles.css` gigante para o site todo.
- `base.css` é o único lugar com tokens, reset e componentes repetidos.
- Nomes em minúsculo com hífen: `quem-somos.html`, `quem-somos.css`. Nunca
  espaço, acento ou maiúscula em nome de arquivo — quebra em servidor Linux.
- O nome do CSS e do HTML batem: `linha.html` → `css/linha.css`.

## 2. Separação dura (a regra central)

**Se o HTML tem CSS ou JS dentro dele, está errado.** Sem exceção
negociável:

- `style="..."` em tag → vira classe no CSS.
- `<style>` no documento → vai para `css/<pagina>.css`.
- `onclick=`, `onload=`, `onmouseover=` → vira `addEventListener` no JS.
- `<script>` com código solto → vira arquivo em `js/`.
- `javascript:void(0)` em `href` → use `<button>`, que é o elemento certo
  para ação.

Como ligar os arquivos:

```html
<head>
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/index.css">
</head>
<body>
  <!-- conteúdo -->
  <script type="module" src="js/main.js" defer></script>
</body>
```

- CSS sempre no `<head>`, com `base.css` antes do CSS da página — a ordem
  define quem ganha na cascata.
- JS sempre `type="module"`, no fim do `<body>`. Módulo já é deferido por
  padrão; o `defer` explícito documenta a intenção e protege o dia em que
  alguém tirar o `type`.
- Nenhuma folha de estilo com `@import` dentro: cada `@import` é um download
  em série que atrasa a renderização. Use vários `<link>`.

As duas únicas exceções legítimas a estilo dentro do HTML, as duas
justificadas por escrito em comentário:

- CSS crítico inline para a primeira dobra, quando existe medição mostrando
  o ganho.
- Valor que só o servidor ou o CMS conhece, passado como custom property:
  `style="--cor-destaque: #0a7"`.

## 3. CSS

**Tokens em `:root`, dentro do `base.css`:**

```css
:root {
  --cor-fundo: #ffffff;
  --cor-texto: #1a1a1a;
  --cor-marca: #0a7d5a;
  --fonte-base: "Inter", system-ui, sans-serif;
  --espaco-1: 0.5rem;
  --espaco-2: 1rem;
  --espaco-4: 2rem;
  --raio: 8px;
  --transicao: 200ms ease;
}
```

- Cor, fonte, espaçamento e raio aparecem **uma vez** como token e depois só
  por `var()`. Hex repetido em três arquivos é dívida: na hora de trocar a
  cor da marca, um fica para trás.
- Escala de espaçamento fechada (`--espaco-1`, `-2`, `-4`…). Nada de
  `margin: 13px` escolhido no olho.

**Classes:** nome de bloco e elemento, previsível a partir do HTML.

```css
.card { }
.card__titulo { }
.card--destaque { }
```

- Estilize por classe. Evite seletor por tag (`div p span`) e por id
  (`#banner`): tag pega o que você não quis, id tem peso que você não
  consegue sobrescrever depois.
- No máximo dois níveis de aninhamento. `.menu .item a span` é um seletor em
  que ninguém mexe com segurança.
- `!important` só com comentário dizendo por quê — em geral, sobrescrever
  CSS de terceiro. Sem justificativa, é bug.
- Media query junto do componente que ela ajusta, não numa seção
  "responsivo" no fim do arquivo.
- Mobile primeiro: o estilo base é o do celular e `min-width` adiciona o
  desktop.

## 4. JavaScript

**Um arquivo por responsabilidade**, exportando o que o resto usa:

```js
// js/menu.js
export function initMenu() {
  const botao = document.querySelector('.menu__toggle');
  const nav = document.querySelector('.menu__nav');
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    nav.classList.toggle('menu__nav--aberto');
  });
}
```

```js
// js/main.js
import { initMenu } from './menu.js';
import { initCarrossel } from './carrossel.js';

initMenu();
initCarrossel();
```

Regras:

- `import`/`export`, nunca variável global pendurada no `window`.
- Cada módulo exporta um `init<Nome>()`, e só o `main.js` chama os init.
  Quem lê o `main.js` sabe tudo que a página faz.
- Todo `querySelector` é checado antes do uso (`if (!el) return`): módulo
  compartilhado roda em página que não tem aquele elemento.
- `const` por padrão, `let` quando reatribui, e `addEventListener` sempre —
  nunca `elemento.onclick =`, que apaga o listener anterior.
- Lista com muitos itens: um listener no container (delegação), não um por
  item.
- Classe CSS para mudar aparência (`classList.toggle`), nunca
  `elemento.style.cor` no JS. Aparência é assunto do CSS; o JS só troca o
  estado.
- Arquivo passando de ~150 linhas, ou com dois assuntos dentro: quebre em
  dois módulos.
- Uma função faz uma coisa e o nome diz qual: `initMenu`, `formatarPreco`,
  `validarEmail`.

## 5. HTML

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nome da página · Nome do site</title>
  <meta name="description" content="Uma frase sobre a página.">
  <meta property="og:title" content="Nome da página">
  <meta property="og:description" content="Uma frase sobre a página.">
  <meta property="og:image" content="https://site.com/assets/img/og.jpg">
  <link rel="icon" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/index.css">
</head>
<body>
  <header class="topo">...</header>
  <main>
    <section class="hero">...</section>
  </main>
  <footer class="rodape">...</footer>
  <script type="module" src="js/main.js" defer></script>
</body>
</html>
```

- `lang="pt-BR"` e `charset` primeiro, ou acento sai quebrado.
- `header`, `nav`, `main`, `section`, `article`, `footer` no lugar de `div`
  genérica. Um `<main>` por página.
- Um `<h1>` por página, e nível de título não pula (`h2` depois de `h1`).
- `og:image` com URL absoluta: caminho relativo não funciona quando o link é
  compartilhado.

## 6. Assets e performance

- **Imagem sempre com `width` e `height`** nos atributos, mesmo com tamanho
  controlado por CSS. Sem isso o layout salta quando a imagem carrega.
- `loading="lazy"` em imagem abaixo da dobra. A imagem do hero fica **sem**
  lazy: ela é o que o visitante espera ver primeiro.
- `alt` descritivo, ou `alt=""` quando a imagem é só decoração.
- Formato: SVG para logo e ícone, WebP para foto. Nada de PNG de 2 MB.
- Fonte local em `assets/fonts/`, em `woff2`, com preload e
  `font-display: swap`:
  ```html
  <link rel="preload" href="assets/fonts/inter.woff2" as="font"
        type="font/woff2" crossorigin>
  ```
- Script de terceiro (analytics, chat) com `defer` ou `async`, e sempre
  depois do seu.

## 7. Links e deploy

- Caminho relativo para recurso interno (`css/base.css`), não `/css/base.css`
  nem caminho do seu computador.
- Hospedagem com URL limpa (Netlify, Vercel, Pages) serve `linha.html` como
  `/linha`. **Nesse caso escreva os links internos como `/linha`**, não
  `linha.html`, ou a URL que o visitante vê muda de forma dependendo de onde
  ele clicou.
- Antes do deploy, abra o site por um servidor local (`npx serve`,
  `python -m http.server`), não com duplo clique no arquivo: módulo ES não
  carrega em `file://`.
- Teste em largura de celular antes de entregar.

## 8. Checklist antes de entregar

- [ ] Nenhum `style=`, `<style>` ou `onclick=` no HTML.
- [ ] Todo CSS em `css/`, todo JS em `js/`, nomes batendo com a página.
- [ ] Nenhuma cor, fonte ou espaçamento escrito direto — tudo por `var()`.
- [ ] Nenhum `!important` sem comentário justificando.
- [ ] `main.js` é módulo, e cada `init()` checa se o elemento existe.
- [ ] `<head>` com charset, viewport, title, description e og.
- [ ] Imagem com `width`/`height` e `alt`; lazy fora da dobra.
- [ ] Console do navegador sem erro e sem 404.
- [ ] Testado em largura de celular.
- [ ] Links internos no padrão que a hospedagem serve.

## Red flags

| Pensamento | Realidade |
|---|---|
| "É só um `style` rapidinho aqui" | É o primeiro de trinta. Crie a classe agora, custa 10 segundos. |
| "Esse site é pequeno, um arquivo só resolve" | Site pequeno cresce. A pasta não custa nada hoje e evita a refatoração depois. |
| "Deixo o `<script>` inline porque é curto" | Código inline não é reusado, não é cacheado e não é revisado. Vai para `js/`. |
| "Uso `onclick`, que é mais direto" | Mistura comportamento no conteúdo e aceita só um handler. `addEventListener`. |
| "Ponho essa cor na mão, é só aqui" | Nunca é só aqui. Token no `:root`. |
| "Resolvo com `!important`" | `!important` é sintoma de seletor específico demais. Conserte o seletor. |
| "Mexo na aparência pelo `.style` no JS" | Aparência é do CSS. JS troca classe, não pinta. |
| "Funciona abrindo o arquivo no navegador" | `file://` não carrega módulo e não vale como teste. Sirva por HTTP. |
| "Depois eu organizo" | Depois o HTML tem 800 linhas e ninguém mexe. A ordem do §0 existe por isso. |
