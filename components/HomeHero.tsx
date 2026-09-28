"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { buildWhatsAppLink } from "@/lib/site-config";

export function HomeHero() {
  return (
    <section className="relative min-h-[92vh] bg-cream sm:min-h-screen">
      <Container className="grid min-h-[92vh] grid-cols-1 items-center gap-16 py-16 sm:min-h-screen lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Direito Imobiliário e Patrimonial</p>
          <h1 className="mt-6 font-display text-4xl leading-[1.12] text-petrol sm:text-5xl md:text-6xl">
            Segurança jurídica para decisões patrimoniais relevantes
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-ink/70">
            Assessoria para famílias e investidores em operações imobiliárias de alto valor em
            Fortaleza.
          </p>
          <a
            href={buildWhatsAppLink(
              "Olá, Talita! Vim pelo site e gostaria de tirar uma dúvida sobre..."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center border border-petrol px-8 py-3.5 text-sm tracking-wide text-petrol transition-colors duration-300 hover:bg-petrol hover:text-cream"
          >
            Falar com a advogada
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] w-full lg:aspect-auto lg:h-[78vh]"
        >
          <Image
            src="/images/talita-portrait-wood.jpg"
            alt="Talita Martins, advogada especializada em Direito Imobiliário"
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
