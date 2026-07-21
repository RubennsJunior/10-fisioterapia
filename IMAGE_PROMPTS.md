# Guia de Imagens — Briefing de Fotografia e Prompts de IA

Todos os pontos do site que hoje usam `<PlaceholderMedia />` (ver [ARCHITECTURE.md](./ARCHITECTURE.md#por-que-placeholders-visuais-em-vez-de-imagens)) precisam de uma imagem real antes de publicar para um cliente. Este guia serve dois cenários:

1. **Fotografia real** — briefing para contratar um fotógrafo profissional na clínica (opção preferencial: transmite autenticidade e confiança).
2. **Imagens geradas por IA** — prompts prontos para uso em ferramentas como Midjourney, DALL·E ou Adobe Firefly, caso fotos reais não estejam disponíveis no lançamento.

Estilo visual de referência (aplicar em ambos os cenários): luz natural, tons neutros/claros combinando com a paleta do site (`#0E4B5A`, `#3FBFB0`, `#F2F6F6` — ver [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)), ambiente clean e humanizado, pessoas reais (não poses genéricas de banco de imagens), sem elementos de marca de terceiros visíveis.

Formato recomendado de exportação: `.webp` (fallback `.jpg`), otimizado para Next Image (`next/image` gera automaticamente os tamanhos responsivos a partir do arquivo original).

---

## 1. Hero (`src/components/sections/hero.tsx`)

- **Conteúdo real**: foto da fachada da clínica ou da recepção, ou um profissional atendendo um paciente (ângulo horizontal, espaço negativo à esquerda/direita para sobreposição do texto).
- **Dimensões**: 1600×1200px (proporção 4:3) ou 1920×1080 (16:9), dependendo do layout do hero escolhido (ver [DESIGN_VARIATION.md](./DESIGN_VARIATION.md) para variação de hero em tela cheia).
- **Prompt de IA**: "Professional physical therapist assisting a patient with a shoulder mobility exercise in a bright, modern physiotherapy clinic, large windows with natural light, teal and white color palette, clean minimalist interior, photorealistic, shallow depth of field"

## 2. Seção Sobre (`src/components/sections/about.tsx`)

- **Conteúdo real**: equipe em atendimento, mostrando acolhimento e proximidade com o paciente (evitar poses artificiais para câmera).
- **Dimensões**: 1200×900px (4:3).
- **Prompt de IA**: "Warm, candid moment of a physiotherapist explaining a treatment plan to a smiling patient in a clinic office, soft natural lighting, aqua and deep teal accents, documentary photography style, photorealistic"

## 3. Especialidades — 17 páginas (`src/lib/data/specialties.ts`)

Para reduzir custo/esforço, recomenda-se **uma imagem por categoria** (reaproveitada entre especialidades correlatas) em vez de 17 fotos únicas:

| Categoria                                            | Especialidades que reaproveitam                                                     | Prompt de IA sugerido |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------- |
| Ortopedia / Traumato-ortopedia                        | Ortopédica, Traumato-Ortopédica, Reabilitação Pós-Cirúrgica                            | "Physiotherapist performing joint mobilization on a patient's knee, clinical setting, close-up, photorealistic, teal accents" |
| Neurologia                                             | Neurológica                                                                            | "Physiotherapist assisting a patient with balance training using parallel bars, neurological rehab gym, photorealistic" |
| Esportiva                                              | Esportiva                                                                              | "Sports physiotherapist taping an athlete's ankle, modern clinic, dynamic but calm composition, photorealistic" |
| Respiratória                                           | Respiratória                                                                           | "Physiotherapist guiding breathing exercise with a patient seated upright, calm clinical room, soft light, photorealistic" |
| Geriatria                                              | Geriátrica                                                                             | "Physiotherapist helping an elderly patient practice walking with a walker, bright clinic corridor, warm supportive tone, photorealistic" |
| Pediatria                                              | Pediátrica                                                                             | "Pediatric physiotherapist playing a motor-skill game with a child in a colorful but clean therapy room, photorealistic" |
| Saúde da Mulher                                        | Pélvica                                                                                | "Female physiotherapist consulting with a pregnant patient in a private, welcoming clinic room, photorealistic" |
| Terapias Manuais                                       | Pilates Clínico, RPG, Quiropraxia, Osteopatia, Liberação Miofascial, Acupuntura, Dry Needling, Reabilitação Funcional | "Physiotherapist guiding a patient through a clinical Pilates reformer exercise, bright studio, photorealistic" |

- **Dimensões**: 1200×800px (3:2), consistente entre todas as especialidades.

## 4. Equipe — 6 profissionais (`src/lib/data/team.ts`)

- **Conteúdo real**: retrato profissional em estúdio ou ambiente da clínica, fundo neutro, jaleco/uniforme da clínica, expressão acolhedora.
- **Dimensões**: 800×1000px (4:5, retrato).
- **Prompt de IA** (ajustar gênero/idade conforme o `role` de cada membro em `team.ts`): "Professional headshot portrait of a physiotherapist in white medical coat, neutral light gray background, warm confident smile, soft studio lighting, photorealistic"

## 5. Galeria — 9 categorias (`src/lib/data/gallery.ts`)

| Categoria             | Prompt de IA |
| ---------------------- | ------------- |
| Recepção               | "Modern clinic reception area, teal and white palette, comfortable seating, natural light, photorealistic" |
| Consultórios           | "Physiotherapy consultation room with treatment table, clean minimalist design, photorealistic" |
| Sala de Pilates        | "Clinical Pilates studio with reformer machines, bright airy space, photorealistic" |
| Academia Terapêutica   | "Therapeutic rehabilitation gym with resistance bands and exercise equipment, bright clinic space, photorealistic" |
| Equipamentos           | "Close-up of modern physiotherapy equipment, ultrasound therapy device, clean clinical setting, photorealistic" |
| Atendimento            | "Physiotherapist attending to a patient during a session, warm interaction, photorealistic" |
| Reabilitação           | "Patient performing guided rehabilitation exercise with physiotherapist support, photorealistic" |
| Ambiente               | "Wide shot of a welcoming physiotherapy clinic corridor, natural light, teal accent walls, photorealistic" |
| Equipe                 | "Group of physiotherapists in white coats standing together in a clinic hallway, candid, photorealistic" |

- **Dimensões**: 1200×900px (4:3), grid uniforme.

## 6. Depoimentos — avatares (`src/lib/data/testimonials.ts`)

- **Conteúdo real**: com consentimento explícito do paciente, ou substituir por iniciais/avatar genérico caso não haja autorização de uso de imagem.
- **Dimensões**: 200×200px (1:1, circular via `Avatar` do shadcn/ui).
- **Nota importante**: fotos de pacientes exigem **termo de consentimento de uso de imagem** assinado — ver item jurídico em [CONTENT_PENDING.md](./CONTENT_PENDING.md#6-jurídico).

## 7. Blog — capas dos 3 artigos (`src/lib/data/blog.ts`)

| Slug                                    | Prompt de IA |
| ----------------------------------------- | ------------- |
| `como-prevenir-dores-na-coluna`            | "Person sitting at a desk with correct ergonomic posture, illustrative but photorealistic, soft teal accent lighting" |
| `beneficios-da-fisioterapia-preventiva`    | "Physiotherapist guiding a preventive mobility exercise session, bright clinic, photorealistic" |
| `quando-procurar-um-fisioterapeuta`        | "Patient consulting with a physiotherapist, attentive listening posture, warm clinical setting, photorealistic" |

- **Dimensões**: 1200×630px (mesma proporção do OG image, para reaproveitamento em compartilhamentos).

## 8. Ícone e Open Graph (`/public/icon.svg`, `/public/images/og-image.svg`)

- Estes dois arquivos são **artes de marca**, não fotos — devem ser produzidos pelo designer responsável pela identidade visual do cliente real (logotipo, ícone simplificado).
- **OG Image**: gerar também uma versão `.png` (1200×630px) além do `.svg` — alguns crawlers de redes sociais (LinkedIn, WhatsApp, Facebook) não renderizam SVG em `og:image`. Ver checklist em [CONTENT_PENDING.md](./CONTENT_PENDING.md#3-imagens).
- **Favicon**: gerar `favicon.ico` (múltiplos tamanhos: 16×16, 32×32, 48×48) a partir do ícone final.

---

## Checklist de substituição no código

Ao ter as imagens finais em mãos, cada `<PlaceholderMedia tone="..." icon="..." label="..." />` deve ser substituído por:

```tsx
<Image
  src="/images/especialidades/fisioterapia-ortopedica.webp"
  alt="Descrição objetiva da imagem para acessibilidade"
  width={1200}
  height={800}
  className="rounded-2xl object-cover"
/>
```

Sempre preencher o `alt` com uma descrição objetiva (não decorativa) — impacta acessibilidade (WCAG) e SEO de imagens.
