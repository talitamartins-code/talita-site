"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { generalFaq } from "@/lib/faq-data";

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-tm-offwhite py-24 sm:py-32">
      <Container className="flex flex-col gap-16 lg:flex-row lg:gap-16">
        <Reveal className="flex flex-1 flex-col gap-5 lg:basis-[38%]">
          <span className="font-tm-sans text-xs font-medium tracking-[0.28em] text-tm-gold-dark">
            PERGUNTAS FREQUENTES
          </span>
          <h2 className="font-tm-script text-[clamp(30px,3.4vw,42px)] leading-[1.28] font-medium text-tm-charcoal">
            Perguntas frequentes sobre a compra de um imóvel.
          </h2>
          <p className="max-w-md font-tm-body text-base leading-relaxed font-light text-tm-warmgray">
            Reunimos aqui as dúvidas mais recorrentes de investidores nacionais e internacionais
            sobre segurança jurídica, estruturação patrimonial e o mercado imobiliário de alto
            padrão no Ceará.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-1 flex-col border-t border-tm-hairline lg:basis-[55%]">
          {generalFaq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-tm-hairline">
                <button
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-panel-${index}`}
                >
                  <h3 className="font-tm-script text-xl font-medium text-tm-charcoal">
                    <span className="text-tm-gold-dark">
                      {String(index + 1).padStart(2, "0")}.
                    </span>{" "}
                    {item.question}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-none font-tm-body text-xl font-light text-tm-gold"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`home-faq-panel-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 font-tm-body text-[15px] leading-relaxed font-light text-tm-warmgray">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
