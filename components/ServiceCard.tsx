import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { ServiceData } from "@/lib/services-data";

export function ServiceCard({ service }: { service: ServiceData }) {
  return (
    <Link
      href={service.path}
      className="group flex h-full flex-col justify-between border hairline p-8 transition-colors duration-300 hover:border-ink/30 sm:p-10"
    >
      <div>
        <p className="eyebrow">{service.category}</p>
        <h3 className="mt-4 font-display text-xl text-petrol sm:text-2xl">
          {service.homeCardTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{service.homeCardText}</p>
      </div>
      <span className="mt-6 flex items-center gap-1.5 text-sm font-medium text-accent">
        Saiba mais
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
