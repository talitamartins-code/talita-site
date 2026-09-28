import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageBody } from "@/components/ServicePageBody";
import { services, getServiceBySlug } from "@/lib/services-data";

const routedServices = services.filter((s) => s.slug !== "assessoria-imoveis-alto-padrao");

export function generateStaticParams() {
  return routedServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = routedServices.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: service.path },
  };
}

export default async function ServicoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = routedServices.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServicePageBody service={getServiceBySlug(slug)!} />;
}
