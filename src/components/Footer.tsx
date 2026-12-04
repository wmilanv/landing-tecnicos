import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  COVERAGE_ZONES,
  defaultWhatsAppUrl,
  SERVICES,
  siteConfig,
} from "@/lib/site-config";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 pt-14 pb-28 text-slate-400 md:pb-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-10 w-10 shrink-0" />
              <div>
                <p className="text-base font-extrabold text-white">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-slate-400">
                  Servicio técnico independiente a domicilio
                </p>
              </div>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-slate-400">
              Diagnóstico en tu hogar, presupuesto transparente antes de reparar
              y garantía por escrito para lavadoras, neveras No Frost y
              secadoras Whirlpool y línea blanca.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-white transition hover:border-amber-400/50 hover:text-amber-300"
              >
                <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp directo
              </a>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-xs font-extrabold tracking-wider text-white uppercase">
              Especialidades
            </h2>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicios"
                    className="transition hover:text-amber-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#fallas" className="transition hover:text-amber-300">
                  Diagnóstico de fallas comunes
                </a>
              </li>
              <li>
                <a
                  href="#preguntas"
                  className="transition hover:text-amber-300"
                >
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="text-xs font-extrabold tracking-wider text-white uppercase">
              Horarios y cobertura
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>{siteConfig.scheduleDisplay}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.city}: {COVERAGE_ZONES.slice(0, 6).join(", ")} y
                  más.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-800/90 pt-6 text-xs leading-relaxed">
          <p className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-slate-400">
            <strong className="text-slate-200">
              Aviso legal de independencia:
            </strong>{" "}
            Somos un servicio técnico independiente especializado en diagnóstico,
            mantenimiento preventivo y reparación de electrodomésticos de línea
            blanca. Las menciones a{" "}
            <span className="text-slate-200">Whirlpool</span> se emplean
            únicamente con fines descriptivos de compatibilidad técnica y no
            representan afiliación, franquicia, patrocinio ni centro de servicio
            oficial del fabricante.
          </p>

          <div className="flex flex-col justify-between gap-2 pt-2 text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {year} {siteConfig.businessName}. Todos los derechos reservados.
            </p>
            <p>Servicio técnico a domicilio · {siteConfig.city}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
