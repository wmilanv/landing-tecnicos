import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import {
  COVERAGE_ZONES,
  FAQS,
  serializeJsonLd,
  SERVICES,
  siteConfig,
} from "@/lib/site-config";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#0b4f9e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.businessName,
  category: "Home Repair Services",
  title: {
    default: `${siteConfig.businessName} | Reparación y venta de lavadoras a domicilio`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Servicio técnico independiente: reparación y mantenimiento de lavadoras a domicilio, compra de usadas y venta de reacondicionadas con garantía. Diagnóstico el mismo día y presupuesto antes de reparar.",
  keywords: [
    `reparación de lavadoras ${siteConfig.city}`,
    "mantenimiento de lavadoras a domicilio",
    "compra y venta de lavadoras usadas",
    "lavadoras reacondicionadas con garantía",
    "reparación de neveras y nevecones Bogotá",
    "reparación de secadoras y estufas Bogotá",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "es-CO": "/",
    },
  },
  openGraph: {
    title: `${siteConfig.businessName} | Reparación y venta de lavadoras a domicilio`,
    description:
      "Servicio técnico independiente: reparación y mantenimiento de lavadoras a domicilio, compra de usadas y venta de reacondicionadas con garantía. Diagnóstico el mismo día y presupuesto antes de reparar.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} | Reparación y venta de lavadoras a domicilio`,
    description:
      "Diagnóstico el mismo día, presupuesto antes de reparar y garantía por escrito. Todas las marcas.",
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
        description:
          "Servicio técnico independiente especializado en reparación y mantenimiento de lavadoras, secadoras, neveras y estufas a domicilio, compra de usadas y venta de reacondicionadas con garantía.",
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
          name: "Servicios técnicos de lavadoras y línea blanca a domicilio",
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
    <html lang="es" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
