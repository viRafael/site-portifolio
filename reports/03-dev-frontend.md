# Avaliação Front-end (React, Next.js, CSS, performance)

**Nota: 7,0 / 10**

`npx eslint src` e `npx tsc --noEmit` rodaram sem nenhum erro ou aviso. O JS próprio enviado ao cliente é mínimo (só `Effects.tsx`). O ponto fraco é o CSS e o HTML (duplicações, acessibilidade, código morto, dependências sobrando). Não rodei `next build`; os chunks vistos no curl são do dev server e não servem para medir o bundle de produção.

## O que está bom

- `page.tsx` e `layout.tsx` são Server Components. O único `"use client"` está em `Effects.tsx`, que renderiza `null`. É o uso mínimo correto.
- Sem risco de hidratação: `Effects` não renderiza markup, só mexe no DOM dentro de `useEffect`. O cleanup remove observer e listeners.
- `next/font/google` com `display: "swap"`, subset latin e variável CSS. Sem layout shift e sem requisição a terceiros.
- `viewport` e `metadata` usam as APIs tipadas. `lang="pt-BR"`, `colorScheme: "dark"` e `themeColor` coerentes.
- `rel="noopener noreferrer"` em todos os links externos.
- `IntersectionObserver` em vez de scroll listener para o item ativo do menu. `pointer-events: none` no glow.
- Design tokens em `:root`, layout simples com flex e grid, `min-width: 0` nos filhos de grid/flex (evita overflow).
- Sem imagens pesadas. O HTML do SSR tem ~49 KB (dev, inclui scripts de dev).

## Problemas, por gravidade

### Alta

1. **Dependências sem uso**: `lucide-react`, `tailwindcss` e `@tailwindcss/postcss` estão no `package.json:11,17,23`, mas não há nenhum import de lucide em `src/` e `globals.css` não tem `@import "tailwindcss"` (nenhum `@import` no arquivo). O `postcss.config.mjs:3` ainda roda o plugin do Tailwind sem efeito. Aumenta tempo de install e confunde. Ou remove, ou adota de fato.
2. **Acessibilidade de foco e semântica**:
   - Não existe nenhum `:focus-visible` em `globals.css`. Links, nav e ícones dependem do outline padrão, e `a { text-decoration: none }` (`globals.css:28`) deixa links no texto (`.about-text p a`) distinguíveis só por cor/peso 500.
   - Nenhum `<h1>`/`<h2>`. O nome é `div.name` (`page.tsx:13`) e os rótulos de seção são `div.section-label` (`page.tsx:53,69,166`), que ainda ficam `display: none` no desktop (`globals.css:153`). Leitores de tela e SEO ficam sem estrutura de títulos.
   - Falta `<header>` no `aside` e `<footer>` no rodapé (`page.tsx:278`). Sem skip link.
   - Ícones sociais: só `title` e `aria-label` no `<svg>` (`page.tsx:27-44`). O nome acessível deve ficar no `<a>` (`aria-label`), com o svg `aria-hidden`. O link mailto não tem texto.
3. **Contraste**: `--dim` (`globals.css:11`, 25% de opacidade sobre `#0f1117`) é usado em datas, itens de nav inativos, `.sub-role` e rodapé. Fica bem abaixo de 4,5:1. `--muted` (45%) em texto de parágrafo de 14-15px também é borderline para o corpo do texto (`.about-text p`, `.exp-desc`, `.proj-desc`).
4. **Navegação inexistente no mobile**: `nav { display: none }` (`globals.css:379`) abaixo de 768px, sem substituto. Em páginas longas não há como pular de seção. Somado a `.section-label` aparecendo só no mobile, vale mostrar uma nav horizontal compacta ou sticky.

### Média

