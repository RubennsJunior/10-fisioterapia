import Link from "next/link";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/data/team";

export function Team() {
  return (
    <section id="equipe" className="section-padding" aria-labelledby="team-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Equipe
          </p>
          <h2
            id="team-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Profissionais especializados e comprometidos com você
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <Reveal key={member.slug} delay={(index % 3) * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-brand-deep/5">
                <div className="aspect-[4/3] w-full">
                  <PlaceholderMedia
                    label={`Foto de ${member.name}`}
                    icon="UserRound"
                    tone="mist"
                    className="h-full rounded-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-semibold text-brand-deep">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-accent">{member.role}</p>
                  <p className="mt-1 text-xs text-foreground/50">
                    {member.crefito}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/65">
                    {member.bio}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 w-full"
                  >
                    <Link href={`/equipe/${member.slug}`}>
                      Conhecer Profissional
                    </Link>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
