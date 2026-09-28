import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Links",
  description: "Canais de contato e conteúdos de Talita Martins Advocacia Imobiliária e Patrimonial.",
  alternates: { canonical: "/links" },
};

const links = [
  {
    href: buildWhatsAppLink("Olá, Talita! Vim pelo link da bio e gostaria de agendar uma conversa."),
    eyebrow: "Canal Direto & Confidencial",
    title: "Agendar Conversa Estratégica",
    subtitle: "Atendimento direto via WhatsApp",
    image: "/images/contratos-hero.jpg",
    alt: "Ambiente de atendimento de luxo",
    emphasized: true,
  },
  {
    href: siteConfig.siteUrl,
    eyebrow: "Institucional & Soluções",
    title: "Conhecer o Site Oficial",
    subtitle: "Assessoria, Due Diligence e Holdings",
    image: "/images/alto-padrao-hero.jpg",
    alt: "Arquitetura contemporânea de luxo",
    emphasized: false,
  },
  {
    href: "https://drive.google.com/file/d/1MmYiQmpqo_rPQviQ7w6uVjHRnLkRLi0o/view?usp=drive_link",
    eyebrow: "Autoridade de Mercado",
    title: "Panorama Ceará: Relatório Semestral",
    subtitle: "Análise de ativos de alto padrão no litoral",
    image: "/images/bairro-praia-iracema.jpg",
    alt: "Análise de mercado imobiliário no litoral cearense",
    emphasized: false,
  },
] as const;

export default function LinksPage() {
  return (
    <div className="flex min-h-screen w-full justify-center bg-tm-linen">
      <div className="flex w-full max-w-[400px] flex-col items-center px-6 pt-12 pb-8">
        <div className="h-[240px] w-[180px] border-[1.5px] border-tm-gold p-1.5">
          <div className="relative h-full w-full">
            <Image
              src="/images/talita-portrait-wood.jpg"
              alt="Talita Martins"
              fill
              sizes="180px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <h1 className="mt-6.5 text-center font-tm-script text-4xl font-semibold tracking-[0.08em] text-tm-charcoal">
          TALITA MARTINS
        </h1>

        <p className="mt-3 text-center font-tm-body text-[11px] font-semibold tracking-[0.24em] text-tm-warmgray uppercase">
          Advocacia Imobiliária e Patrimonial
        </p>

        <p className="mt-3.5 text-center font-tm-body text-xs tracking-[0.06em] text-tm-warmgray/85">
          Fortaleza • CE&nbsp;&nbsp;|&nbsp;&nbsp;Atendimento Global
        </p>

        <div className="mt-9 flex w-full flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex min-h-[172px] overflow-hidden rounded-[2px] border bg-tm-offwhite transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(26,26,26,0.08)] ${
                link.emphasized ? "border-[1.5px] border-tm-gold" : "border-tm-gold/50"
              }`}
            >
              <div className="relative w-32 shrink-0">
                <Image src={link.image} alt={link.alt} fill sizes="128px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-4.5 pt-4.5 pb-4">
                <span className="font-tm-body text-[10.5px] font-semibold tracking-[0.16em] text-tm-gold uppercase">
                  {link.eyebrow}
                </span>
                <span className="mt-2 font-tm-script text-xl leading-[1.15] font-semibold text-tm-charcoal">
                  {link.title}
                </span>
                <span className="mt-1.5 font-tm-body text-xs text-tm-warmgray">{link.subtitle}</span>
                <span className="mt-auto flex justify-end font-tm-body text-base text-tm-gold transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-11 flex w-full flex-col items-center">
          <div className="flex w-full items-center gap-3.5">
            <div className="h-px flex-1 bg-tm-gold/50" />
            <span className="font-tm-script text-lg text-tm-gold">M</span>
            <div className="h-px flex-1 bg-tm-gold/50" />
          </div>
          <p className="mt-4.5 text-center font-tm-body text-xs tracking-[0.06em] text-tm-warmgray">
            Meireles&nbsp;&nbsp;|&nbsp;&nbsp;Fortaleza - Ceará
          </p>
          <p className="mt-2 text-center font-tm-body text-[11px] tracking-[0.04em] text-tm-warmgray/80">
            Inscrição {siteConfig.oab}
          </p>
          <p className="mt-1.5 text-center font-tm-body text-[11px] text-tm-warmgray/60">
            © {new Date().getFullYear()} {siteConfig.fullName}
          </p>
        </div>
      </div>
    </div>
  );
}
