import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { specialties } from "@/lib/data/specialties";
import { team } from "@/lib/data/team";
import { blogPosts } from "@/lib/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/politica-de-privacidade`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/termos-de-uso`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const specialtyRoutes: MetadataRoute.Sitemap = specialties.map((s) => ({
    url: `${base}/especialidades/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const teamRoutes: MetadataRoute.Sitemap = team.map((member) => ({
    url: `${base}/equipe/${member.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    changeFrequency: "monthly",
    lastModified: post.date,
    priority: 0.7,
  }));

  return [...staticRoutes, ...specialtyRoutes, ...teamRoutes, ...blogRoutes];
}
