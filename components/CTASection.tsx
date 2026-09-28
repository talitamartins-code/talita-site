import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppLink } from "@/lib/site-config";

export function CTASection({
  heading,
  text,
  buttonLabel = "Falar no WhatsApp",
  whatsappMessage,
}: {
  heading: string;
  text: string;
  buttonLabel?: string;
  whatsappMessage: string;
}) {
  return (
    <section className="bg-stone py-24 sm:py-32">
      <Container className="max-w-2xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight text-petrol sm:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-ink/70 sm:text-lg">{text}</p>
          <a
            href={buildWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center border border-petrol px-8 py-3.5 text-sm tracking-wide text-petrol transition-colors duration-300 hover:bg-petrol hover:text-cream"
          >
            {buttonLabel}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
