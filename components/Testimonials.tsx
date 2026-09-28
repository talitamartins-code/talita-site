import { Star } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export type Testimonial = {
  name: string;
  rating: number;
  quote: string;
};

/**
 * Passar depoimentos reais (colhidos com autorização, conforme o Provimento
 * 205/2021 da OAB sobre publicidade) via prop `testimonials` assim que
 * estiverem disponíveis. Sem itens, mostramos um estado vazio elegante.
 */
export function Testimonials({ testimonials = [] }: { testimonials?: Testimonial[] }) {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <p className="eyebrow">Prova social</p>
          <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight text-petrol sm:text-4xl">
            O que meus clientes dizem
          </h2>
        </Reveal>

        {testimonials.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div className="h-full border hairline p-6">
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} weight="fill" size={16} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink/80">“{t.quote}”</p>
                  <p className="mt-4 text-sm font-medium text-ink">{t.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-14 border hairline bg-stone p-10 text-center sm:p-14">
              <p className="font-display text-xl text-ink/80 sm:text-2xl">
                Os depoimentos de clientes serão publicados em breve, com autorização prévia.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink/60">
                Enquanto isso, converse diretamente comigo no WhatsApp para tirar suas dúvidas
                sobre o seu caso.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
