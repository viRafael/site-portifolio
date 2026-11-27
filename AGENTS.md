<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Convenções do projeto

- Todo o texto do site fica em `src/content/pt.ts` e `src/content/en.ts`. Mudou um, mude o outro (o teste `npm test` confere a paridade). Não escreva texto direto no JSX.
- Não use o caractere travessão longo em nenhum texto do site.
- O laranja (`--orange`) é o único acento. Todo texto precisa de contraste mínimo de 4,5:1. Veja `DESIGN.md`.
- Antes de concluir uma mudança, rode `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.
- Rotas ficam em `src/app/[lang]`. O layout raiz é o de `[lang]`.
- Contexto, decisões do dono e pendências: leia `CONTEXT.md` antes de mudar conteúdo ou posicionamento.
