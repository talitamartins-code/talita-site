import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export function HomeDepoimentos() {
  return (
    <section
      id="depoimentos"
      className="flex flex-col items-center gap-8 bg-tm-offwhite px-6 py-28 text-center sm:px-8 lg:px-12"
    >
      <Container className="flex max-w-3xl flex-col items-center gap-6">
        <Reveal className="flex flex-col items-center gap-5">
          <span className="font-tm-sans text-xs font-medium tracking-[0.32em] text-tm-gold-dark">
            DEPOIMENTOS
          </span>
          <h2 className="font-tm-script text-[clamp(30px,3.2vw,42px)] leading-[1.3] font-medium text-tm-charcoal">
            Onde a tranquilidade se tornou o resultado.
          </h2>
          <div className="font-tm-script text-6xl leading-none text-tm-gold/60">&#8220;</div>
          <p className="max-w-2xl font-tm-body text-[17px] leading-[1.7] font-light text-tm-warmgray">
            Grande parte do trabalho de assessoria acontece antes de qualquer decisão visível —
            na leitura de uma certidão, na revisão de uma cláusula, na pergunta certa feita no
            momento certo. O resultado, para quem já passou por esse processo, costuma ser o
            mesmo: a tranquilidade de saber que a compra foi bem fundamentada.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-4 border border-tm-hairline px-8 py-10 sm:px-12">
          <p className="font-tm-body text-sm leading-relaxed font-light text-tm-mutedgray">
            Os depoimentos de clientes reais serão publicados aqui em breve, com autorização
            prévia — em conformidade com as diretrizes de publicidade da OAB.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
