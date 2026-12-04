import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { defaultWhatsAppUrl, siteConfig } from "@/lib/site-config";
import BrandLogo from "./BrandLogo";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <>
      <div className="hidden border-b border-blue-900/40 bg-slate-950 text-xs text-slate-300 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              {siteConfig.scheduleDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              Atención a domicilio en {siteConfig.city}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {siteConfig.responseTime}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6">
          <a
            href="#inicio"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-amber-500"
          >
            <BrandLogo className="h-10 w-10 shrink-0 shadow-xs" />
            <div>
              <span className="block text-sm font-extrabold tracking-tight text-blue-950 sm:text-base">
                {siteConfig.businessName}
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Servicio técnico independiente
              </span>
            </div>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex"
          >
            <a href="#servicios" className="transition hover:text-blue-950">
              Servicios
            </a>
            <a href="#fallas" className="transition hover:text-blue-950">
              Fallas
            </a>
            <a href="#proceso" className="transition hover:text-blue-950">
              Proceso
            </a>
            <a href="#cobertura" className="transition hover:text-blue-950">
              Cobertura
            </a>
            <a href="#preguntas" className="transition hover:text-blue-950">
              Preguntas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.phoneHref}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-blue-950 transition hover:border-blue-950/30 hover:bg-slate-50 lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>

            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700 sm:px-4"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
