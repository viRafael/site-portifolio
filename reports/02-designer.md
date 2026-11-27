# Avaliação de Design: Portfólio Rafael Vieira

**Nota: 6,5 / 10**

Base sólida, limpa e legível, mas muito próxima do template "Brittany Chiang" (lateral fixa + lista de experiência + chips). Falta marca própria, o laranja quase não aparece e há contraste fraco em textos importantes.

## O que está bom

- Estrutura de duas colunas com lateral sticky clara, boa para leitura e escaneabilidade (globals.css:42-52).
- Inter bem aplicada no nome: 36px/700 com tracking negativo e line-height 1.1 (globals.css:56-63). Boa âncora.
- Espaçamento consistente: grid 100px + 1fr, padding 18/20, raio 10, gap 4 repetidos em exp e proj (globals.css:179, 289). Ritmo previsível.
- Hover contido e elegante: cartão ganha superfície sutil e borda, nav alonga a linha (globals.css:98-115, 426-432).
- Nav ativa via IntersectionObserver (Effects.tsx:12-24), com feedback visual real.
- Glow do cursor em laranja a 7% (globals.css:391-402) é sutil e dá vida sem poluir.
- Mobile funciona: empilha, esconde a nav, mostra labels de seção (globals.css:372-385). Texto legível em 375px.
- Paleta escura azulada com laranja como acento: coerente e sóbria.

## Problemas por gravidade

1. **Contraste insuficiente em texto informativo** (alto). `--dim` rgba(205,214,244,0.25) sobre #0f1117 fica em torno de 2:1; é usado em datas, anos, sub-role, nav inativa e rodapé (globals.css:11, 92, 199, 307, 282, 363). `--muted` a 0.45 (cerca de 4:1) é usado em todo o corpo do texto e descrições (globals.css:165, 230, 237, 336), abaixo do AA para 14-15px. O texto principal do "Sobre" é o mais apagado do site. Falha de acessibilidade e de hierarquia.
2. **Aparência de template / pouca personalidade** (alto). Lateral fixa, nav com traço, chips arredondados e cartões com hover são padrões muito reconhecíveis. Nada visual conta a história única dele (pesquisa + back-end + comercial). Não há imagem, foto, diagrama, número de destaque nem elemento de marca (globals.css inteiro; page.tsx:11-46).
3. **Laranja subaproveitado e semanticamente confuso** (médio-alto). A cor de marca aparece só em hovers e chips. O chip laranja marca a 1-2 primeiras tags, mas o critério não é claro (page.tsx:88-92, 111-116: "Liderança de equipe" laranja e "Gestão comercial" neutro, sem lógica visível). Em repouso a página é praticamente monocromática azul-cinza. Além disso, o verde do `.badge` (globals.css:266-276) cria uma segunda cor de destaque que briga com o laranja.
4. **Seção Sobre sem título no desktop e sem hierarquia entre blocos** (médio). `.section-label` é `display:none` no desktop (globals.css:153). O usuário vê três parágrafos soltos, depois experiência começa sem separador. O "Sobre" é uma parede de texto de cerca de 150 palavras em cinza apagado, sem ênfase ao fato mais forte (SBES, menção honrosa) (page.tsx:55-63). Os títulos de seção só existem no mobile, criando experiências diferentes.
5. **Lateral com tagline discreta e vazio vertical** (médio). Tagline de 14px/muted com max-width 280px (globals.css:72-77) é o gancho do site e some. A lateral tem grande espaço morto entre nav e socials, e o conteúdo da direita não tem relação visual com ela. Nenhum CTA (e-mail, currículo) na lateral: o PDF fica enterrado no fim de Experiência (page.tsx:159).
6. **Escala tipográfica rasa e miúda** (médio). Tudo gira em 11/12/13/14/15px; só o nome sai disso. Pesos 600 em quase tudo (chip, título, data, nav). Falta um degrau intermediário (por exemplo 20-24px para títulos de cartão ou do tagline). Datas e chips a 11px e uppercase com tracking, ruins em mobile (globals.css:195-204, 249-259, 383 reduz a data para 10px).
7. **Cartões de projeto sem link visual nem destaque** (médio). Só dois dos cinco projetos têm link; os demais parecem clicáveis pelo hover (efeito de card) mas não são, e `cursor: default` só existe em exp (globals.css:186). Falta marcar o projeto principal (AriesLinter) com destaque proporcional ao seu peso (page.tsx:225-247). Cinco cartões com mesmo peso visual.
8. **Chips em excesso** (médio-baixo). 5 a 7 chips por item, quase todos neutros e iguais; viram ruído e repetem tecnologias já ditas no texto (NestJS aparece em 4 lugares) (page.tsx:87-92, 110-117, 177-183, 262-270).
9. **Inconsistências menores** (baixo).
   - `.ext` com opacity 0.5 e ícone de link a 13px com estilos duplicados em `.ext svg` e inline `width={13}` (globals.css:342-343; page.tsx:231, 256).
   - Estilos inline repetidos `style={{ color: "var(--heading)" }}` (page.tsx:108, 131, 236) em vez de classe.
   - Regra duplicada de `transition` e `border` em `.exp-entry, .proj-card` (globals.css:185, 295, 426-432), e `.exp-entry:hover` com `border-color` antes de existir borda.
   - `.socials a` redefinido em dois blocos com `!important` (globals.css:125-131, 408-423).
   - Ícones sociais 20px com padding 6px: alvo de toque de 32px, abaixo dos 44px recomendados no mobile.
   - Falta `:focus-visible` em qualquer link, nav ou ícone (globals.css, nenhuma ocorrência). Problema de acessibilidade por teclado.
   - Sem `prefers-reduced-motion` para o glow e smooth scroll (globals.css:2, 391).
