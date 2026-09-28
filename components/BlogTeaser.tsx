import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { getAllPosts } from "@/lib/blog-data";

export function BlogTeaser() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Blog</p>
              <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight text-petrol sm:text-4xl">
                Conteúdo para te ajudar a decidir com segurança
              </h2>
            </div>
            <Link
              href="/blog"
              className="flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Ver todos os artigos
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        {posts.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link href={`/blog/${post.category}/${post.slug}`} className="group block">
                  <div className="aspect-[4/3] bg-stone" />
                  <p className="eyebrow mt-4">{post.categoryLabel}</p>
                  <h3 className="mt-2 font-display text-lg leading-snug text-petrol group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-14 border hairline p-10 text-center sm:p-14">
              <p className="font-display text-xl text-ink/80 sm:text-2xl">
                Os primeiros artigos estão a caminho.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink/60">
                Em breve, conteúdo sobre alto padrão, regularização, aquisição e distratos
                imobiliários — pensado para responder às suas dúvidas antes de contratar.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
