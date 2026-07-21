export type Specialty = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  icon: string;
};

export const specialties: Specialty[] = [
  {
    slug: "fisioterapia-ortopedica",
    title: "Fisioterapia Ortopédica",
    shortDescription:
      "Tratamento de lesões musculoesqueléticas, fraturas e dores articulares.",
    description:
      "A Fisioterapia Ortopédica é voltada para o diagnóstico e tratamento de disfunções do sistema musculoesquelético, incluindo ossos, articulações, músculos, ligamentos e tendões. Utilizamos protocolos personalizados para acelerar a recuperação e prevenir recidivas.",
    benefits: [
      "Redução de dores articulares e musculares",
      "Recuperação de fraturas e pós-cirúrgicos",
      "Melhora da mobilidade e amplitude de movimento",
      "Prevenção de novas lesões",
    ],
    icon: "Bone",
  },
  {
    slug: "fisioterapia-neurologica",
    title: "Fisioterapia Neurológica",
    shortDescription:
      "Reabilitação de pacientes com AVC, Parkinson e outras condições neurológicas.",
    description:
      "Especializada na reabilitação de pacientes com disfunções do sistema nervoso central e periférico, como AVC, Parkinson, esclerose múltipla e lesões medulares, com foco na recuperação funcional e autonomia.",
    benefits: [
      "Estímulo à neuroplasticidade",
      "Melhora do equilíbrio e coordenação motora",
      "Ganho de independência nas atividades diárias",
      "Acompanhamento multidisciplinar",
    ],
    icon: "Brain",
  },
  {
    slug: "fisioterapia-esportiva",
    title: "Fisioterapia Esportiva",
    shortDescription:
      "Prevenção e tratamento de lesões relacionadas à prática esportiva.",
    description:
      "Voltada para atletas amadores e profissionais, atuando na prevenção de lesões, tratamento de traumas esportivos e otimização do desempenho físico através de protocolos específicos para cada modalidade.",
    benefits: [
      "Retorno seguro à prática esportiva",
      "Prevenção de lesões recorrentes",
      "Melhora do desempenho físico",
      "Avaliação biomecânica especializada",
    ],
    icon: "Trophy",
  },
  {
    slug: "fisioterapia-traumato-ortopedica",
    title: "Fisioterapia Traumato-Ortopédica",
    shortDescription:
      "Reabilitação especializada em traumas e cirurgias ortopédicas.",
    description:
      "Foco na reabilitação de pacientes que sofreram traumas ou passaram por procedimentos cirúrgicos ortopédicos, como próteses, artroscopias e fixações, com plano de tratamento progressivo e individualizado.",
    benefits: [
      "Recuperação pós-cirúrgica acelerada",
      "Redução de edemas e dor",
      "Fortalecimento muscular gradual",
      "Retorno seguro às atividades cotidianas",
    ],
    icon: "Cross",
  },
  {
    slug: "fisioterapia-respiratoria",
    title: "Fisioterapia Respiratória",
    shortDescription: "Tratamento de disfunções pulmonares e respiratórias.",
    description:
      "Indicada para pacientes com doenças respiratórias crônicas ou agudas, como DPOC, asma e pós-COVID, utilizando técnicas de higiene brônquica e reeducação respiratória.",
    benefits: [
      "Melhora da capacidade pulmonar",
      "Redução da falta de ar",
      "Higiene brônquica eficiente",
      "Aumento da tolerância ao esforço",
    ],
    icon: "Wind",
  },
  {
    slug: "fisioterapia-geriatrica",
    title: "Fisioterapia Geriátrica",
    shortDescription:
      "Cuidados especializados para manutenção da mobilidade na terceira idade.",
    description:
      "Voltada à população idosa, com foco na prevenção de quedas, manutenção da autonomia funcional, fortalecimento muscular e melhora da qualidade de vida.",
    benefits: [
      "Prevenção de quedas",
      "Manutenção da independência funcional",
      "Fortalecimento muscular e ósseo",
      "Melhora do equilíbrio",
    ],
    icon: "HeartHandshake",
  },
  {
    slug: "fisioterapia-pediatrica",
    title: "Fisioterapia Pediátrica",
    shortDescription: "Acompanhamento do desenvolvimento motor infantil.",
    description:
      "Atendimento especializado para bebês e crianças com atrasos no desenvolvimento motor, alterações posturais ou condições neurológicas, em ambiente lúdico e acolhedor.",
    benefits: [
      "Estímulo ao desenvolvimento motor",
      "Ambiente lúdico e acolhedor",
      "Acompanhamento dos marcos motores",
      "Orientação familiar especializada",
    ],
    icon: "Baby",
  },
  {
    slug: "fisioterapia-pelvica",
    title: "Fisioterapia Pélvica",
    shortDescription: "Tratamento de disfunções do assoalho pélvico.",
    description:
      "Especializada no tratamento de disfunções do assoalho pélvico, incontinência urinária, dores pélvicas e reabilitação no pré e pós-natal, com abordagem individualizada e humanizada.",
    benefits: [
      "Fortalecimento do assoalho pélvico",
      "Tratamento de incontinência urinária",
      "Preparação e recuperação no pós-parto",
      "Redução de dores pélvicas",
    ],
    icon: "ShieldPlus",
  },
  {
    slug: "reabilitacao-pos-cirurgica",
    title: "Reabilitação Pós-Cirúrgica",
    shortDescription: "Recuperação estruturada após procedimentos cirúrgicos.",
    description:
      "Programa de reabilitação estruturado em fases, elaborado em conjunto com a equipe médica, para garantir uma recuperação segura, progressiva e funcional após cirurgias.",
    benefits: [
      "Protocolo alinhado com a equipe médica",
      "Recuperação progressiva e segura",
      "Redução do tempo de afastamento",
      "Prevenção de complicações pós-operatórias",
    ],
    icon: "Stethoscope",
  },
  {
    slug: "reabilitacao-funcional",
    title: "Reabilitação Funcional",
    shortDescription: "Restabelecimento de movimentos e funções do dia a dia.",
    description:
      "Trabalha a recuperação de padrões de movimento essenciais para as atividades cotidianas, promovendo autonomia, força e estabilidade nas tarefas do dia a dia.",
    benefits: [
      "Restabelecimento de movimentos funcionais",
      "Ganho de força e estabilidade",
      "Maior autonomia no cotidiano",
      "Prevenção de novas limitações",
    ],
    icon: "Activity",
  },
  {
    slug: "pilates-clinico",
    title: "Pilates Clínico",
    shortDescription: "Método terapêutico para fortalecimento e postura.",
    description:
      "Método de exercícios orientado por fisioterapeutas, com foco terapêutico no fortalecimento do core, melhora postural, flexibilidade e consciência corporal.",
    benefits: [
      "Fortalecimento do core",
      "Melhora da postura",
      "Aumento da flexibilidade",
      "Consciência corporal ampliada",
    ],
    icon: "PersonStanding",
  },
  {
    slug: "rpg",
    title: "RPG (Reeducação Postural Global)",
    shortDescription: "Técnica de alongamento global para correção postural.",
    description:
      "Método terapêutico que trabalha as cadeias musculares de forma global, corrigindo desequilíbrios posturais e aliviando tensões através de posturas de alongamento ativo.",
    benefits: [
      "Correção de desvios posturais",
      "Alívio de tensões musculares",
      "Melhora da consciência corporal",
      "Tratamento individualizado",
    ],
    icon: "Move",
  },
  {
    slug: "quiropraxia",
    title: "Quiropraxia",
    shortDescription: "Ajustes manuais para o sistema neuromusculoesquelético.",
    description:
      "Técnica manual voltada para o diagnóstico e tratamento de disfunções da coluna vertebral e articulações, promovendo alívio de dores e melhora da função neuromuscular.",
    benefits: [
      "Alívio de dores na coluna",
      "Melhora da mobilidade articular",
      "Redução de tensões musculares",
      "Abordagem manual especializada",
    ],
    icon: "Sparkles",
  },
  {
    slug: "osteopatia",
    title: "Osteopatia",
    shortDescription: "Abordagem manual holística para o equilíbrio do corpo.",
    description:
      "Terapia manual que considera o corpo como um todo integrado, buscando identificar e tratar a origem das disfunções através de técnicas manuais suaves e específicas.",
    benefits: [
      "Abordagem holística e individualizada",
      "Alívio de dores crônicas",
      "Melhora da mobilidade dos tecidos",
      "Equilíbrio funcional do corpo",
    ],
    icon: "Hand",
  },
  {
    slug: "acupuntura",
    title: "Acupuntura",
    shortDescription: "Técnica milenar para alívio de dores e bem-estar.",
    description:
      "Técnica complementar baseada na medicina tradicional chinesa, utilizada para alívio de dores, redução de inflamações e promoção do relaxamento e bem-estar geral.",
    benefits: [
      "Alívio natural da dor",
      "Redução de processos inflamatórios",
      "Promoção do relaxamento",
      "Complemento aos tratamentos convencionais",
    ],
    icon: "Zap",
  },
  {
    slug: "liberacao-miofascial",
    title: "Liberação Miofascial",
    shortDescription: "Técnica manual para liberar tensões na fáscia muscular.",
    description:
      "Técnica manual que atua sobre a fáscia muscular, liberando tensões e aderências que podem causar dor e restrição de movimento, promovendo maior liberdade de movimento.",
    benefits: [
      "Liberação de tensões musculares",
      "Melhora da amplitude de movimento",
      "Redução de pontos de dor",
      "Complemento a outros tratamentos",
    ],
    icon: "Waves",
  },
  {
    slug: "dry-needling",
    title: "Dry Needling",
    shortDescription: "Punção seca para tratamento de pontos-gatilho miofasciais.",
    description:
      "Técnica invasiva que utiliza agulhas finas para tratar pontos-gatilho miofasciais, promovendo alívio rápido da dor muscular e relaxamento da musculatura tensionada.",
    benefits: [
      "Alívio rápido de pontos de dor",
      "Relaxamento muscular profundo",
      "Técnica realizada por profissionais especializados",
      "Complemento eficaz à cinesioterapia",
    ],
    icon: "Target",
  },
];

export function getSpecialtyBySlug(slug: string) {
  return specialties.find((s) => s.slug === slug);
}
