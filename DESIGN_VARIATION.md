# Guia de Variação — Adaptando o Modelo para Outro Cliente

Este site foi construído como **template**. Para reaproveitá-lo em uma nova clínica, siga esta ordem:

## 1. Conteúdo (obrigatório)

Siga o checklist completo em [CONTENT_PENDING.md](./CONTENT_PENDING.md). Em resumo:

1. `src/lib/site-config.ts` — nome, CNPJ, endereço, contatos, redes sociais, horário.
2. `src/lib/data/*.ts` — especialidades, tratamentos, equipe, depoimentos, blog, FAQ, convênios, galeria (ajuste quantidade e conteúdo conforme a realidade da clínica).
3. Substituir `PlaceholderMedia` por fotos reais (`next/image`) — ver [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md).

## 2. Identidade visual (opcional, recomendado)

Para diferenciar visualmente cada cliente sem reescrever componentes:

- **Paleta**: altere apenas os tokens de cor em `src/app/globals.css` (`--primary`, `--accent`, `--brand-*`). Como todos os componentes consomem os tokens (nunca cores hardcoded), trocar a paleta é o suficiente para uma nova identidade coerente.
- **Tipografia**: troque as fontes importadas em `src/app/layout.tsx` (`Plus_Jakarta_Sans` / `Inter`) por outro par do Google Fonts, mantendo os nomes de variável (`--font-heading`, `--font-body`) para não precisar tocar no restante do CSS.
- **Raio de borda**: ajuste `--radius` em `globals.css` para um visual mais reto (`0.4rem`) ou mais orgânico (`1.2rem`).

## 3. Variações de layout sugeridas (para diferenciar templates entre clientes)

Estas são sugestões de variação que **não foram implementadas** nesta versão, mas podem ser feitas com baixo esforço reaproveitando os mesmos componentes de seção:

- **Hero alternativo**: imagem em tela cheia com overlay + texto centralizado, em vez do grid 2 colunas atual.
- **Especialidades em Tabs**: usar o componente `Tabs` (já instalado via shadcn/ui) para agrupar especialidades por categoria (Ortopedia, Neurologia, Saúde da Mulher, Terapias Manuais) em vez de grid único.
- **Equipe em carrossel**: em clínicas com muitos profissionais, substituir o grid por um carrossel horizontal.
- **Tema escuro permanente**: a estrutura de tokens já separa `background`/`foreground` de `brand-*`; um tema "dark" completo exigiria popular a classe `.dark` em `globals.css` (removida nesta versão por não ser requisito).

## 4. Domínio e SEO

- Atualizar `siteConfig.url` em `src/lib/site-config.ts`.
- Atualizar `NEXT_PUBLIC_SITE_URL` no `.env` de produção (ver [.env.example](./.env.example)).
- Gerar novo `og-image` (ver [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md)) com o nome/marca do novo cliente.
