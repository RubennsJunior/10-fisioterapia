import { Target, Eye, HeartHandshake } from "lucide-react";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/site-config";

const pillars = [
  {
    icon: Target,
    title: "Missão",
    description:
      "Promover a recuperação funcional e o bem-estar dos nossos pacientes através de tratamentos personalizados, humanizados e baseados em evidências científicas.",
  },
  {
    icon: Eye,
    title: "Visão",
    description:
      "Ser referência regional em fisioterapia e reabilitação, reconhecida pela excelência técnica, inovação e cuidado centrado no paciente.",
  },
  {
    icon: HeartHandshake,
    title: "Valores",
    description:
      "Ética, empatia, compromisso com resultados, atualização constante e respeito à individualidade de cada história de recuperação.",
  },
];

export function About() {
  return (
    <section id="sobre" className="section-padding" aria-labelledby="about-heading">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="aspect-[4/3] w-full">
            <PlaceholderMedia
              label="Imagem institucional — equipe em atendimento"
              icon="Users"
              tone="aqua"
              className="h-full"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Sobre a Clínica
          </p>
          <h2
            id="about-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Mais de uma década cuidando do movimento e da qualidade de vida
          </h2>
          <p className="mt-5 leading-relaxed text-foreground/75">
            Fundada com o propósito de oferecer um atendimento fisioterapêutico
            diferenciado, a {siteConfig.name} nasceu da união entre técnica,
            ciência e sensibilidade humana. Ao longo dos anos, construímos uma
            trajetória pautada pela confiança de milhares de pacientes que
            encontraram aqui um espaço de acolhimento e recuperação.
          </p>
          <p className="mt-4 leading-relaxed text-foreground/75">
            Investimos continuamente em capacitação profissional e em
            tecnologia de ponta, sempre com o objetivo de proporcionar os
            melhores resultados terapêuticos e uma experiência confortável em
            cada etapa do tratamento.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                  <pillar.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base font-semibold text-brand-deep">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
