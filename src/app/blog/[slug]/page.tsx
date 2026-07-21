import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { blogPosts, getBlogPostBySlug } from "@/lib/data/blog";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <article className="container-site section-padding max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/#blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />
      <Link
        href="/#blog"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para o Blog
      </Link>

      <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
        {post.category}
      </span>
      <h1 className="mt-4 text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl">
        {post.title}
      </h1>
      <div className="mt-3 flex items-center gap-1.5 text-sm text-foreground/50">
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>

      <div className="mt-8 aspect-[16/9] w-full">
        <PlaceholderMedia label={post.title} icon="Newspaper" tone="deep" className="h-full" />
      </div>

      <div className="mt-8 max-w-none text-base">
        {post.content.map((paragraph, index) => (
          <p key={index} className="mt-4 leading-relaxed text-foreground/80 first:mt-0">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
