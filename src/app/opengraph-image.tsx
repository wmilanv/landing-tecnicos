import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export const alt = `${siteConfig.businessName} — Reparación de lavadoras, neveras y secadoras Whirlpool y línea blanca en ${siteConfig.city}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #071330 0%, #0f172a 55%, #0c2356 100%)",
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
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "#f59e0b",
                color: "#0b1f4b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              ST
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 800 }}>
                {siteConfig.businessName}
              </span>
              <span style={{ fontSize: "16px", color: "#94a3b8" }}>
                Servicio técnico independiente a domicilio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(251, 191, 36, 0.4)",
              background: "rgba(251, 191, 36, 0.12)",
              color: "#fcd34d",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {siteConfig.city}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>Reparación especializada de&nbsp;</span>
            <span style={{ color: "#fbbf24" }}>Whirlpool</span>
            <span>&nbsp;y línea blanca</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              lineHeight: 1.4,
              maxWidth: "960px",
            }}
          >
            Lavadoras, neveras No Frost y secadoras. Diagnóstico en tu hogar,
            presupuesto claro antes de reparar y garantía por escrito.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#e2e8f0",
          }}
        >
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#34d399",
                }}
              />
              <span>Visitas el mismo día</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#34d399",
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
                  background: "#34d399",
                }}
              />
              <span>Diagnóstico abonable</span>
            </div>
          </div>
          <span style={{ color: "#34d399", fontWeight: 800 }}>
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
