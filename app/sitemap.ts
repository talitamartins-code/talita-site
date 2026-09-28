import type { MetadataRoute } from "next";
import { services } from "@/lib/services-data";
import { blogPosts } from "@/lib/blog-data";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/sobre",
    "/contato",
    "/blog",
    "/perguntas-frequentes",
    ...services.map((s) => s.path),
  ];

  const blogRoutes = blogPosts.map((p) => `/blog/${p.category}/${p.slug}`);

  return [...staticRoutes, ...blogRoutes].map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
