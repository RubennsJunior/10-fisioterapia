import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { blogPosts } from "@/lib/data/blog";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function Blog() {
  return (
    <section id="blog" className="section-padding" aria-labelledby="blog-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Blog
          </p>
          <h2
            id="blog-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Conteúdo para cuidar da sua saúde
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-brand-deep/5">
                <div className="aspect-[16/10] w-full">
                  <PlaceholderMedia
                    label={post.title}
                    icon="Newspaper"
                    tone={index % 2 === 0 ? "aqua" : "mist"}
                    className="h-full rounded-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-brand-deep">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">
                    {post.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs text-foreground/50">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Continuar Lendo
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
