import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { team, getTeamMemberBySlug } from "@/lib/data/team";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return {};

  return {
    title: member.name,
    description: member.bio,
    alternates: { canonical: `/equipe/${member.slug}` },
    openGraph: {
      title: `${member.name} | ${siteConfig.name}`,
      description: member.bio,
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  return (
    <article className="container-site section-padding">
      <Breadcrumbs
        items={[
          { label: "Equipe", href: "/#equipe" },
          { label: member.name, href: `/equipe/${member.slug}` },
        ]}
      />
      <Link
        href="/#equipe"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para Equipe
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="aspect-square w-full max-w-xs">
            <PlaceholderMedia
              label={`Foto de ${member.name}`}
              icon="UserRound"
              tone="deep"
              className="h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h1 className="font-heading text-3xl font-bold text-brand-deep sm:text-4xl">
            {member.name}
          </h1>
          <p className="mt-1 text-lg font-medium text-accent">{member.role}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-foreground/50">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            {member.crefito}
          </p>

          <p className="mt-6 max-w-2xl leading-relaxed text-foreground/75">
            {member.fullBio}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {member.specialties.map((specialty) => (
              <span
                key={specialty}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
              >
                {specialty}
              </span>
            ))}
          </div>

          <Button
            asChild
            className="mt-8 h-11 bg-accent text-accent-foreground hover:bg-accent/85"
          >
            <Link href="/#contato">Agendar Avaliação</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
