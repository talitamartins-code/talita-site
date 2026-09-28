import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export function HomeSobre() {
  return (
    <section id="sobre" className="bg-tm-sand py-24 sm:py-32">
      <Container className="flex flex-col gap-16 lg:flex-row lg:gap-16">
        <Reveal className="flex flex-1 flex-col justify-center gap-6 lg:basis-[40%]">
          <span className="font-tm-sans text-xs font-medium tracking-[0.32em] text-tm-gold-dark">
            SOBRE
          </span>

          <h2 className="font-tm-script text-[clamp(32px,3.4vw,44px)] leading-[1.28] font-medium text-tm-charcoal">
            Atuar antes do problema, não depois dele
          </h2>

          <p className="font-tm-body text-base leading-relaxed font-medium text-tm-charcoal">
            Uma prática construída em torno de um único princípio: prevenção patrimonial.
          </p>

          <p className="font-tm-body text-[15.5px] leading-[1.8] font-light text-tm-warmgray">
            Grande parte dos problemas jurídicos em uma compra de imóvel poderia ter sido
            evitada — não corrigida, evitada. Foi essa constatação, repetida em casos que
            chegavam tarde demais, que direcionou minha atuação para o momento anterior à
            assinatura.
          </p>

          <p className="font-tm-body text-[15.5px] leading-[1.8] font-light text-tm-warmgray">
            Advogada inscrita na OAB/CE, dedico minha prática ao Direito Imobiliário e Patrimonial
            com um recorte específico: compradores, investidores e famílias que tratam a
            aquisição de um imóvel como o que ela de fato é — uma decisão patrimonial de longo
            prazo, não um evento isolado.
          </p>

          <p className="font-tm-body text-[15.5px] leading-[1.8] font-light text-tm-warmgray">
            Trabalho com um número limitado de casos simultâneos. Não por exclusividade como
            discurso, mas porque due diligence, revisão contratual e acompanhamento registral
            exigem atenção que não se divide.
          </p>

          <a
            href="#metodologia"
            className="mt-2 inline-flex items-center gap-3 self-start border-b border-tm-charcoal pb-1 font-tm-sans text-xs tracking-[0.2em] text-tm-charcoal transition-colors duration-300 hover:border-tm-gold-dark hover:text-tm-gold-dark"
          >
            CONHECER A METODOLOGIA DE ATUAÇÃO <span>→</span>
          </a>

          <p className="mt-1 font-tm-sans text-xs tracking-[0.1em] text-tm-mutedgray">
            {siteConfig.oab} — Direito Imobiliário e Patrimonial
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative flex-1 pr-8 pb-14 lg:basis-[55%]">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/talita-portrait-seated.jpg"
              alt="Retrato editorial de Talita Martins"
              width={640}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-[5/4] w-[42%] overflow-hidden border-[6px] border-tm-sand shadow-[0_18px_40px_-12px_rgba(15,27,41,0.28)]">
            <Image
              src="/images/talita-portrait-bw.jpg"
              alt="Detalhe do retrato de Talita Martins, em preto e branco"
              width={320}
              height={256}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
