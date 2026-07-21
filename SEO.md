# SEO — Estratégia Implementada

Este projeto foi construído com SEO técnico completo desde a base. Este documento descreve o que já está implementado e o que precisa de dados reais/decisão do cliente antes de produção.

## 1. Metadata (App Router)

- **Metadata raiz** (`src/app/layout.tsx`): `title` com template (`%s | [Nome da Clínica]`), `description`, `keywords`, Open Graph, Twitter Card, `robots`, ícones e `manifest.webmanifest`. Tudo derivado de `siteConfig` (`src/lib/site-config.ts`) — uma única fonte de verdade.
- **Metadata por rota dinâmica**: `especialidades/[slug]`, `equipe/[slug]` e `blog/[slug]` implementam `generateMetadata()` individualmente, sobrescrevendo `title`, `description` e `openGraph` com o conteúdo específico de cada item, além de `alternates.canonical` apontando para a URL exata da página.
- **`metadataBase`**: definido em `layout.tsx` a partir de `siteConfig.url`, o que faz URLs relativas (ícones, OG image) resolverem corretamente em produção.

## 2. Dados estruturados (JSON-LD)

- **`OrganizationSchema`** (`src/components/seo/organization-schema.tsx`): injetado uma única vez no `layout.tsx`, tipado como `["MedicalBusiness", "PhysicalTherapy"]` (schema.org), com endereço, telefone, e-mail, horário de funcionamento (`OpeningHoursSpecification`) e redes sociais (`sameAs`). Isso habilita rich results de negócio local no Google (nome, endereço, telefone, horário) e reforça relevância para buscas "fisioterapia perto de mim".
- **`BreadcrumbList`** (`src/components/seo/breadcrumbs.tsx`): cada página de detalhe (especialidade, profissional, artigo) injeta seu próprio JSON-LD de breadcrumb, habilitando a exibição de trilha de navegação nos resultados de busca do Google.

> Ambos os schemas devem ser validados na [Rich Results Test do Google](https://search.google.com/test/rich-results) após preencher os dados reais em `siteConfig`.

## 3. Sitemap e Robots

- **`src/app/sitemap.ts`**: gera `/sitemap.xml` dinamicamente a partir dos dados reais (`specialties`, `team`, `blogPosts`), com `changeFrequency` e `priority` diferenciados por tipo de página. Adicionar um novo item em `src/lib/data/*.ts` inclui automaticamente a URL no próximo build — não requer manutenção manual.
- **`src/app/robots.ts`**: libera indexação total (`allow: "/"`) e referencia o sitemap. Revisar antes de produção caso existam rotas que não devam ser indexadas (ex.: área administrativa futura).

## 4. Conteúdo semântico e acessibilidade (fatores indiretos de ranking)

- Hierarquia de headings consistente (`h1` único por página, `h2`/`h3` estruturando seções).
- `alt` obrigatório em todas as imagens ao substituir `PlaceholderMedia` por `next/image` (ver checklist em [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md)).
- Links internos entre home, especialidades, equipe e blog (ex.: cada card da home linka para a página de detalhe correspondente), fortalecendo a distribuição de relevância entre páginas (link equity).
- `lang="pt-BR"` definido no elemento `<html>` (`layout.tsx`).

## 5. Performance (Core Web Vitals)

- App 100% estático (SSG) via `generateStaticParams` nas três rotas dinâmicas — sem espera de dados em runtime.
- Fontes carregadas via `next/font/google` (self-hosted pelo Next, sem requisição externa em runtime, sem layout shift por fonte).
- Motion restrito a microinterações leves (`Reveal`, ver [ARCHITECTURE.md](./ARCHITECTURE.md#animações)) — não há JS pesado de scroll.
- Ao substituir `PlaceholderMedia` por imagens reais, usar sempre `next/image` (nunca `<img>`) para obter otimização automática de tamanho/formato e `loading="lazy"` fora do viewport inicial.

## 6. Pendências que dependem de dados/decisão do cliente

- [ ] Preencher todos os campos de `siteConfig` com dados reais (nome, endereço, telefone, redes sociais) — impacta diretamente o `OrganizationSchema` e o Google Business Profile.
- [ ] Definir `NEXT_PUBLIC_SITE_URL` / `siteConfig.url` com o domínio final de produção **antes** do primeiro deploy (afeta `metadataBase`, sitemap e canonical em todas as páginas).
- [ ] Gerar OG image final em `.png` (além do `.svg` atual) — ver [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md#8-ícone-e-open-graph-publicicon-svg-publicimagesog-image-svg).
- [ ] Registrar o domínio de produção no [Google Search Console](https://search.google.com/search-console) e submeter `sitemap.xml` manualmente após o primeiro deploy.
- [ ] Criar/atualizar o **Google Business Profile** da clínica com os mesmos dados de `siteConfig` (nome, endereço, telefone, horário) para consistência de NAP (Name, Address, Phone) entre o site e o Google — fator relevante para SEO local.
- [ ] Avaliar inclusão de ferramenta de analytics (Google Analytics/Plausible — ver `.env.example`) para monitorar tráfego orgânico pós-lançamento.
- [ ] Revisar `keywords` em `layout.tsx` (hoje inclui o placeholder `"[CIDADE]"`) para incluir a cidade/região real de atuação da clínica.
