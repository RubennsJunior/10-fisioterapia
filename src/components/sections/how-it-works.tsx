import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { processSteps } from "@/lib/data/process";

export function HowItWorks() {
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;

  return (
    <section className="section-padding" aria-labelledby="how-it-works-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Como Funciona
          </p>
          <h2
            id="how-it-works-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Sua jornada de recuperação, passo a passo
          </h2>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div
            className="absolute inset-x-0 top-6 hidden h-px bg-border lg:block"
            aria-hidden="true"
          />
          {processSteps.map((step, index) => {
            const Icon = IconsMap[step.icon] ?? Icons.Activity;
            return (
              <Reveal key={step.step} delay={(index % 3) * 0.06}>
                <div className="relative flex flex-col items-start">
                  <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    Etapa {step.step}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-brand-deep">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
