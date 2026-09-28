import { Container } from "@/components/Container";
import { Reveal, RevealGroup } from "@/components/Reveal";
import { buildWhatsAppLink } from "@/lib/site-config";

const etapas = [
  {
    number: "01",
    label: "ETAPA 01",
    title: "Diagnóstico inicial",
    text: "Levantamento da situação jurídica do imóvel e do perfil da operação: pessoa física ou jurídica, financiamento, forma de pagamento, urgência da negociação.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <circle cx="13" cy="13" r="9" stroke="#C5A059" strokeWidth="1.4" />
        <path d="M19.5 19.5 L27 27" stroke="#C5A059" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    label: "ETAPA 02",
    title: "Due diligence documental",
    text: "Análise da matrícula atualizada, certidões pessoais dos vendedores, certidões do imóvel e verificação de ônus, restrições e ações judiciais que possam recair sobre o bem.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <rect x="8" y="4" width="14" height="22" rx="1" stroke="#C5A059" strokeWidth="1.3" />
        <path d="M11.5 10.5H18.5" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M11.5 15H18.5" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M11.5 19.5H15.5" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    label: "ETAPA 03",
    title: "Revisão e negociação contratual",
    text: "Ajuste de cláusulas de contrato particular ou promessa de compra e venda, condições suspensivas, penalidades e prazos — antes de qualquer assinatura.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M7 24 L21 10 L25 14 L11 28 L6 29 Z" stroke="#C5A059" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M18 13 L22 17" stroke="#C5A059" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    label: "ETAPA 04",
    title: "Acompanhamento até o registro",
    text: "Suporte na lavratura da escritura pública, recolhimento do ITBI e registro definitivo no cartório de registro de imóveis, encerrando o processo apenas quando o imóvel está formal e patrimonialmente seguro.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <circle cx="15" cy="15" r="10.5" stroke="#C5A059" strokeWidth="1.3" />
        <path
          d="M10 15.5 L13.5 19 L20.5 11.5"
          stroke="#C5A059"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function HomeMetodologia() {
  return (
    <section
      id="metodologia"
      className="flex flex-col items-center gap-14 bg-tm-navy px-6 py-28 text-center sm:px-8 lg:px-12"
    >
      <Reveal className="flex max-w-3xl flex-col items-center gap-5">
        <h2 className="font-tm-script text-[clamp(36px,4.4vw,56px)] leading-[1.2] font-medium text-tm-offwhite">
          Um processo, não uma promessa
        </h2>
        <div className="h-px w-12 bg-tm-gold" />
        <span className="font-tm-sans text-xs font-medium tracking-[0.3em] text-tm-gold">
          QUATRO ETAPAS, NA ORDEM EM QUE OS RISCOS REALMENTE SURGEM
        </span>
        <p className="mt-2 max-w-xl font-tm-body text-[15px] leading-relaxed font-light text-tm-offwhite/70">
          Cada aquisição é acompanhada em quatro etapas, na ordem em que os riscos realmente
          aparecem — antes que se tornem parte do contrato.
        </p>
      </Reveal>

      <Container>
        <RevealGroup className="mx-auto grid max-w-5xl grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4">
          {etapas.map((e, i) => (
            <Reveal key={e.number} delay={i * 0.08} className="flex flex-col items-center gap-4 px-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-tm-gold font-tm-script text-xl text-tm-offwhite">
                {e.number}
              </div>
              <div className="h-6 w-px bg-tm-gold" />
              {e.icon}
              <span className="mt-1 font-tm-sans text-[11px] font-medium tracking-[0.25em] text-tm-gold">
                {e.label}
              </span>
              <h3 className="font-tm-script text-[26px] font-medium text-tm-offwhite">{e.title}</h3>
              <div className="h-px w-7 bg-tm-offwhite/20" />
              <p className="max-w-[300px] font-tm-body text-[14.5px] leading-[1.75] font-light text-tm-offwhite/70">
                {e.text}
              </p>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>

      <Reveal delay={0.2} className="mt-4 flex flex-col items-center gap-4">
        <a
          href={buildWhatsAppLink(
            "Olá, Talita! Gostaria de iniciar o diagnóstico jurídico da compra de um imóvel."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3.5 border border-tm-gold px-8 py-5 font-tm-sans text-xs tracking-[0.2em] text-tm-offwhite transition-all duration-300 hover:bg-tm-gold hover:text-tm-navy"
        >
          INICIAR O DIAGNÓSTICO DA MINHA COMPRA <span>→</span>
        </a>
        <p className="max-w-md font-tm-body text-[13px] text-tm-offwhite/50">
          Cada etapa é documentada e comunicada ao cliente — sem surpresas no meio do processo.
        </p>
      </Reveal>
    </section>
  );
}
