import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog-data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ categoria: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { categoria, slug } = await params;
  const post = getPostBySlug(categoria, slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.category}/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}) {
  const { categoria, slug } = await params;
  const post = getPostBySlug(categoria, slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.fullName },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <section className="bg-cream pb-4 pt-14 sm:pt-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">{post.categoryLabel}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.1] text-petrol sm:text-5xl">
              {post.title}
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container className="max-w-3xl space-y-6">
          {post.content.map((paragraph) => (
            <Reveal key={paragraph} delay={0.03}>
              <p className="text-base leading-relaxed text-ink/75 sm:text-lg">{paragraph}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-cream pb-20 sm:pb-28">
          <Container className="max-w-3xl">
            <Reveal>
              <p className="eyebrow">Posts relacionados</p>
            </Reveal>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.08}>
                  <Link
                    href={`/blog/${r.category}/${r.slug}`}
                    className="group flex items-center justify-between border hairline p-6 transition-colors hover:border-ink/40"
                  >
                    <span className="font-display text-lg text-ink">{r.title}</span>
                    <ArrowRight
                      size={18}
                      className="text-accent transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTASection
        heading="Ficou com alguma dúvida sobre o seu caso?"
        text="Me chame no WhatsApp e vamos conversar sobre a sua situação específica."
        whatsappMessage={`Olá, Talita! Li o artigo "${post.title}" no blog e gostaria de tirar uma dúvida.`}
      />
    </>
  );
}
