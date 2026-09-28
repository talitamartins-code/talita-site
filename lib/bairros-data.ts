export type Bairro = {
  name: string;
  image: string;
  imageAlt: string;
  description: string;
};

export const bairros: Bairro[] = [
  {
    name: "Meireles",
    image: "/images/bairro-meireles.jpg",
    imageAlt: "Orla de praia com coqueiros próxima a bairro de alto padrão",
    description: "Orla nobre, prédios de alto padrão e forte procura por investidores.",
  },
  {
    name: "Aldeota",
    image: "/images/bairro-aldeota.jpg",
    imageAlt: "Fachada branca contemporânea com varandas em madeira",
    description: "Centro financeiro e residencial mais valorizado de Fortaleza.",
  },
  {
    name: "Cocó",
    image: "/images/bairro-coco.jpg",
    imageAlt: "Vegetação exuberante em ambiente arquitetônico, próximo ao Parque do Cocó",
    description: "Proximidade com o Parque do Cocó e empreendimentos recentes.",
  },
  {
    name: "Praia de Iracema",
    image: "/images/bairro-praia-iracema.jpg",
    imageAlt: "Pôr do sol sobre o mar na orla de Fortaleza",
    description: "Patrimônio histórico, boemia e imóveis de perfil único.",
  },
];