10. **Rodapé** (baixo). A frase "Construído com HTML, CSS e JavaScript puro" contradiz o fato de ser Next.js/React (page.tsx:279), o que fere credibilidade de um dev sênior. Texto a 12px e `--dim`, quase ilegível.
11. **Mobile** (baixo-médio). A lateral vira cabeçalho estático e a nav some: sem menu, sem navegação entre seções em telas pequenas (globals.css:379). Espaço morto de cerca de 100px entre redes sociais e "Sobre" (padding-bottom 32 + padding-top 48 + `.socials` padding-top 40). O badge de dev do Next aparece sobre o texto (só em desenvolvimento).
12. **Título e foco do hero** (baixo). "Backend Developer · Full-Stack" em 15px/600 mistura dois posicionamentos; para quem quer ser lido como back-end sênior, o "Full-Stack" dilui (page.tsx:14).

## As 3 melhorias de maior impacto

### 1. Corrigir contraste e criar uma hierarquia tonal de 3 níveis
Sem mudar a estética, mude os tokens:
- `--text` (corpo principal): rgba(205,214,244,0.78) ou #aab3cc, usado no Sobre e nas descrições.
- `--muted`: 0.60 (≈ 6:1), para empresa/subtítulos.
- `--dim`: 0.42 (≈ 4,5:1), só para datas, anos e rodapé.
- Exiba o título "Sobre" também no desktop (remova `display:none` de globals.css:153) ou use um mini-cabeçalho de seção, para que as três seções tenham ritmo igual em todos os breakpoints.
- Adicione `:focus-visible { outline: 2px solid var(--orange); outline-offset: 3px; }` global.

### 2. Dar assinatura de marca ao laranja e ao hero
- Use o laranja com intenção: um ponto ou barra de 2-3px no item ativo da nav, no ano/data do item mais recente, e um único destaque no nome (por exemplo o ponto final ou um sublinhado curto). Remova o verde do badge (use o laranja outline ou neutro) para ter um único acento.
- Reescreva a hierarquia do hero: tagline a 18-20px, peso 500, cor `--heading`, max-width 320px, no lugar do cinza de 14px. É a frase mais importante do site.
- Adicione dois CTAs reais na lateral: "Currículo (PDF)" e "contato@rafaelvieira.dev", abaixo da nav, com hover laranja.
- Inclua um elemento de diferenciação baseado em fatos: uma linha de "números" (SBES 2025, menção honrosa 2026, 60+ leads, 17 regras de linter) em tipografia grande (28-32px, peso 700, tabular-nums). Isso quebra o aspecto de template e comunica senioridade com prova.

### 3. Hierarquizar projetos e reduzir o ruído
- Dê ao AriesLinter um cartão destacado (primeiro da lista, título 18px, borda esquerda laranja ou fundo `--surface` permanente), pois é o ativo mais forte (publicação e prêmio).
- Limite chips a 3-4 por item e deixe só uma tag em laranja (a tecnologia-chave) com critério fixo.
- Torne todo o cartão clicável (ou remova o hover quando não há link; `cursor: default`) e mostre a seta "↗" no hover. Para projetos sem link público, indique "Privado" em chip neutro.
- Subir a escala tipográfica: título de cartão 16-17px/600, descrição 14,5px, e adicionar 8-12px extra entre cartões (gap 4 é pouco; o hover já separa visualmente, mas o repouso fica compacto).

## Ajustes rápidos adicionais

- Corrigir a frase do rodapé (diga "Next.js e TypeScript").
- Ampliar áreas de toque dos ícones sociais para 44px no mobile e adicionar `aria-label` nos links (hoje o rótulo está no svg, não no link).
- Adicionar mini-nav mobile (barra fixa com 3 âncoras ou menu).
- Respeitar `prefers-reduced-motion` desligando glow e smooth scroll.
- Consolidar blocos duplicados do CSS (socials, transition, border dos cartões).
