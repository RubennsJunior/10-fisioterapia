import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { treatments } from "@/lib/data/treatments";

export function Treatments() {
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;

  return (
    <section id="tratamentos" className="section-padding bg-brand-mist" aria-labelledby="treatments-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Tratamentos
          </p>
          <h2
            id="treatments-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Recursos terapêuticos utilizados em cada etapa
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => {
            const Icon = IconsMap[treatment.icon] ?? Icons.Activity;
            return (
              <Reveal key={treatment.title} delay={(index % 3) * 0.05}>
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-brand-deep">
                      {treatment.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/65">
                      {treatment.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
