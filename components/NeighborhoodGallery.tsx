import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { bairros } from "@/lib/bairros-data";

export function NeighborhoodGallery() {
  return (
    <section className="bg-stone py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Onde atuo</p>
              <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight text-petrol sm:text-4xl">
                Bairros de alto padrão em Fortaleza
              </h2>
            </div>
            <Link
              href="/assessoria-imoveis-alto-padrao"
              className="flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Assessoria para alto padrão
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bairros.map((bairro, i) => (
            <Reveal key={bairro.name} delay={i * 0.07}>
              <div className="group relative aspect-[3/4] overflow-hidden">
                <Image
                  src={bairro.image}
                  alt={bairro.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-petrol/85 via-petrol/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl text-cream">{bairro.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-cream/75">
                    {bairro.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
