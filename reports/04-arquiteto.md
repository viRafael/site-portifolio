# Avaliação de arquitetura: site-portifolio

Nota: **4,5 / 10**

## Contexto

O site foi reduzido de um app componentizado (Hero, Projects, Terminal, LanguageContext, data/portfolio.ts, i18n) para uma página única de 286 linhas, convertida de `rafaelvieira-v2.html`. O visual está limpo e enxuto, mas a arquitetura regrediu: o conteúdo voltou a ser JSX fixo, o i18n e a camada de dados foram deletados, e a documentação e as dependências ficaram no estado do projeto anterior.

## O que está bom

- Server Component por padrão. Só `Effects.tsx` é `"use client"`, e ele não renderiza nada. Isso entrega HTML estático, ótimo para SEO e desempenho.
- `layout.tsx` está correto: `metadata`, `viewport` separado, `next/font` com `display: swap`, `lang="pt-BR"`, Open Graph e Twitter card.
- `Effects.tsx` faz cleanup correto de observer e listeners.
- Links externos usam `rel="noopener noreferrer"`.
- TypeScript `strict`, alias `@/*`, ESLint com config oficial do Next. Rodar `lint` é possível.
- CSS com tokens em `:root` (`--bg`, `--text`, `--orange`) e um breakpoint mobile simples.
- `.gitignore` adequado (`.env*`, `.next`, `*.tsbuildinfo`, `next-env.d.ts`).
- Tamanho pequeno: a página é fácil de entender de uma vez.

## Problemas, por gravidade

### Alta

1. **Conteúdo acoplado à apresentação.** Todo o texto, as datas, os chips e os links estão em JSX (`src/app/page.tsx:52-275`). Adicionar um projeto exige copiar 18 a 22 linhas de markup (`page.tsx:170-185`) e editar à mão. Há 5 projetos e 4 experiências com a mesma estrutura repetida, sem nenhum componente. O padrão `proj-card` aparece 5 vezes e `exp-entry` 4 vezes. Isso é a violação mais visível de DRY do repositório.
2. **Troca de idioma impossível.** O `LanguageContext` e o `data/portfolio.ts` foram deletados (status `D`). Existem `public/curriculo-ingles.pdf` e `curriculo-portugues.pdf`, mas o link só aponta para o português (`page.tsx:159`). Para um aluno da UFBA que busca vagas e pesquisa internacional, perder o EN é um prejuízo real. Não há `[locale]`, dicionário nem `lang` dinâmico (`layout.tsx:70`).
3. **Rodapé afirma algo falso.** `page.tsx:279` diz "Construído com HTML, CSS e JavaScript puro". O projeto é Next.js 16 com React 19 e TypeScript. Quem lê o código ou inspeciona a página percebe a contradição, e ela mina a credibilidade técnica do autor.
4. **Documentação desatualizada ou genérica.**
   - `README.md` é o template do `create-next-app` sem alteração (aponta para `app/page.tsx`, porta 3000, "Geist", deploy na Vercel). Não diz o que é o projeto, como rodar, como editar conteúdo nem como publicar.
   - `DESIGN.md` descreve o design antigo "Kinetic Syntax": âmbar `#F59E0B`, fundo `#0B0B0C`, Geist e JetBrains Mono, widget Terminal (linhas 167 e 187), IDs de projeto do Stitch. O site atual usa laranja `#FF4800`, fundo `#0f1117`, Inter e não tem terminal (`globals.css:4-17`, `layout.tsx:5`). O documento é ativamente enganoso.
   - `AGENTS.md` é o aviso automático do `next dev`. Não há instruções reais do projeto.
5. **Sem testes, sem CI, sem estratégia de deploy declarada.** Não existe `.github/`, nenhum script `test`, nenhum `typecheck`, nenhum teste de link ou de build. Nada impede que um commit quebre o site. O deploy não é descrito em lugar algum, embora a URL canônica `https://rafaelvieira.dev` esteja em `layout.tsx:42`.

### Média

