import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "Sobre", href: "/sobre" },
  { label: "Soluções", href: "/#solucoes" },
  { label: "Metodologia", href: "/#metodologia" },
  { label: "Insights", href: "/blog" },
  { label: "FAQ", href: "/perguntas-frequentes" },
];

export function Footer() {
  return (
    <footer className="bg-tm-navy px-6 pt-20 sm:px-8 lg:px-12">
      <div className="flex flex-wrap gap-12">
        <div className="flex min-w-[220px] flex-1 flex-col gap-4 sm:basis-60">
          <div className="flex items-center gap-3.5">
            <Image
              src="/logo-tm.png"
              alt="Talita Martins Advocacia"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="flex flex-col leading-[1.15]">
              <span className="font-tm-sans text-[13px] font-medium tracking-[0.26em] text-tm-offwhite">
                TALITA&nbsp;MARTINS
              </span>
              <span className="mt-0.5 font-tm-sans text-[8px] tracking-[0.32em] text-tm-offwhite/50">
                ADVOCACIA
              </span>
            </span>
          </div>
          <p className="max-w-[260px] font-tm-body text-sm leading-relaxed font-light text-tm-offwhite/70">
            Advocacia Imobiliária e Patrimonial — atuação antes da assinatura.
          </p>
        </div>

        <div className="flex min-w-[160px] flex-1 flex-col gap-3.5 sm:basis-40">
          <span className="mb-1.5 font-tm-sans text-[11px] tracking-[0.2em] text-tm-gold">
            NAVEGAÇÃO
          </span>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-tm-body text-sm text-tm-offwhite/80 transition-colors hover:text-tm-offwhite"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex min-w-[220px] flex-1 flex-col gap-3.5 sm:basis-56">
          <span className="mb-1.5 font-tm-sans text-[11px] tracking-[0.2em] text-tm-gold">
            ENDEREÇO
          </span>
          <p className="font-tm-body text-sm leading-relaxed font-light text-tm-offwhite/80">
            {siteConfig.address.street}, {siteConfig.address.neighborhood}
            <br />
            {siteConfig.address.city} — {siteConfig.address.state}, Brasil
          </p>
        </div>

        <div className="flex min-w-[200px] flex-1 flex-col gap-3.5 sm:basis-52">
          <span className="mb-1.5 font-tm-sans text-[11px] tracking-[0.2em] text-tm-gold">
            CONTATO
          </span>
          <a
            href={`https://wa.me/${siteConfig.phone.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-tm-body text-sm text-tm-offwhite/80 transition-colors hover:text-tm-offwhite"
          >
            WhatsApp: {siteConfig.phone.display}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-tm-body text-sm text-tm-offwhite/80 transition-colors hover:text-tm-offwhite"
          >
            {siteConfig.email}
          </a>
          <p className="mt-1.5 font-tm-body text-sm text-tm-offwhite/60">{siteConfig.oab}</p>
          <div className="mt-1.5 flex items-center gap-2 font-tm-sans text-xs tracking-[0.15em] text-tm-offwhite/80">
            <span className="cursor-pointer border-b border-tm-offwhite pb-0.5 text-tm-offwhite">
              PT
            </span>
            <span className="text-tm-offwhite/30">|</span>
            <span className="cursor-pointer transition-colors hover:text-tm-offwhite">EN</span>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-tm-offwhite/10 py-7">
        <span className="font-tm-body text-[12.5px] text-tm-offwhite/40">
          © {new Date().getFullYear()} {siteConfig.fullName}. Todos os direitos reservados. {siteConfig.oab}.
        </span>
      </div>
    </footer>
  );
}
