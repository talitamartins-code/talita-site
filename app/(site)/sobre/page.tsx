import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { PhotoHero } from "@/components/PhotoHero";
import { CTASection } from "@/components/CTASection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Sobre Talita Martins | Advogada Imobiliária em Fortaleza" },
  description:
    "Advogada especializada em direito imobiliário e patrimonial em Fortaleza, com atuação próxima, discreta e individualizada em cada operação.",
  alternates: { canonical: "/sobre" },
};

const bioParagraphs = [
  "Escolhi atuar na advocacia imobiliária e patrimonial porque compreendo que decisões relacionadas ao patrimônio raramente são apenas jurídicas. Elas envolvem projetos de vida, legado, segurança e estratégia.",
  "Por isso, desenvolvo uma atuação pautada pela proximidade, pela discrição e pela análise minuciosa de cada operação. Acompanho pessoalmente meus clientes em todas as etapas do processo, oferecendo uma assessoria jurídica individualizada, construída a partir das particularidades de cada patrimônio e dos objetivos específicos de cada negociação.",
  "Na assessoria à compra e venda de imóveis de alto padrão, meu trabalho vai além da elaboração e revisão de documentos. Busco antecipar riscos, estruturar soluções e proporcionar a segurança necessária para que decisões patrimoniais relevantes sejam tomadas com clareza e confiança.",
  "Acredito que excelência jurídica também se traduz em experiência, previsibilidade e atenção aos detalhes. Por essa razão, priorizo relações de confiança, comunicação transparente e uma atuação estratégica, comprometida não apenas com a conclusão da operação, mas com a proteção e a valorização do patrimônio de cada cliente.",
  "Mais do que conduzir transações, meu propósito é oferecer segurança para que patrimônios sejam construídos, protegidos e perpetuados com solidez e tranquilidade.",
];

const credentials = [
  { label: "OAB", value: siteConfig.oab },
  { label: "Atuação", value: `${siteConfig.yearsOfExperience}+ anos` },
  { label: "Área", value: "Direito Imobiliário e Patrimonial" },
  { label: "Base", value: "Fortaleza · CE" },
];

export default function SobrePage() {
  return (
    <>
      <PhotoHero
        src="/images/talita-portrait-bw.jpg"
        alt="Talita Martins em ambiente contemporâneo, olhando pela janela"
        priority
        focus="top"
      >
        <Reveal>
          <p className="eyebrow">Sobre</p>
          <h1 className="mt-6 font-display text-4xl leading-[1.1] text-petrol sm:text-5xl">
            Talita Martins
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Advocacia imobiliária e patrimonial conduzida com proximidade, discrição e atenção
            minuciosa a cada detalhe.
          </p>
        </Reveal>
      </PhotoHero>

      <section className="bg-cream py-24 sm:py-32">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden">
                <Image
                  src="/images/talita-portrait-wood.jpg"
                  alt="Retrato de Talita Martins"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-1">
                {credentials.map((c) => (
                  <div key={c.label} className="border-t hairline pt-4">
                    <p className="eyebrow">{c.label}</p>
                    <p className="mt-1 font-display text-lg text-petrol">{c.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="space-y-7">
            {bioParagraphs.map((p) => (
              <Reveal key={p} delay={0.05}>
                <p className="text-base leading-relaxed text-ink/75 sm:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Vamos conversar sobre o seu patrimônio?"
        text="Me conte um pouco sobre a sua situação e vamos entender juntos o melhor caminho a seguir."
        whatsappMessage="Olá, Talita! Conheci seu trabalho pelo site e gostaria de conversar sobre o meu caso."
      />
    </>
  );
}
