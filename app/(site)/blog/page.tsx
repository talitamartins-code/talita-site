import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { blogCategories, getAllPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: { absolute: "Blog | Talita Martins Advocacia Imobiliária" },
  description:
    "Artigos sobre direito imobiliário em Fortaleza: alto padrão, regularização, aquisição e distratos, escritos para ajudar você a decidir com segurança.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const allPosts = getAllPosts();
  const posts = categoria ? allPosts.filter((p) => p.category === categoria) : allPosts;

  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <p className="eyebrow">Blog</p>
          <h1 className="mt-4 max-w-lg font-display text-4xl leading-tight text-petrol sm:text-5xl">
            Conteúdo para te ajudar a decidir com segurança
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/blog"
              className={`border px-4 py-2 text-sm transition-colors duration-300 ${
                !categoria
                  ? "border-petrol bg-petrol text-cream"
                  : "hairline text-ink/70 hover:border-ink/40"
              }`}
            >
              Todos
            </Link>
            {blogCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog?categoria=${cat.slug}`}
                className={`border px-4 py-2 text-sm transition-colors duration-300 ${
                  categoria === cat.slug
                    ? "border-petrol bg-petrol text-cream"
                    : "hairline text-ink/70 hover:border-ink/40"
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </Reveal>

        {posts.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link href={`/blog/${post.category}/${post.slug}`} className="group block">
                  <div className="aspect-[4/3] bg-stone" />
                  <p className="eyebrow mt-4">{post.categoryLabel}</p>
                  <h2 className="mt-2 font-display text-lg leading-snug text-petrol group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-ink/65">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-14 border hairline p-10 text-center sm:p-16">
              <p className="font-display text-2xl text-ink/80 sm:text-3xl">
                Os primeiros artigos estão a caminho.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink/60">
                Em breve, conteúdo sobre alto padrão, regularização, aquisição e distratos
                imobiliários. Enquanto isso, fale diretamente comigo pelo WhatsApp para tirar suas
                dúvidas.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
