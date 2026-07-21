# Checklist de Testes Manuais

Este projeto não possui suíte de testes automatizados (unitários/E2E) — é um site institucional estático, priorizando `npm run build` e `npm run lint` limpos como verificação de correção. Antes de publicar para um cliente real (ou após qualquer alteração relevante), rode este checklist manual.

## 0. Sanidade de build

```bash
npm run lint
npm run build
```

Ambos devem completar sem erros/warnings. O `build` deve confirmar a geração estática de todas as rotas dinâmicas (17 especialidades, 6 membros da equipe, 3 posts do blog).

## 1. Responsividade

Testar em pelo menos três larguras: mobile (375px), tablet (768px) e desktop (1280px+). Usar as DevTools do navegador (`Ctrl+Shift+M` no Chrome) ou redimensionar a janela.

- [ ] **Header**: menu mobile (`Sheet`) abre/fecha corretamente; nav desktop exibe todos os itens sem quebra de layout.
- [ ] **Hero**: texto e imagem não se sobrepõem em nenhuma largura; CTAs permanecem clicáveis e visíveis sem scroll horizontal.
- [ ] **Grids de cards** (Especialidades, Diferenciais, Tratamentos, Equipe, Blog, Galeria): 1 coluna em mobile → 2/3/4 colunas nos breakpoints `sm`/`lg`, sem overflow.
- [ ] **Formulário de contato**: campos em 2 colunas no desktop colapsam para 1 coluna em mobile; nenhum campo é cortado.
- [ ] **Footer**: colunas empilham corretamente em mobile; ícones de redes sociais mantêm área de toque adequada (mínimo 44×44px).
- [ ] **Botão flutuante do WhatsApp**: não sobrepõe conteúdo importante nem o próprio formulário de contato em mobile.
- [ ] **Páginas de detalhe** (`/especialidades/[slug]`, `/equipe/[slug]`, `/blog/[slug]`): grid lateral (aside "Agende sua avaliação"/sidebar) empilha corretamente abaixo do conteúdo principal em mobile.

## 2. Acessibilidade

- [ ] **Navegação por teclado**: usando apenas `Tab`/`Shift+Tab`/`Enter`, é possível alcançar e ativar: link "Pular para o conteúdo" (`SkipToContent`), todos os itens do menu, todos os CTAs, todos os campos do formulário e o botão do WhatsApp — sem "armadilhas de foco".
- [ ] **Foco visível**: todo elemento interativo focado exibe um anel de foco claramente visível (`focus-visible:ring`).
- [ ] **Leitor de tela** (NVDA/VoiceOver, teste rápido): o `Select` de especialidade no formulário anuncia o rótulo e as opções corretamente; mensagens de erro (`role="alert"`) e de sucesso (`role="status"`) são anunciadas ao aparecer.
- [ ] **Contraste**: texto sobre `brand-deep` (footer, seção escura) e texto padrão sobre `brand-mist`/branco passam em contraste AA (usar a aba Accessibility do Chrome DevTools ou [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)).
- [ ] **`prefers-reduced-motion`**: ativar essa preferência no SO/navegador e confirmar que as animações `Reveal` (fade+slide) não ocorrem, mas o conteúdo continua visível.
- [ ] **Ícones decorativos**: inspecionar visualmente que ícones ao lado de texto (lucide-react) não duplicam informação para leitores de tela (devem ter `aria-hidden="true"`, já implementado nos componentes existentes — validar em novos componentes adicionados).

## 3. Formulário de contato (`/#contato`)

Campos: Nome, E-mail, Telefone, WhatsApp, Especialidade de Interesse (select), Mensagem.

- [ ] **Envio vazio**: submeter o formulário sem preencher nada exibe as mensagens de erro de cada campo obrigatório (nome ≥ 2 caracteres, e-mail válido, telefone/WhatsApp ≥ 8 caracteres, especialidade selecionada, mensagem ≥ 10 caracteres) sem recarregar a página.
- [ ] **E-mail inválido**: digitar um valor sem `@` exibe "Informe um e-mail válido."
- [ ] **Mensagem curta**: digitar menos de 10 caracteres exibe "Conte um pouco mais sobre o que você precisa."
- [ ] **Mensagem longa demais**: acima de 1000 caracteres exibe "Mensagem muito longa."
- [ ] **Select de especialidade**: abre corretamente, lista as 17 especialidades, e a seleção é refletida no valor enviado.
- [ ] **Envio válido**: preencher todos os campos corretamente exibe o botão em estado "Enviando..." (com spinner) e, em seguida, a mensagem de sucesso ("Recebemos sua solicitação!..."), e o formulário é limpo (`reset()`).
- [ ] **Re-submissão pós-sucesso**: após um envio bem-sucedido, editar e reenviar o formulário funciona normalmente (verifica que `reValidateMode: "onSubmit"` não deixou o form em estado inconsistente).
- [ ] **Console do servidor**: durante o teste local, confirmar no terminal (`npm run dev`) que a Server Action `submitContactForm` loga a submissão (`[contato] Nova solicitação de avaliação recebida:`) — placeholder até a integração de e-mail real (ver [CONTENT_PENDING.md](./CONTENT_PENDING.md#4-formulário-de-contato)).
- [ ] **Botão do WhatsApp** (header, hero, footer, botão flutuante e páginas de especialidade/equipe): abre `https://wa.me/[numero]` com a mensagem pré-preenchida correta em nova aba.

## 4. Rotas e navegação

- [ ] Todos os anchors da nav (`/#inicio`, `/#sobre`, `/#especialidades`, etc.) rolam suavemente até a seção correta a partir de qualquer página (inclusive páginas de detalhe, onde o link deve primeiro navegar para `/` e depois rolar).
- [ ] As 17 páginas `/especialidades/[slug]`, 6 páginas `/equipe/[slug]` e 3 páginas `/blog/[slug]` carregam sem erro 404/500.
- [ ] Acessar um slug inexistente (ex.: `/especialidades/inexistente`) retorna a página 404 padrão do Next (via `notFound()`).
- [ ] `/politica-de-privacidade` e `/termos-de-uso` carregam corretamente a partir do link no footer.
- [ ] Breadcrumbs nas páginas de detalhe exibem a trilha correta e os links intermediários funcionam.

## 5. SEO técnico (verificação rápida pós-deploy)

Ver checklist detalhado em [SEO.md](./SEO.md#6-pendências-que-dependem-de-dadosdecisão-do-cliente). Verificações rápidas:

- [ ] `view-source:` da home mostra `<title>`, `<meta name="description">` e o `<script type="application/ld+json">` do `OrganizationSchema` preenchidos (não com placeholders, em produção).
- [ ] `/sitemap.xml` e `/robots.txt` carregam e listam as URLs esperadas.
- [ ] Compartilhar o link da home em uma ferramenta de preview de OG (ex.: [opengraph.xyz](https://www.opengraph.xyz/)) mostra título, descrição e imagem corretos.

## 6. Cross-browser (mínimo antes de produção)

- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (iOS, se houver acesso a dispositivo Apple — Safari tem particularidades com `backdrop-filter`, `sticky` e formulários)
