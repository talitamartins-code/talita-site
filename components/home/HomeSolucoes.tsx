import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal, RevealGroup } from "@/components/Reveal";

const solucoes = [
  {
    number: "01.",
    title: "Assessoria Jurídica para Compra de Imóveis",
    text: "A compra de um imóvel envolve dezenas de decisões silenciosas — cada uma delas capaz de comprometer o patrimônio anos depois. Esta assessoria acompanha o processo desde a negociação até o registro definitivo, revisando o que a maioria dos compradores nunca chega a ler.",
    image: "/images/contratos-hero.jpg",
    imageAlt: "Ambiente interno sofisticado em madeira escura e mármore",
    // TODO(cliente): criar página pilar dedicada e atualizar este link.
    href: "/assessoria-compra-imoveis",
  },
  {
    number: "02.",
    title: "Due Diligence Imobiliária",
    text: "Toda matrícula conta uma história. Nem sempre ela aparece na primeira leitura. A due diligence investiga ônus, restrições e riscos ocultos antes que se tornem parte do seu patrimônio.",
    image: "/images/due-diligence-hero.jpg",
    imageAlt: "Detalhe arquitetônico em concreto ao entardecer, com brises geométricos",
    href: "/servicos/due-diligence",
  },
  {
    number: "03.",
    title: "Regularização de Imóveis",
    text: "Um imóvel irregular carrega valor represado. A regularização devolve a um bem sua condição plena — jurídica, registral e patrimonial — restaurando o que ele realmente vale.",
    image: "/images/regularizacao-hero.jpg",
    imageAlt: "Fachada residencial contemporânea em madeira e pedra, com palmeiras",
    href: "/servicos/regularizacao-de-imoveis",
  },
  {
    number: "04.",
    title: "Planejamento Patrimonial",
    text: "A forma como um imóvel é adquirido determina como ele será protegido, sucedido e transmitido. O planejamento patrimonial estrutura essa decisão antes que ela precise ser corrigida.",
    image: "/images/inventario-hero.jpg",
    imageAlt: "Sala de estar clara vista de cima, ambiente familiar e acolhedor",
    // TODO(cliente): criar página pilar dedicada e atualizar este link.
    href: "/planejamento-patrimonial",
  },
];

export function HomeSolucoes() {
  return (
    <section id="solucoes" className="bg-tm-mist py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <div className="flex flex-col gap-5 max-w-3xl">
            <span className="font-tm-sans text-xs font-medium tracking-[0.28em] text-tm-gold-dark">
              SOLUÇÕES ESTRATÉGICAS
            </span>
            <h2 className="font-tm-serif text-[clamp(30px,3.4vw,42px)] leading-[1.28] font-medium text-tm-charcoal">
              Quatro frentes de atuação para proteger sua decisão patrimonial.
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {solucoes.map((s, i) => (
            <Reveal key={s.title} as="div" delay={i * 0.08}>
              <Link
                href={s.href}
                className={`group flex h-full flex-col gap-5 lg:px-8 ${
                  i > 0 ? "lg:border-l lg:border-tm-hairline" : ""
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    width={480}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2.5">
                  <span className="font-tm-sans text-[13px] tracking-[0.15em] text-tm-gold-dark">
                    {s.number}
                  </span>
                  <h3 className="font-tm-serif text-xl leading-tight font-medium text-tm-charcoal">
                    {s.title}
                  </h3>
                  <p className="font-tm-body text-[14.5px] leading-relaxed font-light text-tm-warmgray">
                    {s.text}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
