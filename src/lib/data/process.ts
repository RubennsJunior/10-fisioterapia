export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Agendamento",
    description:
      "Você entra em contato pelo WhatsApp ou formulário e agenda sua avaliação inicial.",
    icon: "CalendarCheck",
  },
  {
    step: 2,
    title: "Avaliação Completa",
    description:
      "Realizamos uma avaliação física e funcional detalhada para entender seu quadro.",
    icon: "ClipboardList",
  },
  {
    step: 3,
    title: "Diagnóstico Funcional",
    description:
      "Nossa equipe identifica as causas e define os objetivos terapêuticos do tratamento.",
    icon: "SearchCheck",
  },
  {
    step: 4,
    title: "Plano de Tratamento",
    description:
      "Elaboramos um plano individualizado com metas claras e cronograma de sessões.",
    icon: "FileHeart",
  },
  {
    step: 5,
    title: "Sessões de Reabilitação",
    description:
      "Você inicia as sessões com acompanhamento próximo da equipe especializada.",
    icon: "Activity",
  },
  {
    step: 6,
    title: "Alta e Acompanhamento",
    description:
      "Ao atingir os objetivos, você recebe alta com orientações de manutenção e prevenção.",
    icon: "BadgeCheck",
  },
];
