# Revisão de conteúdo e copy (page.tsx e layout.tsx)

**Nota: 7,0 / 10**

Texto enxuto, concreto na maior parte e com boas provas (SBES, 17 regras, 60 leads). Perde pontos por inconsistência de termos e formatos, uma afirmação factualmente errada no rodapé, voz impessoal em um trecho, adjetivos que afirmam sem provar e duplicação de conteúdo entre Experiência e Projetos.

## O que está bom

- Sobre parágrafo 1 cita tecnologias e tarefas concretas (APIs RESTful, filas assíncronas, integração com serviços externos), em vez de adjetivos.
- "entendo o problema antes de abrir o editor" é a frase mais autoral do site e tem voz própria.
- Há números e fatos verificáveis: "17 regras", "mais de 60 leads", SBES 2025, Zenodo, título do artigo em itálico.
- Verbos de ação em primeira pessoa na maioria das entradas (Lidero, reformulei, implementei, conduzi, Desenvolvo).
- Descrições curtas (2 a 3 frases), fáceis de escanear. Sobre tem tamanho adequado (3 parágrafos de 50 a 70 palavras).
- Ortografia e crase sem erros graves. Não encontrei crase faltando ou sobrando.
- Metadados em pt-BR coerentes com o conteúdo.

## Problemas, por gravidade

### 1. Rodapé afirma algo falso
Original: "Construído com HTML, CSS e JavaScript puro."
O projeto é Next.js com React (a própria página mostra Next.js no stack de projetos). Um recrutador técnico pode notar e isso mina a credibilidade. "Desenvolvido e codificado por mim" também é redundante.
Reescrita: "Design e código por mim, feitos com Next.js e TypeScript. Tipografia: Inter."

### 2. Voz impessoal quebra a autoria na entrada de Back-end
Original: "Em paralelo, desenvolveu-se o ERP interno da diretoria comercial, um sistema de gestão de leads..."
Não diz quem fez, e é justamente o ponto em que o leitor quer saber a sua contribuição. Também falta o que você fez no NeoTributarIA (só "Back-end do...", frase nominal sem verbo).
Reescrita: "Desenvolvo o back-end do <strong>NeoTributarIA</strong>, SaaS de automação tributária com integração a APIs de IA, em Node.js, NestJS e TypeScript. Também construí o ERP interno da diretoria comercial (gestão de leads, carteira de clientes e agenda de follow-up), que substituiu planilhas e passou a dar ao time de vendas visão em tempo real do funil."

### 3. Inconsistência de grafia: back-end / backend / Back-end
Ocorrências: "Backend Developer · Full-Stack" (role), "Backend Developer" (title e OG), "back-end" (Sobre), "Desenvolvedor Back-end" (cargo), "backend robusto" (tagline), "arquiteturas backend" (metadados).
Escolha uma forma. Em pt-BR, a grafia dicionarizada tende a "back-end"; no mercado, "backend" é comum. Recomendo "back-end" em todo texto em português e manter "Backend Developer" só se optar por título em inglês de propósito.
Reescrita do role: "Desenvolvedor back-end · Full-stack" (e padronizar "full-stack" em minúsculas, hoje "Full-Stack").
Reescrita do title: "Rafael Vieira · Desenvolvedor back-end".

### 4. Mistura de português e inglês sem critério
- Role em inglês ("Backend Developer") ao lado de cargos em português ("Desenvolvedor Back-end", "Diretor Comercial").
- "Rafael Vieira Portfolio" em siteName (usar "Portfólio de Rafael Vieira").
- Chips como "VS Code Extension", "IntelliJ Plugin" misturam; ok para termos técnicos, mas padronize para "Extensão VS Code" e "Plugin IntelliJ" ou deixe tudo em inglês.
Termos técnicos (follow-up, leads, funil, SaaS, linter) são aceitáveis, mas o cargo e o site deveriam ter um idioma só.

### 5. Frase de impacto genérica
Original: "Construo sistemas reais, do backend robusto ao produto que chega no usuário."
Problemas: "reais" e "robusto" são adjetivos vazios (todo sistema se diz real e robusto); "chega no usuário" deveria ser "chega ao usuário" na norma culta; o "backend" aparece sem hífen. Também não diferencia você de outro dev.
Alternativas (usando o que você de fato provou):
- "Desenvolvo back-ends em NestJS e pesquiso como testar melhor o código que escrevo." (liga os dois eixos do portfólio: servidor e qualidade)
- "Back-end em NestJS e TypeScript, com pesquisa em qualidade de software e visão de produto."
- Se quiser manter o formato: "Construo APIs que entram em produção e ferramentas que a comunidade científica reconhece."

