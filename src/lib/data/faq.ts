export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "É necessário encaminhamento médico?",
    answer:
      "Não é obrigatório, mas é recomendado quando o paciente possui algum diagnóstico médico prévio. Nossa equipe realiza uma avaliação completa para direcionar o melhor tratamento em qualquer caso.",
  },
  {
    question: "Quanto tempo dura uma sessão?",
    answer:
      "As sessões têm duração média de 50 minutos, podendo variar de acordo com a especialidade e o plano terapêutico definido para cada paciente.",
  },
  {
    question: "Quantas sessões serão necessárias?",
    answer:
      "O número de sessões varia conforme o diagnóstico funcional e os objetivos do tratamento. Após a avaliação inicial, você recebe uma estimativa personalizada.",
  },
  {
    question: "Vocês atendem convênios?",
    answer:
      "Sim, atendemos diversos convênios. Consulte a lista completa na seção de Convênios ou entre em contato para confirmar se o seu plano é atendido.",
  },
  {
    question: "O tratamento é individual?",
    answer:
      "Sim, todos os tratamentos são individualizados e desenvolvidos de acordo com a avaliação, histórico e objetivos específicos de cada paciente.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos cartão de crédito, débito, pix e transferência bancária. Consulte condições especiais para pacotes de sessões.",
  },
  {
    question: "Como agendar uma avaliação?",
    answer:
      "Você pode agendar sua avaliação através do nosso WhatsApp ou pelo formulário de contato disponível no site. Nossa equipe entrará em contato para confirmar o melhor horário.",
  },
];
