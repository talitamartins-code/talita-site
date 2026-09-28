import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";

/**
 * Hero em duas colunas sobre fundo claro: texto à esquerda, fotografia
 * grande à direita — sem molduras, sombras ou elementos gráficos.
 * Usado nas páginas de serviço e Sobre.
 */
export function PhotoHero({
  src,
  alt,
  children,
  priority = false,
  focus = "center",
}: {
  src: string;
  alt: string;
  children: ReactNode;
  priority?: boolean;
  focus?: "center" | "top";
}) {
  return (
    <section className="relative overflow-hidden bg-cream pb-20 pt-16 sm:pb-28 sm:pt-24">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
        <div>{children}</div>

        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={focus === "top" ? "object-cover object-top" : "object-cover"}
          />
        </div>
      </Container>
    </section>
  );
}