5. **`mousemove` sem throttle e repaint de viewport inteiro**: `Effects.tsx:27-32` chama `setProperty` duas vezes por evento, sem `requestAnimationFrame`. Como `#cursor-glow` é `position: fixed; inset: 0` com `radial-gradient` que depende de `--cx/--cy` (`globals.css:391-402`), cada movimento repinta o gradiente de tela cheia (não é composited). Também roda em touch, onde não faz sentido, e sem `prefers-reduced-motion`. Correção na seção de melhorias.
6. **`mouseleave` no `document`** (`Effects.tsx:33`) não é confiável (o evento de saída da janela dispara melhor em `document.documentElement`). O glow pode ficar parado no último ponto. `transition: opacity` declarado no CSS (`globals.css:396`) nunca é usado, pois a opacidade não muda.
7. **`.left` com `height: 100vh` sticky** (`globals.css:42-52`): em telas baixas (notebook 700px, celular em paisagem acima de 768px de largura) o conteúdo, `padding: 80px 0 64px` mais nav e socials, pode estourar e ficar cortado sem scroll, pois é sticky. Use `100dvh`, `min-height`/`overflow:auto`, ou reduza padding com `@media (max-height: ...)`.
8. **Item ativo do menu fica fixo**: `rootMargin: "-20% 0px -60% 0px"` (`Effects.tsx:19`). A seção "Projetos" é a última e curta; no fim da página, ou em telas grandes, pode nunca entrar na faixa de 20%-40% e o item "Projetos" não ativa. Além disso o estado inicial `active` em "Sobre" é fixo no JSX (`page.tsx:18`). Manipular `classList` de elementos renderizados pelo React funciona hoje (não re-renderiza), mas é frágil. Melhor transformar a nav em Client Component com `useState`, ou usar `aria-current` + seletor CSS.
9. **Conteúdo e marcação duplicados no JSX**: o SVG de link externo aparece 4 vezes (`page.tsx:79,103,231,256`), os chips e cards repetem a mesma estrutura 9 vezes. Os dados estão hard-coded, e a indentação de `page.tsx:7-283` está quebrada (parece HTML colado, com linhas vazias onde havia comentários). Extrair `data` + componentes (`ExperienceEntry`, `ProjectCard`, `Chip`, `ExternalIcon`) reduz o arquivo e facilita manutenção. O repositório já tinha `src/data/portfolio.ts` e componentes, hoje deletados no git status.
10. **Metadata incompleta para compartilhamento**: sem `metadataBase`, sem `openGraph.images`/`twitter.images` (o card `summary_large_image` fica sem imagem), sem `alternates.canonical`, sem `robots`/sitemap. O `url` está em `layout.tsx:42`, mas sem `metadataBase` o Next avisa e resolve URLs relativas contra localhost. O título usa `·` e não há `lang` alternativo, apesar de existir `curriculo-ingles.pdf` em `public/` sem link.
11. **Texto do rodapé incorreto**: `page.tsx:279` diz "Construído com HTML, CSS e JavaScript puro", mas o site é Next/React. Também o email `contato@rafaelvieira.dev` e o domínio `rafaelvieira.dev` precisam existir de fato.

### Baixa

12. **CSS duplicado ou morto** (`globals.css`):
    - `.wrapper` declarado em 32 e 405.
    - `.socials a` em 125 e 408; `!important` em 423 só existe por causa dessa ordem. Mesclar elimina o `!important`.
    - `.exp-entry`/`.proj-card` com `transition` e `border` duas vezes (185, 295 e 426-432). `.exp-entry:hover { border-color }` (191) é sobrescrito. `cursor: default` (186) é redundante.
    - `section { transition: none }` (388) é código morto, junto com o comentário "Smooth scroll active highlight".
    - `flex-shrink: 0` em `.exp-date` (202) não faz efeito dentro de grid.
    - `--bg2` (6) e `--orange-bg` parcialmente sem uso; `--bg2` nunca é referenciado.
    - `.nav-item` tem `text-decoration: none` e `transition: color` repetidos do `a` global.
    - `.exp-desc` e `.about-text p` repetem `line-height` herdado do body (1.72).
    - Seletor global `nav` (81, 379) e `section` (141): frágeis, melhor usar classes.
    - Os 2 `@media` do arquivo é só 1 (`max-width: 768px`). Sem tratamento para 360px de largura mínima do `.exp-date` (`white-space: nowrap`), embora no mobile vire 1 coluna.
