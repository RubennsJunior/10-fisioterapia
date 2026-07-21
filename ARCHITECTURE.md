# Arquitetura

## Visão geral

Site 100% estático na build (SSG via App Router), sem banco de dados. Todo o conteúdo institucional vive em arquivos TypeScript tipados em `src/lib/data/`, o que torna trivial:

- Trocar os dados fictícios pelos dados reais do cliente.
- Adicionar/remover especialidades, profissionais, posts de blog, depoimentos, etc.
- Gerar rotas dinâmicas (`generateStaticParams`) automaticamente a partir desses dados.

## Estrutura de pastas

```
src/
  app/
    layout.tsx              # Layout raiz: fontes, metadata, Header/Footer/WhatsApp
    page.tsx                # Home — composição de todas as seções
    sitemap.ts               # /sitemap.xml
    robots.ts                 # /robots.txt
    manifest.ts               # /manifest.webmanifest (PWA)
    especialidades/[slug]/     # Página de detalhe de cada especialidade
    equipe/[slug]/              # Página de perfil de cada profissional
    blog/[slug]/                  # Página de cada artigo do blog
    politica-de-privacidade/       # Placeholder jurídico (LGPD)
    termos-de-uso/                   # Placeholder jurídico
    actions/contact.ts                 # Server Action do formulário de contato

  components/
    layout/                # Header, Footer, WhatsAppButton, SkipToContent
    sections/              # Uma seção da home = um componente (Hero, About, ...)
    seo/                    # OrganizationSchema (JSON-LD) e Breadcrumbs
    motion/                 # Reveal — wrapper de scroll-reveal com Framer Motion
    icons/                  # Ícones de redes sociais (lucide-react não inclui mais)
    ui/                     # Componentes shadcn/ui (não editar manualmente, usar `npx shadcn add`)
    placeholder-media.tsx   # Placeholder visual reutilizável (ver abaixo)

  lib/
    site-config.ts          # Fonte única de verdade: nome, contato, endereço, redes sociais, nav
    utils.ts                # cn() helper (shadcn)
    data/                   # Conteúdo institucional tipado (especialidades, equipe, blog, etc.)
    validations/contact.ts  # Schema Zod do formulário de contato
```

## Por que placeholders visuais em vez de imagens?

Como este projeto é um **modelo fictício**, não existem fotos reais da clínica, equipe ou ambiente. Em vez de referenciar imagens externas (o que criaria dependência de rede e links quebrados), foi criado o componente `PlaceholderMedia` (`src/components/placeholder-media.tsx`): um bloco com gradiente da paleta de marca, ícone (lucide-react) e rótulo textual, 100% renderizado em CSS/SVG — sem requisições externas.

Ao entregar o projeto para um cliente real, basta substituir `<PlaceholderMedia ... />` por `<Image src="/images/..." ... />` (Next Image) nos pontos indicados em [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md) e [CONTENT_PENDING.md](./CONTENT_PENDING.md).

## Formulário de contato

- Validação client-side com **React Hook Form + Zod** (`src/lib/validations/contact.ts`).
- O campo "Especialidade de Interesse" usa o padrão `Controller` do RHF para integrar o `Select` do shadcn/ui (Radix) corretamente — evita bugs de estado ao resetar o formulário após o envio.
- `reValidateMode: "onSubmit"` é usado propositalmente: evita que o `reset()` pós-envio dispare uma nova validação automática ao esvaziar os campos.
- O envio é processado por uma **Server Action** (`src/app/actions/contact.ts`) que hoje apenas loga e retorna sucesso — é um placeholder. Antes de produção, integrar com um provedor de e-mail transacional (Resend, SendGrid) ou CRM da clínica.

## Animações

Framer Motion é usado **apenas para microinterações** (conforme especificado): o componente `Reveal` (`src/components/motion/reveal.tsx`) aplica um fade+slide sutil ao entrar na viewport (`whileInView`), respeitando `prefers-reduced-motion` via `useReducedMotion()`. Não há animações complexas de página inteira ou transições de rota.

## Rotas dinâmicas

Três rotas usam `generateStaticParams` para pré-renderizar todas as páginas na build:

- `/especialidades/[slug]` — 17 especialidades
- `/equipe/[slug]` — 6 profissionais
- `/blog/[slug]` — 3 artigos

Adicionar um novo item em `src/lib/data/*.ts` gera automaticamente uma nova página estática no próximo build.
