import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal, RevealGroup } from "@/components/Reveal";
import { PhotoHero } from "@/components/PhotoHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppLink } from "@/lib/site-config";
import { getServiceBySlug, type ServiceData } from "@/lib/services-data";

export function ServicePageBody({ service }: { service: ServiceData }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const related = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceData => Boolean(s));

  return (
    <>
      <JsonLd data={faqSchema} />

      <PhotoHero src={service.heroImage} alt={service.heroImageAlt} priority>
        <Reveal>
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="mt-6 font-display text-4xl leading-[1.1] text-petrol sm:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            {service.subheadline}
          </p>
          <a
            href={buildWhatsAppLink(service.ctaWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center border border-petrol px-8 py-3.5 text-sm tracking-wide text-petrol transition-colors duration-300 hover:bg-petrol hover:text-cream"
          >
            {service.ctaLabel}
          </a>
        </Reveal>
      </PhotoHero>

      {service.sections.map((section, index) => (
        <section
          key={section.heading}
          className={index % 2 === 0 ? "bg-cream py-24 sm:py-32" : "bg-stone py-24 sm:py-32"}
        >
          <Container>
            <Reveal>
              <h2 className="max-w-2xl font-display text-3xl leading-tight text-petrol sm:text-4xl">
                {section.heading}
              </h2>
            </Reveal>

            {section.paragraphs ? (
              <div className="mt-8 max-w-2xl space-y-5">
                {section.paragraphs.map((p) => (
                  <Reveal key={p} delay={0.05}>
                    <p className="text-base leading-relaxed text-ink/70">{p}</p>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {section.items ? (
              <RevealGroup className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {section.items.map((item, i) => (
                  <div key={item.title}>
                    <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-display text-lg text-petrol sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.text}</p>
                  </div>
                ))}
              </RevealGroup>
            ) : null}

            {section.bullets ? (
              <Reveal delay={0.1}>
                <ul className="mt-10 max-w-2xl space-y-4">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span className="text-base leading-relaxed text-ink/75">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </Container>
        </section>
      ))}

      <section className="bg-cream py-24 sm:py-32">
        <Container className="mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-petrol sm:text-4xl">
              Perguntas frequentes sobre a assessoria
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FaqAccordion items={service.faq} />
          </Reveal>
        </Container>
      </section>

      <CTASection
        heading={service.finalCtaHeading}
        text={service.finalCtaText}
        whatsappMessage={service.ctaWhatsappMessage}
      />

      {related.length > 0 ? (
        <section className="bg-cream py-20 sm:py-24">
          <Container>
            <Reveal>
              <p className="eyebrow">Continue lendo</p>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.08}>
                  <Link
                    href={r.path}
                    className="group flex items-center justify-between border hairline p-6 transition-colors duration-300 hover:border-ink/30"
                  >
                    <span className="font-display text-lg text-petrol">{r.homeCardTitle}</span>
                    <ArrowRight
                      size={18}
                      className="text-accent transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
