"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  type ApplianceType,
  buildWhatsAppUrl,
  sanitizeSingleLineInput,
  siteConfig,
} from "@/lib/site-config";
import { sendTrackEvent } from "@/lib/client-tracker";

export interface QuotePrefill {
  appliance?: ApplianceType;
  issue?: string;
  neighborhood?: string;
}

interface QuoteModalProps {
  prefill: QuotePrefill;
  onClose: () => void;
}

export default function QuoteModal({ prefill, onClose }: QuoteModalProps) {
  const [appliance, setAppliance] = useState<ApplianceType>(
    prefill.appliance || "Lavadora"
  );
  const [issue, setIssue] = useState(prefill.issue || "");
  const [neighborhood, setNeighborhood] = useState(prefill.neighborhood || "");
  const [urgency, setUrgency] = useState<"Hoy mismo" | "Programar visita">(
    "Hoy mismo"
  );

  const issueInputRef = useRef<HTMLInputElement>(null);
  const neighborhoodInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the first empty required field for fast completion
    if (!prefill.issue) {
      issueInputRef.current?.focus();
    } else if (!prefill.neighborhood) {
      neighborhoodInputRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, prefill.issue, prefill.neighborhood]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const safeIssue =
      sanitizeSingleLineInput(issue, 180) || "Revisión general";
    const safeNeighborhood =
      sanitizeSingleLineInput(neighborhood, 100) || "Por confirmar";

    const lines = [
      "Hola, solicito cotización de visita técnica a domicilio:",
      `• Electrodoméstico: ${appliance} (Whirlpool / Línea Blanca)`,
      `• Falla reportada: ${safeIssue}`,
      `• Barrio / Sector: ${safeNeighborhood}`,
      `• Prioridad: ${urgency}`,
    ];

    sendTrackEvent("quote_submit", {
      appliance,
      issue: safeIssue,
      neighborhood: safeNeighborhood,
      urgency,
    });

    const url = buildWhatsAppUrl(lines.join("\n"));
    if (url.startsWith("https://wa.me/")) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      aria-describedby="quote-modal-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:max-w-lg sm:rounded-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-amber-400">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="quote-modal-title"
                className="text-lg font-extrabold tracking-tight text-blue-950"
              >
                Solicitar visita técnica
              </h3>
              <p id="quote-modal-desc" className="text-xs text-slate-500">
                Envía los datos en 30 segundos y te confirmamos horario por
                WhatsApp.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Cerrar formulario de cotización"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="quote-appliance"
              className="block text-sm font-semibold text-slate-800"
            >
              Tipo de electrodoméstico
            </label>
            <select
              id="quote-appliance"
              value={appliance}
              onChange={(e) => setAppliance(e.target.value as ApplianceType)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/15 focus:outline-none"
            >
              <option value="Lavadora">
                Lavadora (carga superior o frontal)
              </option>
              <option value="Nevera / Nevecón">
                Nevera o Nevecón No Frost
              </option>
              <option value="Secadora">Secadora (a gas o eléctrica)</option>
              <option value="Torre de lavado">Torre de lavado</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="quote-issue"
              className="block text-sm font-semibold text-slate-800"
            >
              ¿Qué falla presenta?
            </label>
            <input
              ref={issueInputRef}
              id="quote-issue"
              type="text"
              required
              maxLength={180}
              placeholder="Ej: No centrifuga, bota agua, no enfría abajo..."
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="quote-neighborhood"
              className="block text-sm font-semibold text-slate-800"
            >
              Barrio o sector ({siteConfig.city})
            </label>
            <input
              ref={neighborhoodInputRef}
              id="quote-neighborhood"
              type="text"
              required
              maxLength={100}
              placeholder="Ej: Cedritos, Chapinero, Suba, Kennedy..."
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/15 focus:outline-none"
            />
          </div>

          <fieldset>
            <legend className="block text-sm font-semibold text-slate-800">
              ¿Cuándo necesitas la visita?
            </legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {(["Hoy mismo", "Programar visita"] as const).map((option) => {
                const active = urgency === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setUrgency(option)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      active
                        ? "border-blue-950 bg-blue-950 text-white shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Enviar solicitud por WhatsApp
          </button>

          <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex-row">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <ShieldCheck
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
              Presupuesto previo antes de reparar
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1 font-bold text-blue-950 hover:underline"
            >
              <Phone className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              O llama al {siteConfig.phoneDisplay}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
