# Checklist — Conteúdo Pendente Antes de Produção

Este projeto usa exclusivamente **dados fictícios e placeholders**. Antes de publicar para um cliente real, substitua tudo abaixo.

## 1. Dados institucionais — `src/lib/site-config.ts`

- [ ] `name`, `shortName`, `legalName`, `cnpj`
- [ ] `description` (usada em metadata/SEO e Open Graph)
- [ ] `url` (domínio real de produção)
- [ ] `contact.phone`, `contact.phoneRaw`, `contact.whatsapp`, `contact.whatsappRaw`, `contact.email`
- [ ] `address.*` (rua, número, bairro, cidade, estado, CEP)
- [ ] `address.mapEmbedPlaceholder` / `address.mapsLink` (usar Google Maps Embed real — ver seção Mapa abaixo)
- [ ] `hours` (dias e horários reais de atendimento)
- [ ] `social.instagram`, `social.facebook`, `social.youtube`, `social.linkedin` (URLs reais)
- [ ] `stats` (números reais de pacientes/sessões/anos/avaliações, se disponíveis)

## 2. Conteúdo institucional — `src/lib/data/`

- [ ] `specialties.ts` — revisar lista de 17 especialidades: manter, remover ou ajustar conforme o que a clínica realmente oferece.
- [ ] `treatments.ts` — mesma revisão para os 12 tratamentos.
- [ ] `team.ts` — nomes reais, CREFITO real, biografias reais, fotos reais.
- [ ] `testimonials.ts` — depoimentos reais de pacientes (com consentimento) ou remover a seção se não houver depoimentos aprovados.
- [ ] `blog.ts` — substituir os 3 artigos fictícios por conteúdo real revisado.
- [ ] `faq.ts` — validar se as respostas condizem com as políticas reais da clínica (convênios, pagamento, etc.).
- [ ] `insurances.ts` — nomes reais dos convênios atendidos.
- [ ] `gallery.ts` — mapear para fotos reais do espaço (ver [IMAGE_PROMPTS.md](./IMAGE_PROMPTS.md)).

## 3. Imagens

Todos os pontos que hoje usam `<PlaceholderMedia />` devem ser substituídos por `next/image` com fotos reais:

- [ ] Hero (imagem institucional da fachada/recepção)
- [ ] Seção Sobre (equipe em atendimento)
- [ ] 17 imagens de especialidades (ou 1 imagem genérica por categoria)
- [ ] 6 fotos de profissionais da equipe
- [ ] 9 fotos da galeria (recepção, consultórios, sala de Pilates, etc.)
- [ ] 6 fotos/avatares de depoimentos
- [ ] 3 imagens de capa dos artigos do blog
- [ ] `/public/icon.svg` e `/public/images/og-image.svg` → substituir por artes finais da marca (ideal: gerar também versões `.png`/`.jpg` do OG image, pois alguns crawlers de redes sociais não renderizam SVG em `og:image`)

## 4. Formulário de contato

- [ ] Integrar `src/app/actions/contact.ts` com um serviço de e-mail transacional real (ex.: Resend, SendGrid, Postmark) ou CRM da clínica. Atualmente a action apenas valida e loga no servidor (placeholder).
- [ ] Definir variáveis de ambiente necessárias (ver [.env.example](./.env.example)).

## 5. Mapa

- [ ] Substituir o placeholder da seção de Contato por um `<iframe>` do Google Maps Embed apontando para o endereço real, ou por um componente de mapa interativo (ex.: Google Maps JS API / Mapbox), que exigirá uma **chave de API** — item que requer decisão/credencial do cliente.

## 6. Jurídico

- [ ] `src/app/politica-de-privacidade/page.tsx` e `src/app/termos-de-uso/page.tsx` contêm apenas estrutura placeholder — devem ser revisados por um profissional jurídico antes de publicação (conformidade com LGPD).

## 7. Domínio e credenciais externas (requer decisão do cliente)

- [ ] Domínio de produção
- [ ] Conta/serviço de e-mail transacional
- [ ] Chave de API de mapas (se optar por mapa interativo em vez de iframe simples)
- [ ] Ferramenta de analytics (Google Analytics / Plausible / outra) — não incluída por padrão
