import type { Metadata } from "next";
import { MapPin, EnvelopeSimple, Phone, CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Contato | Talita Martins Advocacia Imobiliária" },
  description:
    "Fale com a advogada Talita Martins em Fortaleza. WhatsApp, e-mail, endereço e agendamento de consulta sobre o seu caso imobiliário.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <section className="bg-cream pb-4 pt-14 sm:pt-20">
        <Container>
          <Reveal>
            <p className="eyebrow">Contato</p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] text-petrol sm:text-5xl">
              Vamos conversar sobre o seu caso?
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Me chame no WhatsApp para uma primeira orientação sem compromisso, ou utilize os
              dados abaixo para entrar em contato diretamente.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-8">
              <a
                href={buildWhatsAppLink(
                  "Olá, Talita! Vim pelo site e gostaria de falar sobre o meu caso."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-petrol px-8 py-3.5 text-sm tracking-wide text-petrol transition-colors duration-300 hover:bg-petrol hover:text-cream"
              >
                Falar no WhatsApp
              </a>

              <div className="space-y-6 border-t hairline pt-8">
                <div className="flex gap-4">
                  <MapPin size={22} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Endereço</p>
                    <p className="mt-1 text-base text-ink/75">{siteConfig.address.full}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone size={22} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Telefone / WhatsApp</p>
                    <p className="mt-1 text-base text-ink/75">{siteConfig.phone.display}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <EnvelopeSimple size={22} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">E-mail</p>
                    <p className="mt-1 text-base text-ink/75">{siteConfig.email}</p>
                  </div>
                </div>
              </div>

              <div className="border-t hairline pt-8">
                <div className="flex gap-4">
                  <CalendarBlank size={22} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Agendar uma consulta</p>
                    {siteConfig.calendlyUrl ? (
                      <a
                        href={siteConfig.calendlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-base text-accent underline"
                      >
                        Escolher um horário disponível
                      </a>
                    ) : (
                      <p className="mt-1 text-base text-ink/60">
                        Agendamento online chegando em breve. Por enquanto, combine o melhor
                        horário diretamente pelo WhatsApp.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="aspect-square w-full overflow-hidden border hairline sm:aspect-[4/3]">
              <iframe
                title="Localização do escritório no Google Maps"
                src={siteConfig.googleMapsEmbedSrc}
                className="h-full w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
