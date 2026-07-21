import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-brand-mist"
      aria-labelledby="hero-heading"
    >
      <div className="container-site grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-4 inline-flex items-center rounded-full bg-accent/15 px-4 py-1.5 text-sm font-semibold text-brand-deep">
            Fisioterapia especializada em {siteConfig.address.city}
          </p>
          <h1
            id="hero-heading"
            className="text-balance font-heading text-4xl font-extrabold leading-tight text-brand-deep sm:text-5xl lg:text-6xl"
          >
            Recupere seu movimento, com quem entende de cuidado
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">
            Na {siteConfig.name} unimos avaliação individualizada, tecnologia
            em reabilitação e um atendimento humanizado para acelerar sua
            recuperação e devolver sua qualidade de vida.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 bg-accent px-7 text-base text-accent-foreground hover:bg-accent/85"
            >
              <Link href="#contato">
                Agendar Avaliação
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 border-brand-deep/20 px-7 text-base text-brand-deep hover:bg-white"
            >
              <a
                href={whatsappLink(
                  "Olá! Gostaria de agendar uma avaliação de fisioterapia.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Falar pelo WhatsApp
              </a>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-brand-deep/10 pt-8 sm:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
                  +{stat.value}
                </dd>
                <dd className="mt-1 text-sm text-foreground/65">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="order-1 lg:order-2">
          <div className="aspect-[4/5] w-full sm:aspect-square lg:aspect-[4/5]">
            <PlaceholderMedia
              label="Imagem institucional da clínica"
              icon="Building2"
              tone="deep"
              className="h-full shadow-2xl shadow-brand-deep/20"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
