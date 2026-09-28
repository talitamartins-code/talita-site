export const siteConfig = {
  name: "Talita Martins",
  fullName: "Talita Martins Advocacia Imobiliária",
  oab: "OAB/CE 49364",
  yearsOfExperience: 5,
  phone: {
    display: "(85) 99815-9552",
    whatsapp: "5585998159552",
  },
  email: "tmadvocacia@talitamartins.com",
  address: {
    street: "Av. Des. Moreira, 1300",
    neighborhood: "Aldeota",
    city: "Fortaleza",
    state: "CE",
    zip: "60170-002",
    full: "Av. Des. Moreira, 1300 - Aldeota, Fortaleza - CE, 60170-002",
  },
  social: {
    instagram: "", // TODO(cliente): informar @ do Instagram
    linkedin: "", // TODO(cliente): informar URL do LinkedIn
  },
  // TODO(cliente): criar conta e substituir pelo link real de agendamento
  calendlyUrl: "",
  // TODO(cliente): substituir pelo ID de medição real (formato G-XXXXXXXXXX)
  ga4MeasurementId: "",
  siteUrl: "https://www.talitamartins.com", // TODO(cliente): confirmar domínio final
  googleMapsEmbedSrc:
    "https://www.google.com/maps?q=Av.+Des.+Moreira,+1300+-+Aldeota,+Fortaleza+-+CE,+60170-002&output=embed",
} as const;

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.phone.whatsapp}?text=${encoded}`;
}
