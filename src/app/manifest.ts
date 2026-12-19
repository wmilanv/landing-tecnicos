import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.businessName} — Reparación y venta de lavadoras`,
    short_name: siteConfig.businessName,
    description: `Servicio técnico independiente de lavadoras, secadoras, neveras y estufas a domicilio en ${siteConfig.city}. Compra de usadas y venta de reacondicionadas con garantía.`,
    start_url: "/",
    display: "standalone",
    background_color: "#f2f8fd",
    theme_color: "#0b4f9e",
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
