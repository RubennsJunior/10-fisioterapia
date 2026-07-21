export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  content: string[];
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "como-prevenir-dores-na-coluna",
    category: "Saúde da Coluna",
    title: "Como prevenir dores na coluna no dia a dia",
    summary:
      "Pequenos hábitos posturais podem fazer uma grande diferença na saúde da sua coluna. Veja dicas práticas para o seu dia a dia.",
    date: "2026-05-12",
    content: [
      "As dores na coluna estão entre as queixas mais comuns em consultórios de fisioterapia, e grande parte dos casos está relacionada a hábitos posturais inadequados mantidos ao longo do dia.",
      "Manter a postura correta ao sentar, evitar longos períodos na mesma posição e fortalecer a musculatura do core são medidas simples que ajudam a prevenir dores e desconfortos.",
      "Além disso, pausas regulares durante o trabalho, alongamentos diários e o uso de mobiliário ergonômico contribuem significativamente para a saúde da coluna vertebral.",
      "Caso as dores persistam, é fundamental procurar avaliação de um fisioterapeuta para identificar a causa e iniciar um tratamento adequado.",
    ],
  },
  {
    slug: "beneficios-da-fisioterapia-preventiva",
    category: "Prevenção",
    title: "Benefícios da fisioterapia preventiva",
    summary:
      "Saiba como a fisioterapia preventiva pode ajudar a evitar lesões e manter a qualidade de vida a longo prazo.",
    date: "2026-04-28",
    content: [
      "A fisioterapia preventiva vai além do tratamento de lesões já instaladas: seu foco é identificar fatores de risco e corrigir desequilíbrios antes que se tornem um problema.",
      "Entre os principais benefícios estão a melhora da postura, o fortalecimento muscular equilibrado e o aumento da consciência corporal.",
      "Pessoas que praticam atividades físicas regularmente, trabalham em posições repetitivas ou possuem histórico de lesões se beneficiam especialmente desse tipo de acompanhamento.",
      "Investir em prevenção reduz significativamente o risco de afastamentos e contribui para uma vida mais ativa e saudável.",
    ],
  },
  {
    slug: "quando-procurar-um-fisioterapeuta",
    category: "Orientação",
    title: "Quando procurar um fisioterapeuta?",
    summary:
      "Entenda os principais sinais que indicam a necessidade de buscar acompanhamento fisioterapêutico especializado.",
    date: "2026-04-10",
    content: [
      "Muitas pessoas só procuram um fisioterapeuta quando a dor já está incapacitante, mas o ideal é buscar avaliação assim que os primeiros sinais aparecem.",
      "Dores persistentes, dificuldade de movimento, formigamentos, perda de força e recuperação pós-cirúrgica são situações que indicam a necessidade de acompanhamento especializado.",
      "A avaliação fisioterapêutica permite identificar a origem do problema e traçar um plano de tratamento individualizado, evitando que o quadro se agrave.",
      "Não espere a dor se tornar crônica: quanto antes o tratamento é iniciado, mais rápida tende a ser a recuperação.",
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
