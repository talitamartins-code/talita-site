import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal, RevealGroup } from "@/components/Reveal";

const categorias = [
  {
    slug: "compra-segura",
    title: "Compra Segura",
    text: "O que verificar antes de assinar qualquer proposta ou contrato.",
  },
  {
    slug: "due-diligence",
    title: "Due Diligence",
    text: "Leitura de matrículas, certidões e riscos ocultos em imóveis.",
  },
  {
    slug: "contratos",
    title: "Contratos",
    text: "Cláusulas que protegem (ou expõem) o comprador.",
  },
  {
    slug: "mercado-imobiliario",
    title: "Mercado Imobiliário",
    text: "Leituras e tendências do alto padrão em Fortaleza e no Ceará.",
  },
  {
    slug: "investimentos",
    title: "Investimentos",
    text: "Decisões patrimoniais para quem compra imóveis como ativo.",
  },
  {
    slug: "regularizacao",
    title: "Regularização",
    text: "O caminho jurídico para imóveis com pendências registrais.",
  },
  {
    slug: "compra-por-estrangeiros",
    title: "Compra por Estrangeiros",
    text: "O que muda quando o comprador reside fora do Brasil.",
  },
  {
    slug: "patrimonio",
    title: "Patrimônio",
    text: "Planejamento sucessório e estruturação de bens imóveis.",
  },
  {
    slug: "alto-padrao",
    title: "Alto Padrão",
    text: "Particularidades jurídicas de imóveis de maior valor e complexidade.",
  },
];

export function HomeInsights() {
  return (
    <section id="insights" className="bg-tm-linen py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className="font-tm-script text-[clamp(30px,3.4vw,44px)] leading-[1.28] font-medium text-tm-charcoal">
            Inteligência de mercado para decisões patrimoniais.
          </h2>
          <p className="font-tm-body text-base font-light text-tm-warmgray">
            Análises e atualizações jurídicas para compradores, investidores e estrangeiros.
          </p>
          <div className="h-px w-11 bg-tm-gold" />
          <span className="font-tm-sans text-xs font-medium tracking-[0.28em] text-tm-gold-dark">
            ANÁLISES JURÍDICAS E ECONÔMICAS SOBRE O ECOSSISTEMA IMOBILIÁRIO DO CEARÁ
          </span>
          <p className="mt-2 max-w-xl font-tm-body text-[15px] leading-relaxed font-light text-tm-warmgray">
            O mercado imobiliário de alto padrão no Ceará se move por sinais que raramente
            aparecem nos anúncios. Aqui, reunimos análises, atualizações regulatórias e leituras
            de mercado para quem trata a compra de um imóvel como parte de uma estratégia
            patrimonial mais ampla.
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map((c) => (
            <Reveal key={c.slug} as="div">
              <Link
                href={`/blog/${c.slug}`}
                className="group flex h-full flex-col gap-3 border border-tm-hairline bg-tm-offwhite/60 p-7 transition-colors duration-300 hover:border-tm-gold"
              >
                <h3 className="font-tm-script text-xl font-medium text-tm-charcoal transition-colors duration-300 group-hover:text-tm-gold-dark">
                  {c.title}
                </h3>
                <p className="font-tm-body text-sm leading-relaxed font-light text-tm-warmgray">
                  {c.text}
                </p>
              </Link>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="self-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3.5 border border-tm-charcoal px-9 py-5 font-tm-sans text-xs tracking-[0.2em] text-tm-charcoal transition-all duration-300 hover:bg-tm-navy hover:border-tm-navy hover:text-tm-offwhite"
          >
            EXPLORAR TODOS OS INSIGHTS <span>→</span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
