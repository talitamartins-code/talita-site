import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, Playfair_Display, Cormorant_Garamond, Montserrat, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site-config";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `Assessoria Jurídica para Compra de Imóveis | Advogada Imobiliária em Fortaleza`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Assessoria jurídica para compra de imóveis no Ceará, atuando antes da assinatura: due diligence, contratos e registro. Fale com a advogada.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.fullName,
    images: [{ url: "/images/talita-portrait-wood.jpg", width: 747, height: 1024 }],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LegalService", "Attorney"],
  name: siteConfig.fullName,
  image: `${siteConfig.siteUrl}/images/talita-portrait-wood.jpg`,
  url: siteConfig.siteUrl,
  telephone: `+${siteConfig.phone.whatsapp}`,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: "Fortaleza",
  },
  priceRange: "$$$",
  knowsAbout: [
    "Direito Imobiliário",
    "Due Diligence Imobiliária",
    "Usucapião",
    "Inventário e Partilha",
    "Distrato Imobiliário",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${instrument.variable} ${playfair.variable} ${cormorant.variable} ${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink antialiased">
        <JsonLd data={localBusinessSchema} />
        {siteConfig.ga4MeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.ga4MeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteConfig.ga4MeasurementId}');
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