6. **Tailwind instalado e não usado.** `package.json` tem `tailwindcss` e `@tailwindcss/postcss`, e `postcss.config.mjs` o ativa. Mas `globals.css` não tem `@import "tailwindcss"` e todo o estilo é CSS global manual (432 linhas, classes globais como `.name`, `.role`, `.left`, `.right`). O PostCSS roda à toa e o config engana quem lê o projeto. Escolha um caminho: remover o Tailwind ou migrar para ele.
7. **`lucide-react` sem uso.** Nenhum import em `src/` (`package.json`: `lucide-react`). Os ícones são SVG inline copiados à mão: o SVG do GitHub ocupa a linha 29 sozinho e o ícone de link externo é repetido 6 vezes (`page.tsx:79`, `103`, `231`, `256`). Ou usa a lib ou a remove.
8. **Estado da UI manipulado fora do React.** `Effects.tsx:12` e `:92` alteram `classList` de elementos encontrados por `querySelector` com seletores de CSS (`.nav-item[href="#..."]`), e o `#cursor-glow` é buscado por id. Existe um acoplamento implícito e frágil entre `page.tsx`, `Effects.tsx` e `globals.css`: renomear uma classe quebra o destaque da navegação sem erro de compilação. A lista `SECTIONS` (`Effects.tsx:4`) duplica os `href` e os `id` do `page.tsx`. Além disso, o `active` inicial do "Sobre" está fixo no JSX (`page.tsx:18`).
9. **Estado do git inconsistente.** As deleções estão staged e as modificações não. `src/components/` aparece como não rastreado, e `rafaelvieira-v2.html` (25 KB) e `reports/` estão soltos na raiz. O HTML-fonte é um segundo "source of truth" que vai divergir do `page.tsx`. O histórico mostra o commit "fix: remocao dos imports velhos", mas o working tree não é commitável como está.
10. **Sobras no `public/`.** `file.svg`, `globe.svg`, `next.svg` e `window.svg` são assets do template e não são referenciados. `favicon.svg` é o único usado.
11. **`page.tsx` com indentação e linhas em branco herdadas da conversão de HTML** (comentários HTML apagados deixaram linhas vazias e recuo inconsistente, `page.tsx:7-12`, `24`, `47`, etc.). O arquivo não passa por um formatador. Não há Prettier nem script `format`.
12. **Acessibilidade e UX.**
    - `<nav>` é ocultado no mobile (`globals.css:372` e seguintes, `nav { display: none; }`), então não há navegação por seções no celular.
    - Falta `prefers-reduced-motion` para `scroll-behavior: smooth` (`globals.css:2`) e para o efeito de glow.
    - Os ícones sociais dependem de `title` e `aria-label` em SVG, o que costuma ser lido de forma duplicada.
    - Não há `<h1>`/`<h2>`: tudo é `div` (`.name`, `.section-label`), o que prejudica leitores de tela e SEO. O `section-label` deveria ser `h2`.

### Baixa

13. **Metadados duplicados e longos.** Três descrições diferentes para o mesmo texto (`layout.tsx:20`, `:40`, `:50`) e o título repetido três vezes, sem constante compartilhada. Sem `metadataBase`, sem imagem OG (`summary_large_image` sem `images`), sem `sitemap`/`robots`.
14. **E-mail e domínio hardcoded** (`page.tsx:39`, `layout.tsx:42`). Mover para uma constante de site.
15. **`next.config.ts` vazio** e `tsconfig` com `target: ES2017` (padrão do template). Não é problema, mas nada foi pensado. Considere `output` conforme o deploy escolhido.
16. **Versões:** `next` e `react` estão pinados (`16.3.4`, `19.2.8`), mas o restante usa `^`. Há `@types/node ^20` com Node provavelmente mais novo. Sem campo `engines` ou `.nvmrc`.
17. **Tipografia:** `body` usa `font-size: 15px` fixo e as classes mobile usam `10px` (`.exp-date`, `.proj-year`), abaixo do legível.

## O que o projeto comunica sobre o rigor do autor

Para um candidato a back-end com pesquisa em qualidade de software (test smells, linters, CI/CD), o repositório contradiz a mensagem do site: sem testes, sem CI, sem linter de formatação, README de template, DESIGN.md de outro site, rodapé errado sobre a stack, dependências sobrando. Um recrutador técnico que abrir o GitHub verá a lacuna entre o discurso ("arquitetura modular pensada para escalar", `page.tsx:212`) e a prática. Para o público-alvo, o repositório é parte do portfólio.

## As 3 melhorias de maior impacto

### 1. Separar conteúdo de apresentação (dados tipados + componentes)

