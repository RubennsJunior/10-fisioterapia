import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { specialties } from "@/lib/data/specialties";

export function Specialties() {
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;

  return (
    <section id="especialidades" className="section-padding" aria-labelledby="specialties-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Especialidades
          </p>
          <h2
            id="specialties-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Tratamentos especializados para cada necessidade
          </h2>
          <p className="mt-4 text-foreground/70">
            Uma equipe multidisciplinar preparada para atender desde
            reabilitações ortopédicas até condições neurológicas complexas.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((specialty, index) => {
            const Icon = IconsMap[specialty.icon] ?? Icons.Activity;
            return (
              <Reveal key={specialty.slug} delay={(index % 3) * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-brand-deep/5">
                  <div className="aspect-[16/10] w-full">
                    <PlaceholderMedia
                      label={specialty.title}
                      icon={specialty.icon}
                      tone="mist"
                      className="h-full rounded-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-brand-deep">
                      {specialty.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">
                      {specialty.shortDescription}
                    </p>
                    <Link
                      href={`/especialidades/${specialty.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Saiba Mais
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
