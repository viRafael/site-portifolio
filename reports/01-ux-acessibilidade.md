# Relatório 01: UX e Acessibilidade (WCAG 2.2)

**Nota: 5,5 / 10**

Base: leitura de `page.tsx`, `globals.css`, `layout.tsx`, `Effects.tsx` e curl em localhost:3003 (título e PDF do currículo respondem 200). Razões de contraste calculadas sobre `--bg #0f1117` (fórmula WCAG de luminância relativa; as cores com alfa foram compostas sobre o fundo).

## O que está bom

- `lang="pt-BR"`, `viewport` correto, `<title>` descritivo (`layout.tsx:69,19`).
- Landmarks `aside`, `nav`, `main` presentes (`page.tsx:11,17,49`).
- Texto principal e títulos com ótimo contraste: `--heading` 15,3:1, `--text` ~12:1, laranja `#FF4800` 5,55:1, badge verde 9,09:1, chip laranja 5,08:1.
- Links externos com `rel="noopener noreferrer"`; âncoras internas com `scroll-margin-top`.
- Não removeu o outline padrão de foco (não há `outline: none` no CSS), então o foco do navegador ainda aparece.
- Layout mobile em coluna única funcional; fonte base 15px com `line-height` 1.72.
- O brilho do cursor é sutil (alfa 0,07), `pointer-events: none`, não afeta o contraste do texto e fica atrás do conteúdo (`globals.css:391-405`).

## Problemas por gravidade

### Críticos

1. **Contraste insuficiente em `--dim` (1,89:1, exige 4,5:1; falha WCAG 1.4.3).** `globals.css:11`. Usado em: itens de navegação inativos (`:92`), datas das experiências e anos dos projetos (`:199, :307`), sub-role (`:281`), footer-note e seu link (`:363, :368`). Sobre o hover do card cai para 1,93:1. É o pior problema do site: a navegação inteira e todas as datas são praticamente invisíveis.
2. **`--muted` não passa em AA (3,48:1, exige 4,5:1).** `globals.css:10`. Atinge tagline (`:75`), parágrafos de Sobre (`:165`), `exp-company`, `exp-desc`, `proj-desc` (14px, texto corrido, `:231,:237,:336`), ícones sociais (`:126`) e chips neutros (3,43:1, `:263`). Todo o corpo de texto do site falha.
3. **Navegação some no mobile e não há substituto.** `globals.css:379` (`nav { display: none; }`). Em ≤768px o usuário perde o índice de seções; não há menu, botão ou "voltar ao topo". O site é curto, mas é uma perda de orientação e os links `#experiencia` internos só existem no texto.
4. **Links de ícone sem nome acessível.** `page.tsx:78` e `:102` (ícone de link externo ao lado de "Diretor Comercial"/"Desenvolvedor Back-end"): `<a>` contendo só SVG, sem texto nem `aria-label`; leitor de tela anuncia "link" sem destino (WCAG 2.4.4, 4.1.2). Os links sociais (`:27,:33,:39`) dependem de `aria-label` em `<svg>` sem `role="img"` (suporte irregular) e de `title`, que é frágil; nomeie o `<a>`.

### Altos

5. **Sem estrutura de headings.** Não há nenhum `h1`/`h2`/`h3`: nome é `div.name` (`:13`), títulos de seção são `div.section-label` (`:53,69,166`), cargos e projetos são `div` (`:76,125,173`). Usuários de leitor de tela não conseguem navegar por títulos. Além disso `.section-label` é `display:none` no desktop (`globals.css:153`), então as `<section>` ficam sem nome nesse modo, e `display:none` tira o rótulo também da árvore de acessibilidade.
6. **Foco visível não projetado e sem skip link.** Nenhuma regra `:focus-visible` no CSS. O anel padrão do navegador existe, mas o `.socials a::after` e `.nav-item` com `::before` não têm estado de foco equivalente ao hover; sobre fundo `#0f1117` o anel padrão azul/preto de alguns navegadores tem pouco contraste (WCAG 2.4.7, 2.4.11/2.4.13 no 2.2). Falta link "Pular para o conteúdo" antes do `aside` (2.4.1): o teclado precisa atravessar nav e 3 sociais a cada visita.
7. **Links distinguíveis só por cor ou nada.** `about-text p a` e `strong` têm a mesma cor e peso (`globals.css:169-173`), sem sublinhado: "UFBA", "TITAN", "AriesLinter" são visualmente idênticos a negrito (WCAG 1.4.1). `.resume-link` (`:346`) só mostra borda no hover. O ícone `.ext` tem opacity 0,5, o que resulta em 4,03:1 (abaixo de 4,5; para ícone-informação precisa ao menos 3:1, passa, mas o link em si fica sem nome, ver item 4).
8. **Alvos de toque pequenos (WCAG 2.5.8, mínimo 24px).** Sociais: 20px + padding 6px = 32px, ok no mínimo AA, mas abaixo dos 44px recomendados e com `gap:16px`. Ícone externo de 13px (`globals.css:343`) sem padding: reprova (13x13px). Itens do nav têm altura ~32px por padding 6px, ok. Link do currículo ~21px de altura.
9. **Tamanhos de fonte muito pequenos.** 10px (`globals.css:383`, datas no mobile), 11px (chips, badges, datas, section-label: `:148,196,254,268`), 12px (nav, footer). Somado ao baixo contraste, a legibilidade cai muito.

### Médios