### 6. Afirmações sem prova
- "arquitetura modular pensada para escalar" (NeoTributarIA): clichê. Substitua por fato: "organizado em módulos NestJS por domínio fiscal, com [N] integrações de IA" ou corte a frase.
- "Estudo aprofundado em Engenharia de Software, algoritmos, banco de dados e arquitetura de sistemas" (Formação): "aprofundado" afirma sem provar e lista disciplinas de qualquer grade. Reescrita: "Cursando o 5º semestre [ajuste]. Foco em Engenharia de Software e bancos de dados; previsão de conclusão em 20XX."
- "visão de produto que vai além do técnico": a frase seguinte salva, mas "vai além do técnico" é clichê. Reescrita: "Essa combinação de código e gestão me ensinou a entender o problema do cliente antes de abrir o editor."
- "Usado pela equipe no dia a dia" (ERP): bom, mas sem número. Acrescente: "usado por [N] pessoas" ou "[N] leads gerenciados".
- "uso o ecossistema Claude no dia a dia": vago, cita fornecedor e não diz o que você faz. Reescrita: "Também estudo IA e LLMs e integro APIs de IA em produtos, como no NeoTributarIA."

### 7. Datas e formatos inconsistentes
- "Nov 2025 / até hoje", "Jan 2025", "Set 2024" misturam abreviação sem ponto; padrão pt-BR é minúscula com ponto: "nov. 2025", "jan. 2025", "set. 2024". Formação usa só "2024". Projetos usam só ano.
- "até hoje" em quatro entradas seguidas é repetitivo. Alternativa: "nov. 2025 a atual" ou "nov. 2025 · atual", ou "Desde nov. 2025".
- Ordem: a entrada mais recente (Diretor Comercial) vem antes de Back-end, mas a tagline vende back-end. O primeiro item da Experiência não reforça o posicionamento.
- "recorde de mais de 60 leads captados no funil em 2026" sem período: recorde em quê (mês, semestre, gestão)? Reescrita: "Recorde de mais de 60 leads captados no funil em um único mês/semestre de 2026."
- AriesLinter tem ano 2024 em Projetos, mas o artigo é SBES 2025 e há menção honrosa SBES 2026. Ano 2024 pode ser o início; deixe claro ("2024 a 2025").
- Sobre e entradas citam "menção honrosa no SBES 2026" colada a "publicado no SBES 2025", o que sugere dois eventos diferentes para o mesmo trabalho. Esclareça: "artigo apresentado no SBES 2025; artefato premiado com menção honrosa no SBES 2026" (ou o que realmente ocorreu).

### 8. Inconsistência no nome da empresa júnior
- Sobre: "TITAN, empresa júnior de engenharia da UFBA".
- Experiência: "Empresa Júnior de Engenharia da Computação da UFBA" (com maiúsculas).
Padronize: "TITAN, empresa júnior de Engenharia da Computação da UFBA". Em Sobre, "engenharia da UFBA" está impreciso.

### 9. Duplicação entre Experiência e Projetos
NeoTributarIA e ERP Comercial Titan aparecem integralmente nas duas seções, com quase o mesmo texto e os mesmos chips. Além de repetir, ocupa espaço sem agregar. Sugestão: na Experiência, descreva o papel e o resultado; em Projetos, a arquitetura e o stack. Ou funda: remova NeoTributarIA de Projetos e mantenha só em Experiência.

### 10. Trecho coloquial e frases nominais sem verbo
- "consigo carregar um projeto do back ao front quando necessário": coloquial ("carregar") e modesto demais. Reescrita: "e também entrego a interface em React quando o projeto exige."
- "Responsável pelo recorde de mais de 60 leads..." é fragmento. Reescrita: "Resultado: recorde de mais de 60 leads captados no funil em 2026."
- Entrada de Pesquisador: "Principal entrega: o AriesLinter" é aceitável; mas "Desenvolvo ferramentas ... em colaboração com pesquisadores de mestrado e doutorado" poderia ser "Desenvolvo, com pesquisadores de mestrado e doutorado, ferramentas de análise estática de código."