13. **`scroll-behavior: smooth`** (`globals.css:2`) sem `@media (prefers-reduced-motion: reduce)`. Nenhuma regra de reduced-motion em todo o CSS.
14. **Estilos inline repetidos**: `style={{ color: "var(--heading)" }}` em `page.tsx:108,131,236`. Deveria ser uma classe (`.exp-desc strong, .proj-desc strong`).
15. **Arquivos sobrando**: `public/file.svg`, `globe.svg`, `next.svg`, `window.svg` (template padrão) e `rafaelvieira-v2.html` na raiz (não ignorado pelo git). `next.config.ts` está vazio com comentário placeholder, aceitável.
16. **Compatibilidade de navegadores**: tudo usado é amplamente suportado (grid, flex, `inset`, `radial-gradient`, custom properties, IntersectionObserver). `inset` precisa de Safari 14.1+, aceitável. `100vh` no iOS Safari causa salto da barra de endereço (ver item 7). O `-webkit-font-smoothing` não tem efeito fora do macOS. Falta `-webkit-text-size-adjust`, menor.
17. **Hover só em desktop**: `.exp-entry:hover`, `.nav-item:hover` sem `@media (hover: hover)`, causando "hover preso" em toque.
18. `target="_blank"` no PDF do currículo sem aviso de nova aba/`download`; links externos sem indicação para leitores de tela.

## As 3 melhorias de maior impacto

### 1. Acessibilidade: foco, títulos, contraste, nav mobile

```css
:focus-visible { outline: 2px solid var(--orange); outline-offset: 3px; border-radius: 4px; }
:root { --dim: rgba(205,214,244,0.55); --muted: rgba(205,214,244,0.68); }
.about-text p a, .footer-note a { text-decoration: underline; text-underline-offset: 3px; }
```

No JSX: `div.name` vira `<h1 className="name">`, `.section-label` vira `<h2>` (e use `.sr-only` no desktop em vez de `display:none`), `aside` ganha `<header>`, rodapé vira `<footer>`. Nos ícones: `<a aria-label="GitHub">` com `<svg aria-hidden="true">`. Adicionar skip link e exibir uma nav horizontal no mobile em vez de `display:none`.

### 2. Efeito de cursor performático e opcional

```tsx
useEffect(() => {
  const glow = document.getElementById("cursor-glow");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (!glow || !fine.matches || reduce.matches) return;
  let raf = 0, x = 0, y = 0;
  const move = (e: PointerEvent) => {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      glow.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
    });
  };
  const leave = () => glow.style.opacity = "0";
  const enter = () => glow.style.opacity = "1";
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("mouseleave", leave);
  document.documentElement.addEventListener("mouseenter", enter);
  return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("mouseleave", leave);
    document.documentElement.removeEventListener("mouseenter", enter); };
}, []);
```

CSS: `#cursor-glow { position: fixed; top:0; left:0; width:600px; height:600px; background: radial-gradient(circle, rgba(255,72,0,.07), transparent 70%); will-change: transform; transition: opacity .4s; }`. Move só por `transform`, composited na GPU, sem repaint de tela cheia, e `z-index` fica coerente.

### 3. Limpeza de dependências, CSS e estrutura do JSX

- `npm rm lucide-react tailwindcss @tailwindcss/postcss`, apague `postcss.config.mjs` (ou adote Tailwind de verdade com `@import "tailwindcss";`). Apague `public/{file,globe,next,window}.svg` e `rafaelvieira-v2.html`.
- Mesclar os blocos duplicados de `.wrapper`, `.socials a`, `.exp-entry, .proj-card`; remover `!important`, `section{transition:none}`, `--bg2`, `flex-shrink`. Unificar `.exp-*`/`.proj-*` numa base `.entry` com modificadores. Adicionar `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } * { transition: none !important } }` e usar `@media (hover:hover)` para hovers.
- Extrair dados e componentes: `src/data/portfolio.ts` + `<Entry>`, `<Chip>`, `<ExternalIcon>` (Server Components, sem `"use client"`). Mover a nav ativa para um pequeno Client Component `<Nav />` com estado em vez de `classList`. Corrigir o texto do rodapé e completar `metadataBase` + imagem OG.
