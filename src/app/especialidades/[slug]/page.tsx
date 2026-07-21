import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { specialties, getSpecialtyBySlug } from "@/lib/data/specialties";
import { siteConfig, whatsappLink } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) return {};

  return {
    title: specialty.title,
    description: specialty.shortDescription,
    alternates: { canonical: `/especialidades/${specialty.slug}` },
    openGraph: {
      title: `${specialty.title} | ${siteConfig.name}`,
      description: specialty.shortDescription,
    },
  };
}

export default async function SpecialtyPage({ params }: Props) {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) notFound();

  const IconsMap = Icons as unknown as Record<string, LucideIcon>;
  const Icon = IconsMap[specialty.icon] ?? Icons.Activity;

  return (
    <article>
      <div className="bg-brand-mist">
        <div className="container-site py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { label: "Especialidades", href: "/#especialidades" },
              { label: specialty.title, href: `/especialidades/${specialty.slug}` },
            ]}
          />
          <Link
            href="/#especialidades"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para Especialidades
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl">
                {specialty.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-foreground/70">
                {specialty.description}
              </p>
            </div>
            <div className="aspect-[16/10] w-full">
              <PlaceholderMedia
                label={specialty.title}
                icon={specialty.icon}
                tone="deep"
                className="h-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-site section-padding">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xl font-semibold text-brand-deep">
              Benefícios do tratamento
            </h2>
            <ul className="mt-5 space-y-3">
              {specialty.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-foreground/75">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24 lg:h-fit">
            <h2 className="font-heading text-lg font-semibold text-brand-deep">
              Agende sua avaliação
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              Fale com nossa equipe e descubra o melhor plano de tratamento
              para o seu caso.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Button asChild className="h-11 bg-accent text-accent-foreground hover:bg-accent/85">
                <Link href="/#contato">Agendar Avaliação</Link>
              </Button>
              <Button asChild variant="outline" className="h-11">
                <a
                  href={whatsappLink(
                    `Olá! Gostaria de saber mais sobre ${specialty.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Falar pelo WhatsApp
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
