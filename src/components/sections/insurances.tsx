import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { insurances } from "@/lib/data/insurances";

export function Insurances() {
  return (
    <section className="section-padding" aria-labelledby="insurances-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Convênios
          </p>
          <h2
            id="insurances-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Atendemos os principais convênios
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {insurances.map((insurance) => (
            <div
              key={insurance.name}
              className="flex h-20 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-center text-sm font-medium text-foreground/60"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {insurance.name}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" size="lg">
            Ver Todos os Convênios
          </Button>
        </div>
      </div>
    </section>
  );
}
