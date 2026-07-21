export type Testimonial = {
  name: string;
  city: string;
  comment: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mariana T.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "Cheguei com muitas dores nas costas e após poucas semanas de tratamento já senti uma diferença enorme. Equipe super atenciosa e profissional.",
    rating: 5,
  },
  {
    name: "Roberto F.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "Fiz reabilitação pós-cirúrgica no joelho e o acompanhamento foi excelente do início ao fim. Recomendo de olhos fechados.",
    rating: 5,
  },
  {
    name: "Camila O.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "O atendimento humanizado faz toda a diferença. Me senti acolhida desde a primeira avaliação até a alta.",
    rating: 5,
  },
  {
    name: "Eduardo L.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "Como atleta amador, precisava de um cuidado especializado. A fisioterapia esportiva daqui superou minhas expectativas.",
    rating: 5,
  },
  {
    name: "Beatriz A.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "Minha mãe fez fisioterapia geriátrica aqui e a evolução no equilíbrio e na disposição foi impressionante.",
    rating: 4,
  },
  {
    name: "Gustavo P.",
    city: "[CIDADE]/[ESTADO]",
    comment:
      "Estrutura moderna, profissionais qualificados e um plano de tratamento que realmente funcionou para o meu caso.",
    rating: 5,
  },
];
