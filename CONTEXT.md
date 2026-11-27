# Contexto do projeto

Documento para quem (pessoa ou agente) for mexer neste repositório sem ter acompanhado a conversa que o criou. Complementa o `README.md` (como rodar), o `DESIGN.md` (sistema visual) e o `AGENTS.md` (convenções). Aqui ficam as decisões, os fatos do conteúdo e o que ainda está em aberto.

## O que é

Portfólio pessoal de **Rafael Vieira**, em português e inglês. Next.js 16 (App Router), React 19, TypeScript, CSS próprio. Sem biblioteca de UI e sem Tailwind. Rotas `/pt` e `/en`; `/` redireciona pelo `Accept-Language` (`src/proxy.ts`).

O site é a versão "v2" de um protótipo em HTML puro, que foi portado para o Next e depois refatorado. O HTML original foi apagado de propósito. O histórico está no git.

## Posicionamento (decisões do dono)

- Cargo exibido: **Desenvolvedor full-stack**, com foco em NestJS no back-end. Não declarar o que ele busca (estágio, júnior etc.).
- Os cargos da experiência continuam como eram ("Desenvolvedor Back-end", "Diretor Comercial", "Bolsista de Iniciação Científica").
- Não usar o caractere travessão longo em nenhum texto.
- Sem cards de números, sem destaque especial para nenhum projeto, sem botão de baixar currículo na lateral, sem botão "Falar comigo" e sem o e-mail escrito na lateral. Tudo isso foi tentado e removido a pedido.
- O currículo em PDF só é acessível pelo link "Currículo completo em PDF" no fim da seção Experiência, alinhado à direita. O link escolhe o PDF do idioma (`public/curriculo-portugues.pdf` ou `public/curriculo-ingles.pdf`).
- Contato: ícones no fim da lateral (e-mail, GitHub, LinkedIn) e botão de idioma PT/EN.

## Fatos do conteúdo e de onde vieram

Informados pelo dono (tratar como verdade, não inventar além disso):

- Estudante de Sistemas de Informação na UFBA desde 2024, em Salvador (BA).
- **TITAN**, empresa júnior de Engenharia da Computação da UFBA:
  - Desenvolvedor back-end desde jan. 2025 (NeoTributarIA em NestJS, Node.js e TypeScript, e o ERP interno).
  - Diretor Comercial desde nov. 2025, com trajetória Consultor → Gerente → Diretor Comercial. **Lidera uma equipe de 9 pessoas e a área bateu recorde de faturamento.**
- **Aries Lab (UFBA)**: bolsista PIBIC/CNPq desde set. 2024. Principal entrega: o **AriesLinter**.
- **AriesLinter**: linter em tempo real com 17 regras para test smells em Java, para VS Code e IntelliJ, compatível com CI/CD. Artigo "AriesLinter: Sniffing Test Smells Before They Happen" apresentado no **SBES 2025**, artefato no Zenodo. **Menção honrosa no CTIC** (sem nome de prêmio e sem ano). Repositório: github.com/viRafael/arieslinter. O número de regras e a estrutura foram conferidos no repositório.
- **ERP Comercial Titan**: projeto fechado, usado no dia a dia. Resultados: a prospecção ativa e a geração de leads, antes feitas à mão em cerca de 3 horas, passaram a levar 3 minutos. A reunião semanal, antes confusa e de 1h30, passou a durar 30 minutos sem perder informação.
- **Panorama Marcos**: plataforma SaaS de mercado financeiro por assinatura, em equipe de 3 devs, onde o dono fez todas as frentes: microserviço em Go com Redis, back-end em NestJS e front-end em Next.js 16. Dados por WebSocket, chat, resumo diário com IA e calendário econômico.
- **NeoTributarIA**: SaaS tributário com APIs de IA, back-end NestJS. Site: neotributaria.com.br.
- **API de Agendamento**: repositório github.com/viRafael/API-Servicos. O dono confirmou que o texto (JWT, Google Calendar, Socket.io, Stripe com webhooks, Bull e Redis) está correto, mesmo que a análise automática não tenha achado Socket.io no README.
- E-mail `contato@rafaelvieira.dev` e domínio `rafaelvieira.dev` existem (confirmado pelo dono).
- Anos dos projetos: Panorama, NeoTributarIA e ERP em 2026; AriesLinter em 2025; API de Agendamento em 2024. A lista vai do mais recente para o mais antigo.

