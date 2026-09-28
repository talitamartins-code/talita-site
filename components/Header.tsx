"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "SOBRE", href: "/sobre" },
  { label: "SOLUÇÕES", href: "/#solucoes" },
  { label: "METODOLOGIA", href: "/#metodologia" },
  { label: "INSIGHTS", href: "/blog" },
  { label: "CONTATO", href: "/contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-5 border-b border-tm-hairline bg-tm-offwhite/95 px-6 py-6 backdrop-blur-sm sm:px-8 lg:px-12">
      <Link href="/" className="flex items-center gap-3.5">
        <Image
          src="/logo-tm.png"
          alt="Talita Martins Advocacia"
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
          priority
        />
        <span className="flex flex-col leading-[1.15]">
          <span className="font-tm-sans text-[15px] font-medium tracking-[0.28em] text-tm-charcoal">
            TALITA&nbsp;MARTINS
          </span>
          <span className="mt-0.5 font-tm-sans text-[9px] tracking-[0.35em] text-tm-mutedgray">
            ADVOCACIA
          </span>
        </span>
      </Link>

      <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="border-b border-transparent pb-1 font-tm-sans text-[11px] tracking-[0.2em] text-tm-charcoal transition-colors duration-200 hover:border-tm-gold hover:text-tm-gold"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center gap-2 font-tm-sans text-xs tracking-[0.15em] text-tm-charcoal lg:flex">
        <span className="cursor-pointer border-b border-tm-charcoal pb-0.5">PT</span>
        <span className="text-tm-mutedgray">|</span>
        <span className="cursor-pointer text-tm-mutedgray transition-colors hover:text-tm-charcoal">
          EN
        </span>
      </div>

      <button
        className="flex h-11 w-11 items-center justify-center text-tm-charcoal lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
      >
        <List size={26} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-tm-navy text-tm-offwhite lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-tm-sans text-sm tracking-[0.28em]">
                {siteConfig.name.toUpperCase()}
              </span>
              <button
                className="flex h-11 w-11 items-center justify-center"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={26} />
              </button>
            </div>
            <nav className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-tm-offwhite/10 py-4 font-tm-serif text-2xl"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
