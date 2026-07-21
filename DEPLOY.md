# Deploy — Passo a Passo (Vercel)

Este projeto é um app Next.js 16 (App Router) 100% estático na build, sem banco de dados — o que o torna direto de publicar na [Vercel](https://vercel.com) (criadora do Next.js, com suporte nativo a Server Actions, ISR e Edge Functions).

## Pré-requisitos

- [ ] Todo o checklist de [CONTENT_PENDING.md](./CONTENT_PENDING.md) revisado (dados reais do cliente já substituídos, ou decisão consciente de publicar com placeholders para revisão em staging).
- [ ] Repositório Git criado (GitHub, GitLab ou Bitbucket) com o código deste projeto.
- [ ] Domínio de produção definido e com acesso ao painel de DNS.

## 1. Preparar variáveis de ambiente

Copie `.env.example` e preencha os valores reais (ver comentários de cada variável no próprio arquivo):

```bash
cp .env.example .env.local
```

No mínimo, `NEXT_PUBLIC_SITE_URL` deve refletir o domínio final de produção — ela é usada em `siteConfig.url`, que por sua vez alimenta `metadataBase`, o sitemap e o `OrganizationSchema` (ver [SEO.md](./SEO.md)).

## 2. Validar build localmente antes do deploy

```bash
npm run lint
npm run build
```

O build deve completar sem erros e gerar as páginas estáticas de todas as rotas dinâmicas (`especialidades/[slug]`, `equipe/[slug]`, `blog/[slug]`). Se o `lint` ou o `build` falharem, corrigir antes de prosseguir — a Vercel executa o mesmo `npm run build` no pipeline de deploy.

## 3. Criar o projeto na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório Git.
2. A Vercel detecta automaticamente o framework (Next.js) — não é necessário configurar build command/output manualmente.
3. Em **Environment Variables**, adicione todas as variáveis definidas em `.env.example` com os valores reais (as chaves sensíveis como `RESEND_API_KEY` **nunca** devem ser commitadas no repositório).
4. Clique em **Deploy**.

## 4. Configurar o domínio customizado

1. No painel do projeto na Vercel, vá em **Settings → Domains** e adicione o domínio de produção (ex.: `www.clinicaexemplo.com.br`).
2. Configure os registros DNS indicados pela Vercel no provedor de domínio do cliente:
   - Registro `A` apontando para o IP da Vercel (domínio raiz), **ou**
   - Registro `CNAME` apontando para `cname.vercel-dns.com` (subdomínio `www`).
3. Aguardar propagação de DNS (pode levar até 48h, geralmente minutos) e confirmar o certificado SSL automático (a Vercel emite via Let's Encrypt).
4. Definir o domínio `www` (ou o apex) como **primário** e configurar redirect do outro para evitar conteúdo duplicado (afeta SEO — URLs canônicas devem ser consistentes).

## 5. Pós-deploy — SEO e monitoramento

- [ ] Confirmar que `https://[dominio]/sitemap.xml` e `https://[dominio]/robots.txt` respondem corretamente.
- [ ] Submeter o domínio e o sitemap no [Google Search Console](https://search.google.com/search-console).
- [ ] Validar o `OrganizationSchema` na [Rich Results Test](https://search.google.com/test/rich-results).
- [ ] Testar o formulário de contato em produção (a Server Action `submitContactForm` depende das variáveis de e-mail configuradas — ver [CONTENT_PENDING.md](./CONTENT_PENDING.md#4-formulário-de-contato)).
- [ ] Rodar o checklist de [TESTING.md](./TESTING.md) diretamente na URL de produção antes de divulgar o link ao cliente.

## Deploys subsequentes

A Vercel faz deploy automático a cada `push` na branch de produção (geralmente `main`), e gera **preview deployments** automáticos para cada Pull Request — útil para o cliente revisar mudanças antes de aprovar o merge.

## Alternativas à Vercel

O projeto não usa nenhuma API exclusiva da Vercel além de Server Actions (padrão do Next.js, suportado por qualquer host com runtime Node.js/Edge). É possível hospedar em Netlify, Cloudflare Pages ou um servidor Node.js próprio (`npm run build && npm run start`), desde que o ambiente suporte Node.js 20+.
