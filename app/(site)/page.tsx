import { JsonLd } from "@/components/JsonLd";
import { HomeHeroEditorial } from "@/components/home/HomeHeroEditorial";
import { HomeSolucoes } from "@/components/home/HomeSolucoes";
import { HomeSobre } from "@/components/home/HomeSobre";
import { HomeMetodologia } from "@/components/home/HomeMetodologia";
import { HomeDepoimentos } from "@/components/home/HomeDepoimentos";
import { HomeInsights } from "@/components/home/HomeInsights";
import { HomeFaq } from "@/components/home/HomeFaq";
import { generalFaq } from "@/lib/faq-data";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />

      <HomeHeroEditorial />
      <HomeSolucoes />
      <HomeSobre />
      <HomeMetodologia />
      <HomeDepoimentos />
      <HomeInsights />
      <HomeFaq />
    </>
  );
}
