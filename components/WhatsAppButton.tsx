"use client";

import { motion } from "framer-motion";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { buildWhatsAppLink } from "@/lib/site-config";

export function WhatsAppButton({
  message = "Olá, Talita! Vim pelo site e gostaria de tirar uma dúvida sobre...",
}: {
  message?: string;
}) {
  return (
    <motion.a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com Talita Martins"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-petrol text-cream shadow-md shadow-ink/10 transition-opacity duration-300 hover:opacity-90 sm:bottom-8 sm:right-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <WhatsappLogo size={26} />
    </motion.a>
  );
}
