"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  BRANDS,
  buildWhatsAppUrl,
  FORM_SERVICES,
  sanitizeSingleLineInput,
  siteConfig,
} from "@/lib/site-config";
import { sendTrackEvent } from "@/lib/client-tracker";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.504-.334-.01-.669-.01-.993-.01-.347 0-.52.075-.795.298-.273.223-.966.966-.966 2.362 0 1.395 1.015 2.741 1.163 2.933.149.198 2.001 3.056 4.846 4.284.68.295 1.21.469 1.624.601.683.22 1.305.189 1.797.114.547-.082 1.758-.718 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.405 0 0 5.406 0 12.052c0 2.117.553 4.178 1.605 5.997L.037 24l2.117-.552a11.8 11.8 0 0 0 5.896 1.524c6.647 0 12.052-5.407 12.052-12.052 0-3.221-1.254-6.247-3.538-8.504" />
    </svg>
  );
}

export default function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [marca, setMarca] = useState("Samsung");
  const [servicio, setServicio] = useState<string>(FORM_SERVICES[0]);
  const [falla, setFalla] = useState("");
  const [zona, setZona] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const safeNombre = sanitizeSingleLineInput(nombre, 80) || "Cliente";
    const safeTelefono = sanitizeSingleLineInput(telefono, 30);
    const safeFalla = sanitizeSingleLineInput(falla, 240) || "Consulta general";
    const safeZona = sanitizeSingleLineInput(zona, 100) || "Por confirmar";

    sendTrackEvent("quote_submit", {
      appliance: servicio,
      brand: marca,
      issue: safeFalla,
      neighborhood: safeZona,
      urgency: "Hoy mismo",
    });

    const message = [
      `Hola ${siteConfig.businessName}, quiero agendar un servicio:`,
      `• Nombre: ${safeNombre}`,
      `• Teléfono: ${safeTelefono}`,
      `• Marca: ${marca}`,
      `• Servicio: ${servicio}`,
      `• Falla / Detalle: ${safeFalla}`,
      `• Zona / Dirección: ${safeZona}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    if (url.startsWith("https://wa.me/")) {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
  };

  return (
    <form className="form-card" data-reveal="true" style={{ ["--d" as string]: "100ms" }} onSubmit={handleSubmit}>
      <h3>Agenda tu visita</h3>
      <p className="form-sub">
        Completa los datos y te escribimos por WhatsApp para confirmar día y hora.
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="nombre">Nombre*</label>
          <input
            id="nombre"
            placeholder="Tu nombre"
            required
            maxLength={80}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="telefono">Teléfono / WhatsApp*</label>
          <input
            id="telefono"
            type="tel"
            placeholder="314 000 0000"
            required
            maxLength={30}
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="marca">Marca de la lavadora</label>
          <select
            id="marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name}
              </option>
            ))}
            <option value="Otra marca">Otra marca</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="servicio">Servicio</label>
          <select
            id="servicio"
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
          >
            {FORM_SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="field full">
          <label htmlFor="falla">¿Qué le pasa a tu lavadora?</label>
          <textarea
            id="falla"
            placeholder="Ej.: no centrifuga, hace ruido, no enciende..."
            maxLength={240}
            value={falla}
            onChange={(e) => setFalla(e.target.value)}
          />
        </div>

        <div className="field full">
          <label htmlFor="zona">Zona o dirección (opcional)</label>
          <input
            id="zona"
            placeholder="Barrio o municipio"
            maxLength={100}
            value={zona}
            onChange={(e) => setZona(e.target.value)}
          />
        </div>
      </div>

      <div className="form-foot">
        <button className="btn btn-primary" type="submit">
          <WhatsAppIcon /> Enviar por WhatsApp
        </button>
        <a className="link-muted" href={siteConfig.phoneHref}>
          o llamar al {siteConfig.phoneDisplay}
        </a>
      </div>

      {submitted ? (
        <div className="form-ok" role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            ¡Listo! Se abrió WhatsApp con los datos de tu solicitud. Si no se abrió
            automáticamente, toca{" "}
            <a
              href={buildWhatsAppUrl("Hola Punto Técnico, quiero confirmar mi visita.")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 700, color: "var(--primary)" }}
            >
              aquí para escribirnos
            </a>
            .
          </span>
        </div>
      ) : null}

      <p className="form-note">
        Al enviar se abre WhatsApp con tus datos para confirmar el servicio. No
        compartimos tu información.
      </p>
    </form>
  );
}
