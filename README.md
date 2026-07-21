# [NOME DA CLÍNICA] — Site Institucional (Template Fisioterapia)

Site institucional premium para clínicas de fisioterapia e reabilitação, construído como **modelo reutilizável** para futuros clientes. Todo o conteúdo (textos, dados de contato, fotos, nomes de profissionais) é **fictício** e representado por placeholders — ver [CONTENT_PENDING.md](./CONTENT_PENDING.md) antes de publicar em produção para um cliente real.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, React Server Components)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (Radix primitives)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- [Framer Motion](https://www.framer.com/motion/) (microinterações de scroll-reveal)
- [lucide-react](https://lucide.dev/) (ícones)

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Script            | Descrição                              |
| ----------------- | --------------------------------------- |
| `npm run dev`      | Ambiente de desenvolvimento (Turbopack) |
| `npm run build`    | Build de produção                      |
| `npm run start`    | Serve o build de produção              |
| `npm run lint`     | ESLint                                  |

## Estrutura do projeto

Ver [ARCHITECTURE.md](./ARCHITECTURE.md) para detalhes completos sobre organização de pastas, dados de conteúdo e convenções.

## Documentação

- [ARCHITECTURE.md](./ARCHITECTURE.md) — organização de pastas e decisões técnicas
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — paleta, tipografia, espaçamento, componentes
- [DESIGN_VARIATION.md](./DESIGN_VARIATION.md) — como gerar variações visuais para outros clientes
- [CONTENT_PENDING.md](./CONTENT_PENDING.md) — checklist do que precisa ser substituído antes de ir ao ar
- [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md) — sugestões de prompts/briefing para fotos e imagens reais
- [SEO.md](./SEO.md) — estratégia de SEO implementada
- [DEPLOY.md](./DEPLOY.md) — passo a passo de deploy na Vercel
- [TESTING.md](./TESTING.md) — checklist de testes manuais (responsividade, acessibilidade, formulário)
- [.env.example](./.env.example) — variáveis de ambiente necessárias em produção

## Status

Projeto funcional, com build e lint limpos, pronto para receber os dados reais de um cliente e ser publicado. Este repositório serve como ponto de partida — duplique-o para cada novo projeto de clínica de fisioterapia.
