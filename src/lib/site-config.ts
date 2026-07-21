/**
 * Configuração central do site institucional.
 * Todos os valores são placeholders fictícios — substitua pelos dados reais da clínica
 * antes de publicar em produção. Ver CONTENT_PENDING.md para o checklist completo.
 */

export const siteConfig = {
  name: "[NOME DA CLÍNICA]",
  shortName: "[NOME DA CLÍNICA]",
  legalName: "[RAZÃO SOCIAL DA CLÍNICA] LTDA",
  cnpj: "[CNPJ]",
  slogan: "Cuidado especializado para o seu movimento",
  description:
    "Clínica de fisioterapia especializada em reabilitação ortopédica, neurológica, esportiva e funcional. Atendimento humanizado, equipamentos modernos e profissionais especializados para recuperar sua qualidade de vida.",
  url: "https://www.clinicaexemplo.com.br",
  locale: "pt_BR",

  contact: {
    phone: "[TELEFONE]",
    phoneRaw: "5511999999999",
    whatsapp: "[WHATSAPP]",
    whatsappRaw: "5511999999999",
    email: "[E-MAIL]",
  },

  address: {
    street: "[ENDEREÇO]",
    number: "[NÚMERO]",
    neighborhood: "[BAIRRO]",
    city: "[CIDADE]",
    state: "[ESTADO]",
    zip: "[CEP]",
    country: "BR",
    mapEmbedPlaceholder: "[MAPA_EMBED_URL]",
    mapsLink: "[LINK_GOOGLE_MAPS]",
  },

  hours: [
    { day: "Segunda a Sexta", time: "07h às 20h" },
    { day: "Sábado", time: "08h às 13h" },
    { day: "Domingo", time: "Fechado" },
  ],

  social: {
    instagram: "[INSTAGRAM]",
    facebook: "[FACEBOOK]",
    youtube: "[YOUTUBE]",
    linkedin: "[LINKEDIN]",
  },

  stats: [
    { value: "3.200", suffix: "+", label: "Pacientes Atendidos" },
    { value: "48.000", suffix: "+", label: "Sessões Realizadas" },
    { value: "12", suffix: "+", label: "Anos de Experiência" },
    { value: "980", suffix: "+", label: "Avaliações Positivas" },
  ],

  nav: [
    { label: "Início", href: "/#inicio" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Especialidades", href: "/#especialidades" },
    { label: "Equipe", href: "/#equipe" },
    { label: "Tratamentos", href: "/#tratamentos" },
    { label: "Blog", href: "/#blog" },
    { label: "Contato", href: "/#contato" },
  ],

  footerLegal: [
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    { label: "Termos de Uso", href: "/termos-de-uso" },
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsappRaw}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
