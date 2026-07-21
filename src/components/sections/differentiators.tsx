import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { differentiators } from "@/lib/data/differentiators";

export function Differentiators() {
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;

  return (
    <section className="section-padding bg-brand-mist" aria-labelledby="differentiators-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Diferenciais
          </p>
          <h2
            id="differentiators-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Por que escolher a nossa clínica
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, index) => {
            const Icon = IconsMap[item.icon] ?? Icons.Sparkles;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-brand-deep/5">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-brand-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {item.description}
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
