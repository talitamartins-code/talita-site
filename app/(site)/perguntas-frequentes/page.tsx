import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { generalFaq } from "@/lib/faq-data";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: { absolute: "Perguntas Frequentes | Talita Martins Advocacia Imobiliária" },
  description:
    "Tire suas dúvidas sobre contratos, due diligence, regularização, usucapião, inventário e distrato imobiliário em Fortaleza.",
  alternates: { canonical: "/perguntas-frequentes" },
};

const allFaq = [...generalFaq, ...services.flatMap((s) => s.faq)];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function PerguntasFrequentesPage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="bg-cream pb-4 pt-14 sm:pt-20">
        <Container>
          <Reveal>
            <p className="eyebrow">Dúvidas frequentes</p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] text-petrol sm:text-5xl">
              Perguntas frequentes
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Respostas diretas sobre honorários, prazos e os principais serviços de direito
              imobiliário.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Geral</p>
          </Reveal>
          <Reveal delay={0.05} className="mt-6">
            <FaqAccordion items={generalFaq} />
          </Reveal>

          {services.map((service) => (
            <div key={service.slug} className="mt-14">
              <Reveal>
                <p className="eyebrow">{service.homeCardTitle}</p>
              </Reveal>
              <Reveal delay={0.05} className="mt-6">
                <FaqAccordion items={service.faq} />
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <CTASection
        heading="Não encontrou a resposta que procurava?"
        text="Me chame no WhatsApp e vamos conversar diretamente sobre o seu caso."
        whatsappMessage="Olá, Talita! Tenho uma dúvida que não encontrei na página de perguntas frequentes."
      />
    </>
  );
}
