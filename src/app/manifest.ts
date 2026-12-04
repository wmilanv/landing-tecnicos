import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.businessName} - ${siteConfig.city}`,
    short_name: siteConfig.businessName,
    description: `Servicio técnico independiente a domicilio de lavadoras, neveras y secadoras Whirlpool y línea blanca en ${siteConfig.city}.`,
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0b1f4b",
    lang: "es",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
