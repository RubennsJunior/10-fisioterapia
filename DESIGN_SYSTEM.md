# Design System

## Conceito

Visual clean, humanizado e profissional, transmitindo confiança e cuidado. Muito espaço em branco, cantos arredondados suaves, contraste calmo (sem cores agressivas), tipografia com boa legibilidade.

## Paleta de cores

Definida em `src/app/globals.css` (tokens CSS, formato OKLCH) e exposta como utilitários Tailwind.

| Token                  | Uso                                          | Aproximação HEX |
| ---------------------- | --------------------------------------------- | --------------- |
| `--color-brand-deep`   | Azul Petróleo — títulos, footer, seções escuras | `#0E4B5A`       |
| `--color-brand-blue`   | Azul — tons intermediários de gradiente        | `#3E6E82`       |
| `--color-brand-aqua`   | Verde Água — CTA, destaques, ícones ativos     | `#3FBFB0`       |
| `--color-brand-aqua-light` | Verde Água claro — fundos suaves de destaque | `#BFE8E1`       |
| `--color-brand-mist`   | Cinza claro / névoa — fundos de seção alternados | `#F2F6F6`       |
| `--color-primary`      | Azul Petróleo (mapeado para componentes shadcn) | —               |
| `--color-accent`       | Verde Água (CTAs, botões de ação principal)    | —               |
| `--color-secondary`    | Superfícies suaves (cards internos, badges)    | —               |

Regra de uso: **Azul Petróleo** para texto de destaque/títulos e áreas escuras (footer, seção de tecnologias); **Verde Água** exclusivamente para ações e destaques (botões CTA, ícones ativos, ratings); **Cinza claro/branco** como base neutra dominante.

## Tipografia

- **Heading** (`--font-heading`): [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) — pesos 500/600/700/800. Usada em `h1`–`h6` via `@layer base`.
- **Body** (`--font-body`): [Inter](https://fonts.google.com/specimen/Inter) — pesos 400/500/600/700. Usada no restante do texto.
- Carregadas via `next/font/google` em `src/app/layout.tsx` (self-hosted pelo Next, sem requisições externas em runtime).

## Espaçamento e layout

- `.container-site` — largura máxima `max-w-7xl`, padding horizontal responsivo (`px-4 sm:px-6 lg:px-8`).
- `.section-padding` — padding vertical padrão de seção (`py-16` → `py-28` conforme breakpoint), garantindo ritmo consistente entre seções.
- Grid mobile-first: 1 coluna em telas pequenas, evoluindo para 2/3/4 colunas nos breakpoints `sm`, `lg`.

## Componentes

- Biblioteca base: **shadcn/ui** (`src/components/ui/`) — Button, Card, Input, Textarea, Select, Label, Badge, Accordion, Sheet, Dialog, Separator, Avatar, Tabs. Gerados via `npx shadcn@latest add <componente>` — evite editar esses arquivos manualmente; prefira compor por fora.
- `raio de borda`: `--radius: 0.85rem` — cantos generosamente arredondados em cards, botões e inputs, reforçando a sensação acolhedora.
- Cards de conteúdo (`Especialidades`, `Diferenciais`, `Tratamentos`, `Equipe`, `Blog`) seguem o mesmo padrão: ícone em bloco arredondado com fundo `secondary`, título em heading, texto em corpo, borda sutil `border-border`, sombra apenas no hover.

## Placeholders visuais

Ver `PlaceholderMedia` em [ARCHITECTURE.md](./ARCHITECTURE.md#por-que-placeholders-visuais-em-vez-de-imagens). Três tons disponíveis: `deep` (gradiente escuro), `aqua` (gradiente claro esverdeado) e `mist` (neutro).

## Motion

Um único padrão de animação (`Reveal`): fade-in + leve translação vertical (16px) ao entrar na viewport, com `once: true` (não repete) e respeito total a `prefers-reduced-motion`. Sem parallax, sem animações de scroll complexas.

## Acessibilidade visual

- Contraste mínimo AA verificado nos pares texto/fundo principais (texto escuro sobre branco/mist, texto branco sobre `brand-deep`).
- Foco visível em todos os elementos interativos via `focus-visible:ring` (herdado dos componentes shadcn).
- Ícones puramente decorativos marcados com `aria-hidden="true"`.
