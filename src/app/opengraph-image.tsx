import { readFileSync } from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";
export const runtime = "nodejs";

export const alt = `${siteConfig.businessName} — Reparación y venta de lavadoras a domicilio en ${siteConfig.city}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    path.join(process.cwd(), "src", "app", "og-logo.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px",
          background:
            "linear-gradient(125deg, #041d3a 0%, #0a417c 52%, #0f6fb8 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori (next/og) requires standard img element */}
            <img
              src={logoDataUri}
              width={116}
              height={116}
              alt=""
              style={{ width: "116px", height: "116px" }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 800,
                  letterSpacing: "0.01em",
                }}
              >
                {siteConfig.businessName.toUpperCase()}
              </span>
              <span style={{ fontSize: "19px", color: "#cfe8f6" }}>
                Servicio técnico independiente de lavadoras
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "11px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(108, 214, 238, 0.45)",
              background: "rgba(108, 214, 238, 0.14)",
              color: "#a9edff",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {siteConfig.city}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>Reparación y mantenimiento de&nbsp;</span>
            <span style={{ color: "#6cd6ee" }}>lavadoras</span>
            <span>&nbsp;a domicilio</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#e6f2fa",
              lineHeight: 1.4,
              maxWidth: "960px",
            }}
          >
            Diagnóstico el mismo día, presupuesto antes de reparar y garantía
            por escrito. Compra de usadas y venta de reacondicionadas.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#e6f2fa",
          }}
        >
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#6cd6ee",
                }}
              />
              <span>Todas las marcas</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#6cd6ee",
                }}
              />
              <span>Garantía por escrito</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#6cd6ee",
                }}
              />
              <span>Compra y venta</span>
            </div>
          </div>
          <span style={{ color: "#25d366", fontWeight: 800 }}>
            Tel: {siteConfig.phoneDisplay}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
