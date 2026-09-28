"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { buildWhatsAppLink } from "@/lib/site-config";

export function HomeHeroEditorial() {
  return (
    <section className="relative overflow-hidden bg-tm-offwhite">
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -left-6 select-none font-tm-serif text-[clamp(160px,18vw,260px)] leading-none tracking-tight text-tm-charcoal opacity-[0.045]"
      >
        TM
      </span>

      <Container className="relative grid grid-cols-1 items-center gap-14 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-7"
        >
          <span className="font-tm-sans text-xs font-medium tracking-[0.32em] text-tm-gold-dark">
            ASSESSORIA JURÍDICA PARA COMPRA DE IMÓVEIS
          </span>

          <h1 className="max-w-xl font-tm-script text-[clamp(42px,5vw,62px)] leading-[1.16] font-medium text-tm-charcoal">
            Comprar um imóvel é uma decisão patrimonial. Trate-a como tal.
          </h1>

          <p className="max-w-lg font-tm-body text-[17px] leading-relaxed font-light text-tm-warmgray">
            Assessoria jurídica especializada em compra de imóveis no Ceará — atuando antes da
            assinatura, para que cada cláusula, certidão e registro sustente a decisão que você
            está tomando.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-6">
            <a
              href={buildWhatsAppLink(
                "Olá, Talita! Estou avaliando a compra de um imóvel e gostaria de falar antes de assinar qualquer contrato."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 border border-tm-charcoal px-8 py-5 font-tm-sans text-xs tracking-[0.2em] text-tm-charcoal transition-all duration-300 hover:border-tm-navy hover:bg-tm-navy hover:text-tm-offwhite"
            >
              FALAR COM A ADVOGADA ANTES DE ASSINAR <span>→</span>
            </a>
            <a
              href="#metodologia"
              className="font-tm-sans text-xs tracking-[0.2em] text-tm-charcoal underline decoration-tm-gold decoration-1 underline-offset-4 transition-colors hover:text-tm-gold-dark"
            >
              ENTENDER A METODOLOGIA
            </a>
          </div>

          <p className="max-w-md font-tm-body text-sm leading-relaxed text-tm-mutedgray">
            Atuação discreta e estratégica para compradores, investidores, famílias e estrangeiros
            interessados em imóveis no Ceará.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] w-full lg:aspect-auto lg:h-[70vh]"
        >
          <Image
            src="/images/alto-padrao-hero.jpg"
            alt="Residência contemporânea de alto padrão em Fortaleza, arquitetura em pedra e madeira"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </Container>
    </section>
  );
}
