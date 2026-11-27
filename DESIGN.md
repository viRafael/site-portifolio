# Design

Tema escuro, duas colunas: lateral fixa com identidade e navegação, coluna de conteúdo que rola. Os tokens ficam em `:root`, em `src/app/globals.css`.

## Cores

| Token       | Valor     | Uso                                             | Contraste sobre `--bg` |
| ----------- | --------- | ----------------------------------------------- | ---------------------- |
| `--bg`      | `#0f1117` | fundo                                           | n/a                    |
| `--heading` | `#e2e8f0` | títulos                                         | 15,3:1                 |
| `--text`    | `#cdd6f4` | texto base                                      | 12:1                   |
| `--body`    | `#a8b0c8` | parágrafos                                      | 8,7:1                  |
| `--muted`   | `#9aa2bb` | texto secundário                                | 7,4:1                  |
| `--dim`     | `#8a92ab` | datas e notas                                   | 6,1:1                  |
| `--orange`  | `#FF4800` | único acento: cargo, item ativo, CTA, destaques | 5,5:1                  |

Regra: o laranja é o único acento. Não usar outra cor de destaque. Todo texto precisa de pelo menos 4,5:1.

## Tipografia

Inter (via `next/font`). Nome 40px/700, tagline 19px/500, títulos de entrada 16px/600 (18px no projeto em destaque), corpo 14 a 15px, rótulos e datas 12px em maiúsculas. Nada abaixo de 12px.

## Componentes

- **Entrada** (`.entry`): data na coluna de 100px e corpo ao lado. Usada em experiência e projetos. `.featured` marca o projeto principal com borda laranja à esquerda.
- **Chip**: `.chip` (laranja) para a tecnologia principal, `.chip.neutral` para as demais. No máximo 4 por item.
- **Badge**: contorno laranja, para reconhecimentos (SBES 2025, CNPq).
- **CTA**: botão primário laranja e secundário com borda. Alvo mínimo de 44px.
- **Números** (`.stats`): três fatos verificáveis do portfólio.

## Interação e acessibilidade

- Anel de foco laranja (`:focus-visible`) e link "Pular para o conteúdo".
- Hovers só em dispositivos com mouse (`@media (hover: hover)`).
- `prefers-reduced-motion` desliga o scroll suave, as transições e o brilho do cursor.
- O brilho do cursor só existe com mouse, e se move por `transform`.
- No celular a lateral vira cabeçalho e a navegação fica em linha.
