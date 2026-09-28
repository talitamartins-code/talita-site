export type BlogCategory = "alto-padrao" | "regularizacao" | "aquisicao" | "distratos";

export const blogCategories: { slug: BlogCategory; label: string }[] = [
  { slug: "alto-padrao", label: "Alto Padrão" },
  { slug: "regularizacao", label: "Regularização" },
  { slug: "aquisicao", label: "Aquisição" },
  { slug: "distratos", label: "Distratos" },
];

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  categoryLabel: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  content: string[];
  publishedAt: string;
};

/**
 * Nenhum artigo publicado ainda — o cliente optou por não subir posts
 * fictícios na primeira entrega. Adicionar objetos aqui conforme os
 * artigos reais forem escritos; a listagem e o template já estão prontos.
 */
export const blogPosts: BlogPost[] = [];

export function getAllPosts() {
  return blogPosts;
}

export function getPostBySlug(category: string, slug: string) {
  return blogPosts.find((p) => p.category === category && p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  return blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, limit);
}
