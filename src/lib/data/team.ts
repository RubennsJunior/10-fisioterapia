export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  crefito: string;
  bio: string;
  fullBio: string;
  specialties: string[];
};

export const team: TeamMember[] = [
  {
    slug: "dra-ana-silveira",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta Ortopédica",
    crefito: "CREFITO [00000-F]",
    bio: "Especialista em reabilitação ortopédica e traumato-ortopédica, com foco em recuperação funcional.",
    fullBio:
      "Fisioterapeuta com ampla experiência em reabilitação ortopédica e esportiva, [NOME DO PROFISSIONAL] atua há mais de uma década ajudando pacientes a recuperarem sua mobilidade e qualidade de vida. Pós-graduada em Terapia Manual, dedica-se a oferecer um atendimento individualizado e baseado em evidências científicas.",
    specialties: ["Fisioterapia Ortopédica", "Terapia Manual", "RPG"],
  },
  {
    slug: "dr-carlos-mendes",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta Neurológico",
    crefito: "CREFITO [00000-F]",
    bio: "Dedicado à reabilitação neurológica, com experiência em AVC e doenças neurodegenerativas.",
    fullBio:
      "Com sólida formação em neurorreabilitação, [NOME DO PROFISSIONAL] auxilia pacientes com sequelas neurológicas a recuperarem autonomia e funcionalidade. Atua com abordagem multidisciplinar, sempre priorizando o bem-estar e a evolução gradual de cada paciente.",
    specialties: ["Fisioterapia Neurológica", "Reabilitação Funcional"],
  },
  {
    slug: "dra-fernanda-costa",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta Esportiva",
    crefito: "CREFITO [00000-F]",
    bio: "Especializada em lesões esportivas e preparação física para atletas amadores e profissionais.",
    fullBio:
      "Apaixonada por esporte e performance, [NOME DO PROFISSIONAL] atende atletas de diversas modalidades, unindo fisioterapia esportiva e treinamento funcional para prevenir lesões e otimizar o retorno à atividade física.",
    specialties: ["Fisioterapia Esportiva", "Treinamento Funcional"],
  },
  {
    slug: "dr-rafael-souza",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta em Pilates Clínico",
    crefito: "CREFITO [00000-F]",
    bio: "Instrutor certificado de Pilates Clínico com foco em postura e reabilitação funcional.",
    fullBio:
      "[NOME DO PROFISSIONAL] é especialista em Pilates Clínico, unindo técnica apurada e olhar terapêutico para tratar desequilíbrios posturais e fortalecer o corpo de forma consciente e segura.",
    specialties: ["Pilates Clínico", "Correção Postural"],
  },
  {
    slug: "dra-juliana-martins",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta Pélvica",
    crefito: "CREFITO [00000-F]",
    bio: "Referência em saúde pélvica, atendimento no pré e pós-natal e disfunções do assoalho pélvico.",
    fullBio:
      "Com formação especializada em fisioterapia pélvica, [NOME DO PROFISSIONAL] oferece acolhimento e tratamento humanizado para gestantes, puérperas e pacientes com disfunções do assoalho pélvico.",
    specialties: ["Fisioterapia Pélvica", "Saúde da Mulher"],
  },
  {
    slug: "dr-marcelo-alves",
    name: "[NOME DO PROFISSIONAL]",
    role: "Fisioterapeuta Geriátrico",
    crefito: "CREFITO [00000-F]",
    bio: "Dedicado ao cuidado da terceira idade, com foco em prevenção de quedas e autonomia funcional.",
    fullBio:
      "[NOME DO PROFISSIONAL] atua com foco na fisioterapia geriátrica, promovendo qualidade de vida, segurança e independência para pacientes idosos através de programas terapêuticos individualizados.",
    specialties: ["Fisioterapia Geriátrica", "Reabilitação Funcional"],
  },
];

export function getTeamMemberBySlug(slug: string) {
  return team.find((t) => t.slug === slug);
}
