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

  const heroBuffer = readFileSync(
    path.join(process.cwd(), "src", "app", "og-hero.jpg")
  );
  const heroDataUri = `data:image/jpeg;base64,${heroBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          fontFamily: "sans-serif",
          background: "#062c5e",
        }}
      >
        {/* TOP WHITE HEADER BAR */}
        <div
          style={{
            width: "100%",
            height: "82px",
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 48px",
            borderBottom: "1px solid #dde8f2",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori (next/og) requires standard img element */}
            <img
              src={logoDataUri}
              width={60}
              height={60}
              alt=""
              style={{ width: "60px", height: "60px", objectFit: "contain" }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "24px",
                  fontWeight: 800,
                  letterSpacing: "0.01em",
                  lineHeight: 1.05,
                }}
              >
                <span style={{ color: "#0b1f30" }}>PUNTO&nbsp;</span>
                <span style={{ color: "#0b4f9e" }}>TÉCNICO</span>
              </div>
              <span
                style={{
                  fontSize: "13px",
                  color: "#5a738a",
                  marginTop: "2px",
                }}
              >
                Servicio independiente de electrodomésticos
              </span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                height: "42px",
                padding: "0 20px",
                borderRadius: "999px",
                border: "1.5px solid #c6d8e8",
                color: "#0b4f9e",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              <span>WhatsApp</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                height: "42px",
                padding: "0 22px",
                borderRadius: "999px",
                background: "linear-gradient(180deg, #1764bd 0%, #0b4f9e 100%)",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              <span>{siteConfig.phoneDisplay}</span>
            </div>
          </div>
        </div>

        {/* HERO BODY */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "44px",
            padding: "30px 48px 34px 48px",
            background:
              "linear-gradient(118deg, #041d3a 0%, #0a417c 48%, #0f6fb8 100%)",
            position: "relative",
          }}
        >
          {/* LEFT COLUMN: TECHNICIAN PHOTO + FLOATING CHIPS */}
          <div
            style={{
              width: "410px",
              height: "470px",
              display: "flex",
              position: "relative",
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori (next/og) requires standard img element */}
            <img
              src={heroDataUri}
              width={400}
              height={468}
              alt=""
              style={{
                width: "400px",
                height: "468px",
                objectFit: "cover",
                borderRadius: "24px",
                border: "2px solid rgba(255,255,255,0.35)",
              }}
            />

            {/* Top-right floating chip */}
            <div
              style={{
                position: "absolute",
                top: "24px",
                right: "-14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255,255,255,0.96)",
                color: "#0b1f30",
                padding: "9px 16px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: 700,
                boxShadow: "0 14px 28px rgba(4,20,40,0.45)",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: "#0b4f9e",
                }}
              />
              <span>Respuesta el mismo día</span>
            </div>

            {/* Bottom-right floating chip */}
            <div
              style={{
                position: "absolute",
                bottom: "30px",
                right: "-14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255,255,255,0.96)",
                color: "#0b1f30",
                padding: "9px 16px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: 700,
                boxShadow: "0 14px 28px rgba(4,20,40,0.45)",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: "#0e8a5f",
                }}
              />
              <span>Garantía por escrito</span>
            </div>
          </div>

          {/* RIGHT COLUMN: COPY + BENEFITS + CTA BUTTONS */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              color: "#ffffff",
            }}
          >
            {/* Independence Seal */}
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                alignItems: "center",
                gap: "8px",
                padding: "7px 15px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.32)",
                fontSize: "13px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: "#6cd6ee",
                }}
              />
              <span>Servicio técnico independiente — no somos técnicos oficiales</span>
            </div>

            {/* Headline */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                marginTop: "18px",
                fontSize: "48px",
                fontWeight: 800,
                lineHeight: 1.07,
                letterSpacing: "-0.025em",
                color: "#ffffff",
              }}
            >
              <span>Reparación y mantenimiento de sus&nbsp;</span>
              <span style={{ color: "#6cd6ee", fontStyle: "italic" }}>
                electrodomésticos
              </span>
              <span>&nbsp;a domicilio</span>
            </div>

            {/* Brands Label */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "22px",
                fontSize: "14px",
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: "#6cd6ee",
              }}
            >
              <span>TODAS LAS MARCAS</span>
            </div>

            {/* Key appliances */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
                marginTop: "14px",
                fontSize: "17px",
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#ffffff",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "10px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "#6cd6ee",
                  }}
                />
                <span>LAVADORAS</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "10px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "#6cd6ee",
                  }}
                />
                <span>SECADORAS</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "10px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "#6cd6ee",
                  }}
                />
                <span>NEVERAS</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "#6cd6ee",
                  }}
                />
                <span>ESTUFAS</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginTop: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "52px",
                  padding: "0 28px",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#0b4f9e",
                  fontSize: "16px",
                  fontWeight: 800,
                  boxShadow: "0 14px 30px rgba(4,20,40,0.4)",
                }}
              >
                <span>Escribir por WhatsApp</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "52px",
                  padding: "0 26px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.45)",
                  color: "#ffffff",
                  fontSize: "16px",
                  fontWeight: 700,
                }}
              >
                <span>Llamar al {siteConfig.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Floating WhatsApp button bottom-right */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              right: "20px",
              width: "52px",
              height: "52px",
              borderRadius: "999px",
              background: "#25d366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 22px rgba(0,0,0,0.35)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="#ffffff"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.504-.334-.01-.669-.01-.993-.01-.347 0-.52.075-.795.298-.273.223-.966.966-.966 2.362 0 1.395 1.015 2.741 1.163 2.933.149.198 2.001 3.056 4.846 4.284.68.295 1.21.469 1.624.601.683.22 1.305.189 1.797.114.547-.082 1.758-.718 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.405 0 0 5.406 0 12.052c0 2.117.553 4.178 1.605 5.997L.037 24l2.117-.552a11.8 11.8 0 0 0 5.896 1.524c6.647 0 12.052-5.407 12.052-12.052 0-3.221-1.254-6.247-3.538-8.504" />
            </svg>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
