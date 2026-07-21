import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { technologies } from "@/lib/data/technologies";

export function Technologies() {
  const IconsMap = Icons as unknown as Record<string, LucideIcon>;

  return (
    <section className="section-padding bg-brand-deep text-white" aria-labelledby="technologies-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-aqua-light">
            Tecnologia
          </p>
          <h2
            id="technologies-heading"
            className="text-balance font-heading text-3xl font-bold sm:text-4xl"
          >
            Equipamentos modernos para resultados mais rápidos
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {technologies.map((tech, index) => {
            const Icon = IconsMap[tech.icon] ?? Icons.Cpu;
            return (
              <Reveal key={tech.title} delay={(index % 4) * 0.05}>
                <div className="flex h-full flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold">
                    {tech.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/65">
                    {tech.description}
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
