import { Star } from "lucide-react";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section className="section-padding bg-brand-mist" aria-labelledby="testimonials-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Depoimentos
          </p>
          <h2
            id="testimonials-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            O que nossos pacientes dizem
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={(index % 3) * 0.05}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <div
                  className="mb-3 flex gap-0.5"
                  aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < testimonial.rating
                          ? "h-4 w-4 fill-accent text-accent"
                          : "h-4 w-4 text-border"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/75">
                  &ldquo;{testimonial.comment}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full">
                    <PlaceholderMedia
                      label={`Foto de ${testimonial.name}`}
                      icon="UserRound"
                      tone="mist"
                      compact
                      className="h-full rounded-full"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-deep">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-foreground/50">
                      {testimonial.city}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