### 11. Cargo "Pesquisador Científico"
Em PIBIC o título usual é "Bolsista de Iniciação Científica" (ou "Pesquisador (IC)"). "Pesquisador Científico" é redundante e pode soar inflado.
Reescrita: "Bolsista de Iniciação Científica (PIBIC/CNPq)".

### 12. Repetição de "paralelo/paralelamente"
Sobre parágrafo 2: "atuei em paralelo"; parágrafo 3: "Paralelamente, pesquiso". Troque o segundo por "Na pesquisa, ..." ou "Fora da empresa júnior, ...".

### 13. Metadados
- description: "Construindo arquiteturas backend escaláveis" (gerúndio solto e "escaláveis" sem prova). Reescrita: "Estudante de Sistemas de Informação na UFBA e desenvolvedor back-end em NestJS e TypeScript. Pesquisador de qualidade de software no Aries Lab (PIBIC/CNPq), autor do AriesLinter (SBES 2025)."
- OG: "construindo APIs robustas" idem; "Graduando" no meta vs "cursando" no corpo. Padronize.
- Twitter e OG têm três versões diferentes da mesma descrição. Use uma só.
- keywords tem "Backend Developer" em inglês e "Engenharia de Software" em português; ok para SEO, mas inclua "Desenvolvedor Back-end".

### 14. Detalhes menores
- "API · Serviços": nome genérico. Considere "API de Agendamento" (o texto já diz isso).
- "API REST de agendamento construída para praticar integrações reais": "reais" de novo (repetição do vício da tagline). Reescrita: "API REST de agendamento com autenticação JWT, sincronização com Google Calendar, notificações via Socket.io, pagamentos Stripe com webhooks e filas com Bull e Redis."
- "Código aberto no GitHub." já está no link do nome. Corte.
- "Webhooks" com maiúscula no meio da frase: "webhooks".
- Panorama Marcos: não diz seu papel nem estado (em produção? protótipo?). Acrescente "Back-end e microserviço em Go" e o status.
- Chips: "IA" no Panorama e "APIs de IA" em outros; padronize. "CI/CD" aparece como chip de pesquisa, o texto não prova.
- Panorama e ERP sem link; só AriesLinter e API têm. Se não há link público, ok; se há demo, adicione.
- Formação repete o título no corpo ("Graduação em Sistemas de Informação"). Corte a primeira frase.
- "Currículo completo em PDF →": ok, mas o PDF é "curriculo-portugues.pdf"; se existir versão em inglês, ofereça.
- Sobre, parágrafo 1: "cursando Bacharelado em Sistemas de Informação na UFBA" repete a seção Formação; pode virar "estudante de Sistemas de Informação na UFBA".

## Ordem e densidade do Sobre

Ordem atual: (1) perfil técnico e stack, (2) TITAN e gestão, (3) pesquisa e SBES, IA. A pesquisa com publicação e menção honrosa é o maior diferencial do portfólio e está no último parágrafo. Sugestão: manter (1) como abertura, mover a pesquisa para (2) e deixar a TITAN para (3), ou ao menos adiantar a menção ao SBES 2025 já no primeiro parágrafo em uma frase curta. Densidade está boa: sem blocos longos. O último parágrafo mistura pesquisa, ferramenta, evento, prêmio e IA; divida em duas frases mais curtas.

Reescrita sugerida do parágrafo 3:
"Na pesquisa, integro o <strong>Aries Lab</strong> com bolsa PIBIC/CNPq. Lá desenvolvi o <a>AriesLinter</a>, ferramenta de análise estática que detecta test smells em Java, apresentada no <strong>SBES 2025</strong> e reconhecida com menção honrosa no SBES 2026. Estudo IA e LLMs e uso essas ferramentas no desenvolvimento do dia a dia."

## As 3 melhorias de maior impacto

1. **Corrigir o rodapé e padronizar termos** (back-end, full-stack, empresa júnior, datas "nov. 2025", idioma do cargo). Custa pouco e elimina a impressão de descuido e o erro factual de "HTML, CSS e JavaScript puro".
2. **Reescrever a frase de impacto e as entradas de Back-end e NeoTributarIA** em primeira pessoa, com verbo, resultado e número, cortando "robusto", "reais", "pensada para escalar" e "visão que vai além do técnico".
3. **Reordenar e deduplicar**: levar o diferencial de pesquisa (SBES 2025, menção honrosa 2026 esclarecida) para o topo do Sobre, colocar a entrada de Back-end antes da de Diretor Comercial na Experiência e não repetir ERP e NeoTributarIA com o mesmo texto em Projetos.