Escolhas editoriais minhas, que o dono pode revisar: o resumo do topo, a tagline ("Desenvolvo back-ends em NestJS e pesquiso como testar melhor o código que escrevo"), a explicação de "empresa júnior" e os chips de cada item (no máximo 4 ou 5, um laranja por item). O texto em inglês é tradução minha e não foi revisado pelo dono.

## Estrutura

```
src/
  app/
    [lang]/          layout raiz, página, opengraph-image, apple-icon
    globals.css      todos os estilos e tokens
    robots.ts, sitemap.ts
  components/        Sidebar, ExperienceEntry, ProjectCard, Tags, RichText, Icons, Effects
  content/           pt.ts, en.ts (todo o texto), types.ts, site.ts (nome, e-mail, domínio, redes)
  proxy.ts           redireciona / para /pt ou /en
tests/content.test.ts
reports/             9 relatórios de análise por persona (ver abaixo)
```

- Todo texto vive em `src/content/pt.ts` e `src/content/en.ts`, com a mesma estrutura nos dois. O teste confere ids únicos, URLs válidas, ausência de travessão longo, título de até 70 caracteres e paridade entre idiomas.
- Descrições aceitam `**negrito**`, `*itálico*` e `[texto](link)` (componente `RichText`). Links externos abrem em nova aba com aviso para leitor de tela.
- `Effects.tsx` é o único Client Component. Cuida da navegação ativa ao rolar (`aria-current`) e do brilho do cursor, que só existe com mouse e sem `prefers-reduced-motion`, e se move por `transform` com `requestAnimationFrame`.
- O Next 16 tem convenções novas (por exemplo `proxy.ts` no lugar de `middleware`). Consulte `node_modules/next/dist/docs/` antes de mexer em rotas, metadados ou geração de imagens.

## Design

Detalhes em `DESIGN.md`. Resumo: tema escuro, laranja `#FF4800` como único acento, Inter, lateral fixa de duas colunas que vira cabeçalho no celular. Todo texto com contraste mínimo de 4,5:1. O brilho do cursor mede 1000px e usa laranja a 18% de opacidade (foi aumentado a pedido, porque estava fraco).

## Qualidade e CI

```bash
npm run lint
npm run typecheck   # next typegen && tsc --noEmit
npm test            # Vitest, 9 testes
npm run build
npm run format      # Prettier
```

O CI (`.github/workflows/ci.yml`, actions v7, Node 22 via `.nvmrc`) roda lint, typecheck, testes e build a cada push e pull request. Estava passando no último push.

Ao verificar o resultado no navegador, o servidor de desenvolvimento e o `next build` disputam a pasta `.next`. Pare o `next dev` antes de rodar o build.

## Os relatórios em `reports/`

Em novembro de 2026 foram rodadas 9 análises, uma por persona (UX e acessibilidade, designer, front-end, arquiteto, recrutadora sem experiência técnica, tech recruiter, back-end sênior, copy, SEO). Notas entre 4,5 e 7,0. Eles descrevem o site **antes** das correções e servem como histórico, não como estado atual. Várias críticas já foram resolvidas (headings, contraste, foco, SEO, rodapé, estrutura de dados, idiomas, documentação, CI). Um achado do relatório de back-end estava errado e foi desmentido pelo dono (Socket.io na API de Agendamento).

## Em aberto

- **Deploy**: adiado por decisão do dono. O domínio `rafaelvieira.dev` já está nos metadados, no sitemap e no JSON-LD (`site.url` em `src/content/site.ts`). Quando for publicar, o Next está pronto para a Vercel.
- **Link do Panorama Marcos** (`https://panorama.eduardofontana.dev/`): provisório. Quando o endereço definitivo existir, troque a `href` em `pt.ts` e `en.ts`.
- **CTIC**: o texto não traz o ano nem o nome do evento por extenso. Se o dono quiser, é só editar nos dois idiomas.
- **Provas e números**: NeoTributarIA e Panorama não têm métricas de resultado. O dono pediu para não perseguir isso por enquanto.
- O repositório `API-Servicos` tinha um `dump.rdb` commitado e nenhum teste, segundo a análise. É assunto do outro repositório.
