import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  COVERAGE_ZONES,
  FAQS,
  serializeJsonLd,
  SERVICES,
  siteConfig,
} from "@/lib/site-config";
import { QuoteProvider } from "@/components/QuoteContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#0b1f4b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.businessName,
  category: "Home Repair Services",
  title: {
    default: `${siteConfig.businessName} | Reparación de Lavadoras y Neveras Whirlpool en ${siteConfig.city}`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: `Servicio técnico independiente a domicilio en ${siteConfig.city}. Diagnóstico el mismo día y reparación de lavadoras, neveras No Frost y secadoras Whirlpool y línea blanca con garantía por escrito.`,
  keywords: [
    `reparación de lavadoras ${siteConfig.city}`,
    `técnico de neveras ${siteConfig.city}`,
    `mantenimiento de electrodomésticos a domicilio`,
    `servicio técnico independiente Whirlpool ${siteConfig.city}`,
    `reparación de secadoras línea blanca`,
    `técnico de lavadoras a domicilio`,
  ],
  alternates: {
    canonical: "/",
    languages: {
      "es-CO": "/",
    },
  },
  openGraph: {
    title: `${siteConfig.businessName} | Técnico a Domicilio en ${siteConfig.city}`,
    description:
      "Reparación rápida a domicilio de lavadoras, neveras y secadoras Whirlpool y línea blanca. Diagnóstico claro en sitio y garantía por escrito.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} | Reparación Whirlpool y Línea Blanca`,
    description: `Visitas técnicas el mismo día en ${siteConfig.city}. Lavadoras, neveras y secadoras con diagnóstico claro y garantía por escrito.`,
  },
  robots: siteConfig.isDemoMode
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
        },
      },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.businessName,
        inLanguage: "es-CO",
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${siteConfig.siteUrl}/#business`,
        name: siteConfig.businessName,
        description: `Servicio técnico independiente especializado en diagnóstico, mantenimiento y reparación a domicilio de lavadoras, neveras y secadoras Whirlpool y línea blanca en ${siteConfig.city}.`,
        url: siteConfig.siteUrl,
        telephone: `+${siteConfig.whatsappNumber}`,
        priceRange: "$$",
        areaServed: [
          {
            "@type": "City",
            name: siteConfig.city,
          },
          ...COVERAGE_ZONES.map((zone) => ({
            "@type": "AdministrativeArea",
            name: zone,
          })),
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "07:30",
            closes: "19:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios técnicos de línea blanca a domicilio",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              areaServed: siteConfig.city,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.siteUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="es">
      <body
        className={`${jakarta.className} min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-amber-300 selection:text-slate-950`}
      >
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-950 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Saltar al contenido principal
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />

        <QuoteProvider>
          <Header />
          <main id="contenido-principal">{children}</main>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}