10. **`prefers-reduced-motion` ignorado.** `html { scroll-behavior: smooth }` (`globals.css:2`) e todas as transições (`:94,104,185,420`) não são condicionados. As animações são leves, mas o scroll suave pode incomodar usuários vestibulares (2.3.3 AAA, boa prática). O brilho do cursor se move com o mouse e não tem transição de posição, então não é um problema de movimento; sugere-se desligá-lo também sob `reduced-motion` e em `(hover: none)`.
11. **Item de nav ativo comunicado só por cor e largura da linha, sem `aria-current`.** `Effects.tsx:16` apenas alterna a classe. Leitores de tela não sabem a seção atual. Também o primeiro item já começa `active` mesmo com o hash vazio (`page.tsx:18`), e `rootMargin` `-20% / -60%` pode deixar "projetos" nunca ativo em tela alta no fim da página.
12. **`<nav>` sem `aria-label`**, `<aside>` sem rótulo; `title` usado como nome em vez de texto (`page.tsx:27,33,39`).
13. **Links que abrem em nova aba sem aviso.** `target="_blank"` em PDF, UFBA, sociais, GitHub; sem indicação textual para leitor de tela (G201). Adicione `<span class="sr-only">(abre em nova aba)</span>`.
14. **Reflow e altura fixa.** `.left { height: 100vh; position: sticky }` (`globals.css:42-47`) sem `overflow: auto`: em janela baixa (paisagem de celular acima de 768px, zoom 200% a 400%) nome, tagline, nav e sociais podem ser cortados e inalcançáveis (WCAG 1.4.10). Use `min-height`/`max-height` com `overflow-y:auto`.
15. **Cards com `:hover` mas sem foco** (`.exp-entry:hover`, `:189,298,430`) e `cursor: default`; ok semanticamente, mas o card não é interativo, e o hover sugere o contrário.
16. **`mailto:`** sem texto visível do endereço (`page.tsx:39`); usuários sem cliente de e-mail não conseguem copiar o endereço.

### Baixos

17. Listas sem semântica: `exp-list`, `proj-list`, `chip-row`, `socials` e nav são `div` (`page.tsx:70,167`); use `ul/li`. Datas com `<br />` em `div` (`:74`); use `<time>`. Chips como `span` lidos em sequência sem separador.
18. `footer-note` diz "HTML, CSS e JavaScript puro" (`page.tsx:279`), mas o site é Next.js; é texto desatualizado, e o rodapé fora de `<footer>`.
19. Cor `--orange` em hover do link (`:226`) 5,55:1 passa, mas `a:hover { color:#fff }` global (`:29`) cria saltos de cor sem outro indício.
20. `rel`/`title` no PDF: sem indicação do tipo (PDF) para o usuário além da seta.

## As 3 melhorias de maior impacto

### 1. Corrigir os tokens de cor (resolve os itens 1 e 2)

Valores sugeridos sobre `#0f1117`, todos ≥ 4,5:1:

```css
--muted: rgba(205,214,244,0.72);  /* ~7:1 */
--dim:   rgba(205,214,244,0.58);  /* ~4,9:1 */
```

Se quiser manter a hierarquia, mantenha `--dim` só para elementos decorativos (a linha do nav) e use `--muted` novo para texto. Chips neutros: `color: var(--muted)` com o novo valor passa de 3,43 para ~6:1. Ícone `.ext`: tire a opacity ou use `opacity: .8`.

### 2. Semântica e nomes acessíveis (itens 4, 5, 12, 13, 17)

- Trocar `div.name` por `<h1>`, `.section-label` por `<h2>` (visível no desktop com `.sr-only` em vez de `display:none`), cargos e projetos por `<h3>`; `<section aria-labelledby>`.
- Nomear links de ícone: `<a ... aria-label="Abrir site da TITAN (nova aba)">` e `aria-hidden="true"` nos SVG; idem sociais (`aria-label="GitHub"` no `<a>`, SVG com `aria-hidden`).
- `<nav aria-label="Seções">`, `aria-current="true"` no item ativo (em `Effects.tsx:16`, junto da classe).
- Listas reais (`ul/li`) e `<time>`.

### 3. Teclado, foco e mobile (itens 3, 6, 10, 14)

```css
:focus-visible { outline: 2px solid var(--orange); outline-offset: 3px; border-radius: 4px; }
.skip { position:absolute; left:-9999px; }
.skip:focus { left:16px; top:16px; background:var(--bg2); padding:8px 12px; z-index:10; }
.left { min-height:100vh; height:auto; max-height:100vh; overflow-y:auto; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior:auto; }
  *, *::before, *::after { transition-duration:0.01ms !important; }
  #cursor-glow { display:none; }
}
@media (hover:none) { #cursor-glow { display:none; } }
```

Adicionar `<a class="skip" href="#main">Pular para o conteúdo</a>` e `id="main"` no `<main>`. No mobile, mostrar a nav em linha horizontal (`nav{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap}`) ou sticky no topo, em vez de `display:none`; aumentar alvos de toque para ≥44px (padding nos sociais e no ícone externo).

## Resumo de medições

| Token / elemento | Razão | Mínimo AA | Resultado |
|---|---|---|---|
| `--heading` | 15,3:1 | 4,5 | passa |
| `--orange` sobre bg | 5,55:1 | 4,5 | passa |
| chip laranja | 5,08:1 | 4,5 | passa |
| badge verde | 9,09:1 | 4,5 | passa |
| `--muted` | 3,48:1 | 4,5 | falha |
| chip neutro | 3,43:1 | 4,5 | falha |
| `--dim` | 1,89:1 | 4,5 | falha |
| `--dim` sobre hover | 1,93:1 | 4,5 | falha |
| ícone `.ext` (opacity .5) | 4,03:1 | 3 (não textual) | passa |
