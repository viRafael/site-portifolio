# Portfólio de Rafael Vieira

Site pessoal em português e inglês, feito com Next.js 16 (App Router), React 19 e TypeScript. Sem biblioteca de UI: o visual é CSS próprio em `src/app/globals.css`.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | O que faz                                   |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | servidor de desenvolvimento                 |
| `npm run build`     | build de produção                           |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | gera os tipos de rota e roda `tsc --noEmit` |
| `npm test`          | testes do conteúdo (Vitest)                 |
| `npm run format`    | Prettier                                    |

O CI (`.github/workflows/ci.yml`) roda lint, typecheck, testes e build a cada push e pull request.

## Estrutura

```
src/
  app/
    [lang]/            rotas /pt e /en (layout, página, imagem OG, apple-icon)
    globals.css        tokens e estilos
    robots.ts, sitemap.ts
  components/          Sidebar, ExperienceEntry, ProjectCard, Tags, RichText, Effects
  content/             textos tipados (pt.ts, en.ts), site.ts e types.ts
  proxy.ts             redireciona / para /pt ou /en pelo Accept-Language
tests/                 testes do conteúdo
public/                favicon e currículos em PDF
```

## Editando o conteúdo

Todo o texto fica em `src/content/pt.ts` e `src/content/en.ts`. Para adicionar um projeto, acrescente um objeto em `projects.items` nos dois arquivos, com o mesmo `id`. Nas descrições use `**negrito**`, `*itálico*` e `[texto](link)`. O teste em `tests/content.test.ts` confere ids únicos, URLs válidas e paridade entre os idiomas.

Nome, e-mail, domínio e redes ficam em `src/content/site.ts`.

## Publicação

O projeto está pronto para a Vercel. O domínio usado nos metadados, no sitemap e no JSON-LD vem de `site.url`, em `src/content/site.ts`.
