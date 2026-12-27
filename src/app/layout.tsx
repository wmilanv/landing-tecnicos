import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Manrope, Montserrat } from "next/font/google";
import "./globals.css";
import {
  CATEGORIES,
  COVERAGE_ZONES,
  FAQS,
  serializeJsonLd,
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

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
  preload: true,
  variable: "--font-montserrat",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800"],
  style: ["italic"],
  display: "swap",
  preload: true,
  variable: "--font-barlow-condensed",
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
    default: `${siteConfig.businessName} | Reparación y mantenimiento de electrodomésticos a domicilio`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Servicio técnico independiente a domicilio para todas las marcas: lavadoras, secadoras, neveras y estufas. Diagnóstico el mismo día, presupuesto antes de reparar y garantía por escrito.",
  keywords: [
    `reparación de electrodomésticos ${siteConfig.city}`,
    `reparación de lavadoras ${siteConfig.city}`,
    "reparación de secadoras a domicilio",
    "reparación de neveras y nevecones Bogotá",
    "reparación de estufas Bogotá",
    "compra y venta de lavadoras usadas",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "es-CO": "/",
    },
  },
  openGraph: {
    title: `${siteConfig.businessName} | Reparación y mantenimiento de electrodomésticos a domicilio`,
    description:
      "Todas las marcas: lavadoras, secadoras, neveras y estufas. Diagnóstico el mismo día, presupuesto antes de reparar y garantía por escrito.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} | Electrodomésticos a domicilio`,
    description:
      "Todas las marcas: lavadoras, secadoras, neveras y estufas. Garantía por escrito.",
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
          name: "Servicios técnicos de electrodomésticos a domicilio",
          itemListElement: CATEGORIES.map((cat) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${cat.title} ${cat.cityTag}`,
              description: cat.subtitle,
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
    <html
      lang="es"
      className={`${manrope.variable} ${inter.variable} ${montserrat.variable} ${barlowCondensed.variable}`}
    >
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
