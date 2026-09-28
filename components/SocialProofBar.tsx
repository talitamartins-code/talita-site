import { MapPin, Scales } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site-config";

/**
 * Sem número de avaliações real do Google, evitamos exibir estrelas/contagem
 * fabricadas (risco de publicidade enganosa perante a OAB). Quando a Talita
 * conectar o Google Meu Negócio, trocar esta faixa por uma versão com
 * ⭐ nota + contagem de avaliações reais.
 */
export function SocialProofBar() {
  return (
    <div className="border-y hairline bg-cream">
      <Container className="flex flex-col items-center justify-center gap-3 py-4 text-xs text-ink/60 sm:flex-row sm:gap-8 sm:text-sm">
        <span className="flex items-center gap-2">
          <Scales size={16} className="text-accent" />
          {siteConfig.oab} · Direito Imobiliário
        </span>
        <span className="hidden h-4 w-px bg-ink/15 sm:block" />
        <span className="flex items-center gap-2">
          <MapPin size={16} className="text-accent" />
          Atendimento em Fortaleza e região metropolitana
        </span>
      </Container>
    </div>
  );
}