Mova todo o texto para módulos de dados tipados e crie 4 componentes. Adicionar um projeto vira acrescentar um objeto num array.

```
src/
  app/
    layout.tsx
    page.tsx              # só compõe seções (~40 linhas)
    globals.css
    robots.ts / sitemap.ts
  components/
    layout/  Sidebar.tsx  SectionNav.tsx  Footer.tsx
    sections/ About.tsx  Experience.tsx  Projects.tsx
    ui/      Chip.tsx  Badge.tsx  ExternalLink.tsx  Icon.tsx
    effects/ ScrollSpy.tsx  CursorGlow.tsx
  content/
    types.ts              # Project, Experience, Social, SiteConfig
    site.ts               # nome, e-mail, URL, redes
    pt/ about.ts experience.ts projects.ts
    en/ about.ts experience.ts projects.ts
  lib/
    i18n.ts               # getDictionary(locale)
```

Tipos mínimos:

```ts
export type Project = {
  year: number;
  name: string;
  href?: string;
  badge?: string;
  description: string;       // aceitar ReactNode ou markdown simples
  tags: { label: string; primary?: boolean }[];
};
```

Resultado: `page.tsx` mapeia `projects.map(p => <ProjectCard key={p.name} {...p} />)`, e o card único substitui as 5 cópias. O ícone de link externo vira `ExternalLink.tsx` (e usa `lucide-react`, que hoje está sobrando).

### 2. Restaurar o i18n de forma simples (PT/EN) com rotas

Sem Context nem estado de cliente: use o roteamento do App Router com segmento dinâmico, e os dicionários da pasta `content/`.

```
src/app/[lang]/layout.tsx   # <html lang={lang}>, metadata por idioma
src/app/[lang]/page.tsx     # carrega content/{lang}
src/proxy.ts                # redireciona / para /pt ou /en (Accept-Language)
```

Verifique em `node_modules/next/dist/docs/` as convenções desta versão (`generateStaticParams`, `params` assíncrono, nome do arquivo de interceptação) antes de implementar, como o `AGENTS.md` manda. Benefícios: HTML estático por idioma, `hreflang` correto, e o link do currículo escolhe `curriculo-ingles.pdf` ou `curriculo-portugues.pdf` a partir do dicionário. O seletor PT/EN no sidebar é um `<Link>` comum.

### 3. Higiene de engenharia: docs, deps, qualidade e deploy

- **README real:** o que é, stack, `npm run dev`, como adicionar projeto (`content/pt/projects.ts` e `content/en/projects.ts`), como publicar.
- **DESIGN.md:** reescrever a partir do `globals.css` atual (tokens `--bg`, `--orange`, Inter) ou apagar. Documento errado é pior que nenhum.
- **AGENTS.md:** acrescentar as convenções reais do repo sob o bloco gerado, sem remover o bloco.
- **Dependências:** remover `lucide-react` ou usá-la; remover `tailwindcss` e `@tailwindcss/postcss` e `postcss.config.mjs`, ou adotar o Tailwind de verdade. Apagar `public/{file,globe,next,window}.svg` e `rafaelvieira-v2.html`.
- **Scripts:** `"typecheck": "tsc --noEmit"`, `"format": "prettier --write ."`, `"test": "vitest run"`.
- **Testes mínimos:** um teste de dados (cada projeto com `name`, `year` e `tags`, URLs válidas) e um smoke test de render do `page`. Opcional: Playwright com um teste de navegação e axe para acessibilidade.
- **CI:** `.github/workflows/ci.yml` com `npm ci`, `lint`, `typecheck`, `test`, `build` em cada PR. Deploy na Vercel com preview por PR e domínio `rafaelvieira.dev`.
- **Correções rápidas:** trocar o rodapé de `page.tsx:279` por algo verdadeiro ("Next.js, React e TypeScript"), usar `<h1>`/`<h2>`, adicionar `prefers-reduced-motion`, `metadataBase` e imagem OG, e um `.nvmrc` com `engines`.

## Resumo de prioridade

1. Rodapé falso, README e DESIGN.md desatualizados: correção de 15 minutos, maior retorno de credibilidade.
2. Extrair dados e componentes: pré-requisito para tudo o mais.
3. i18n por rota, CI e testes: transformam o repositório em evidência do rigor que o site promete.
