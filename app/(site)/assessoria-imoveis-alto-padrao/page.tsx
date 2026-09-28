import type { Metadata } from "next";
import { ServicePageBody } from "@/components/ServicePageBody";
import { getServiceBySlug } from "@/lib/services-data";

const service = getServiceBySlug("assessoria-imoveis-alto-padrao")!;

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: service.path },
};

export default function AltoPadraoPage() {
  return <ServicePageBody service={service} />;
}
