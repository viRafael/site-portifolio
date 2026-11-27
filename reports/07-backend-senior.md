# Avaliação 07: Engenheiro Back-end Sênior

**Nota: 5,5 / 10** (para vaga de estágio/júnior back-end: forte candidato; para pleno ou acima: insuficiente)

## O que verifiquei
- Site em localhost:3003 responde 200; conteúdo lido em `src/app/page.tsx`.
- `arieslinter` (GitHub): 17 checks Checkstyle confirmadas no README, 112 commits, MIT, corpus de testes com findings esperados (33), matriz de versões Checkstyle/Java 11, 17, 25, CITATION.cff, CHANGELOG, SECURITY.md, paper.pdf. Limitações heurísticas documentadas honestamente.
- `API-Servicos` (GitHub): é NestJS + TypeScript + Prisma, com SQLite por padrão, Swagger em /docs, BullMQ para e-mail, Stripe webhook em /webhooks/stripe, Google Calendar, Dockerfile e docker-compose. 18 commits. Sem testes visíveis, sem CI visível, `dump.rdb` (snapshot do Redis) commitado. Socket.io não aparece no README.
- Não consegui verificar: SBES 2025, "menção honrosa no SBES 2026", Panorama Marcos, ERP, NeoTributarIA (todos sem link, repositório privado ou sem demo).

## Pontos fortes
- AriesLinter é a única prova sólida: 17 regras batem, tem corpus de testes, matriz de versões, artefato citável. Mostra rigor de engenharia e honestidade sobre limitações.
- Stack coerente com a vaga: NestJS, Node, TypeScript, filas, Redis, Stripe, JWT.
- API-Servicos cobre integrações reais (webhook de pagamento, OAuth Google, fila, Swagger, Docker). É exatamente o repertório de um back-end júnior.
- Trajetória honesta e variada (pesquisa, empresa júnior, produto), com liderança comercial que dá visão de negócio.
- Panorama Marcos (Go, Redis, WebSocket, tick a tick) sinaliza ambição em tempo real e polyglot, se for sustentado.

## Lacunas e dúvidas, por gravidade
1. **Zero decisão de arquitetura ou trade-off em todo o texto.** Só adjetivos e listas: "arquitetura modular pensada para escalar" (NeoTributarIA), "robusto" (tagline). Escalar o quê? Quantos usuários, que gargalo, que medida? Nenhuma métrica de back-end (latência, throughput, volume de jobs, tamanho de base).
2. **Projetos de maior peso são inverificáveis.** Panorama Marcos, NeoTributarIA e ERP não têm link, repositório, demo ou diagrama. "Cotações tick a tick via WebSocket" com "microserviço em Go" soa como o item mais impressionante e é o menos provado. Para quem é júnior, afirmar Go + Redis + WebSocket sem código público levanta dúvida sobre autoria e profundidade.
3. **Testes, CI, observabilidade, segurança e deploy não aparecem em lugar nenhum.** API-Servicos não tem testes nem CI visíveis. O site não cita onde nada roda (cloud, containers, pipeline), logging, métricas, rate limit, idempotência de webhook, retry/DLQ de filas. Chip "CI/CD" aparece só em contexto de linter Java.
4. **Incoerência entre site e repositório.** Site diz "Socket.io" e "Bull" em API-Servicos; README mostra BullMQ e não menciona Socket.io. Site diz Node.js; repo é NestJS (chip NestJS ausente no card). Site chama de "API REST de agendamento"; repo usa SQLite por padrão, o que não combina com "integrações reais" em produção. `dump.rdb` commitado é sinal de higiene de repositório fraca.
5. **Datas confusas e potencialmente contraditórias.** "Menção honrosa no SBES 2026" aparece em 2026-11 com artigo de SBES 2025: possível, mas precisa de link/comprovante. AriesLinter datado "2024" no card e "2025" no artigo. "Recorde de mais de 60 leads em 2026" ao lado de cargo "Nov 2025 até hoje": ok, mas dilui o foco back-end.
6. **Dois cargos simultâneos na TITAN (Diretor Comercial e Dev Back-end) e rótulo "Backend Developer · Full-Stack".** Metade da experiência de trabalho é comercial. O leitor técnico se pergunta quanto tempo real sobrou para código de produção.
7. **Stack do ERP e NeoTributarIA sem justificativa**: Supabase + NestJS + PostgreSQL juntos levanta pergunta (por que Nest se há Supabase? Auth e RLS ficam onde?). "APIs de IA" não diz qual, como trata custo, timeout, falha, prompt injection, dados fiscais sensíveis (LGPD).
8. **Rodapé "HTML, CSS e JavaScript puro"** mas o site é Next.js/React. Pequeno, mas é uma afirmação falsa verificável em segundos e erode confiança.
9. Sem nível de senioridade de arquitetura de dados: nenhuma menção a modelagem, índices, migrações, transações, consistência.

## 8 perguntas de entrevista que o site provoca
1. No Panorama Marcos, por que um microserviço em Go e não o próprio NestJS? Como o Go publica ticks, como o Redis entra (pub/sub, streams, cache)? O que acontece quando o cliente WebSocket é lento ou reconecta?
2. Qual foi o maior gargalo que você mediu no NeoTributarIA? Qual o fluxo de uma chamada à API de IA (timeout, retry, custo, fila)? Como protege dados fiscais?
3. No API-Servicos, como o webhook do Stripe é tornado idempotente? Como valida assinatura e trata eventos duplicados ou fora de ordem?
4. Como funciona a fila (BullMQ): retries, backoff, jobs com falha, dead letter? O que acontece se o Redis cair? Por que o `dump.rdb` está no repositório?
5. Duas reservas simultâneas para o mesmo horário do mesmo prestador: como evita double booking (constraint, transação, lock)? Qual o nível de isolamento?
6. Por que Supabase e NestJS no mesmo projeto? Onde fica a autorização (RLS vs guards)? Como são feitas as migrações?
7. Como vocês testam o back-end da TITAN? Qual a cobertura, quais testes de integração, como é o deploy e o rollback? Como você descobre que algo quebrou em produção?
8. Das 17 regras do AriesLinter, qual foi a mais difícil de implementar sobre a AST do Checkstyle, qual a taxa de falso positivo, e como você validou contra o corpus? Qual a diferença real do seu aporte versus o time de mestrado/doutorado?

## 3 melhorias de maior impacto
1. **Adicionar prova técnica pública dos projetos principais**: repositório, ou ao menos um case com diagrama de arquitetura, para Panorama Marcos e NeoTributarIA (versão sanitizada). Para cada um, 3 linhas: problema, decisão, trade-off e um número medido (ex.: ticks/s, p95, jobs/min).
2. **Fechar as lacunas de maturidade em API-Servicos e mostrar no site**: testes (unit e e2e), GitHub Actions, remover `dump.rdb`, README com decisões (idempotência de webhook, retry de fila, double booking), deploy rodando com link. Corrigir inconsistências (Socket.io, Bull vs BullMQ, SQLite).
3. **Reposicionar o texto para sinal de back-end**: transformar "construo sistemas reais" e "arquitetura modular pensada para escalar" em fatos verificáveis; subir o back-end à frente do cargo comercial; linkar artigo/Zenodo/prova do SBES e da menção; corrigir o rodapé "JavaScript puro".
