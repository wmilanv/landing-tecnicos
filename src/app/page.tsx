import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCw,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Wind,
  Wrench,
} from "lucide-react";
import {
  COMMON_ISSUES,
  COMPATIBLE_BRANDS,
  COVERAGE_ZONES,
  defaultWhatsAppUrl,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  siteConfig,
  type ApplianceType,
  type ServiceItem,
} from "@/lib/site-config";

export const dynamic = "force-static";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "washer":
      return <RotateCw className="h-5 w-5" aria-hidden="true" />;
    case "fridge":
      return <Snowflake className="h-5 w-5" aria-hidden="true" />;
    case "dryer":
      return <Wind className="h-5 w-5" aria-hidden="true" />;
  }
}

const QUICK_APPLIANCES: {
  label: string;
  sublabel: string;
  appliance: ApplianceType;
  icon: ServiceItem["icon"];
}[] = [
  {
    label: "Lavadora",
    sublabel: "Carga superior / frontal",
    appliance: "Lavadora",
    icon: "washer",
  },
  {
    label: "Nevera / Nevecón",
    sublabel: "No Frost / enfriamiento",
    appliance: "Nevera / Nevecón",
    icon: "fridge",
  },
  {
    label: "Secadora",
    sublabel: "A gas / eléctrica / torre",
    appliance: "Secadora",
    icon: "dryer",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section
        id="inicio"
        className="bg-tech-grid relative overflow-hidden bg-slate-950 px-5 pt-12 pb-16 text-white sm:px-6 sm:pt-18 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,64,175,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.14),transparent_50%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Visitas técnicas hoy mismo en {siteConfig.city}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Reparación especializada de electrodomésticos{" "}
              <span className="text-amber-400">Whirlpool</span> y línea blanca
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Servicio técnico independiente directamente en tu hogar.
              Diagnosticamos y reparamos lavadoras, neveras No Frost y secadoras
              con repuestos nuevos, presupuesto previo claro y garantía por
              escrito.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                data-quote-trigger=""
                data-quote-appliance="Lavadora"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:text-base"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                Agendar visita técnica
              </button>

              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-500 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Cotizar por WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-white/12 pt-6 text-xs sm:grid-cols-3 sm:gap-4 sm:text-sm">
              <div className="flex items-center gap-2.5 text-slate-200">
                <Clock
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>Atención el mismo día</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>Garantía por escrito</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200">
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>Diagnóstico abonable</span>
              </div>
            </div>
          </div>

          {/* INTERACTIVE QUICK TRIAGE CARD */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
                  Cotización en 30 segundos
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  Técnicos disponibles
                </span>
              </div>

              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-blue-950">
                ¿Qué equipo necesita revisión?
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Selecciona tu electrodoméstico para enviar el diagnóstico rápido
                por WhatsApp.
              </p>

              <div className="mt-4 space-y-2.5">
                {QUICK_APPLIANCES.map((item) => (
                  <button
                    key={item.appliance}
                    type="button"
                    data-quote-trigger=""
                    data-quote-appliance={item.appliance}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left transition hover:border-blue-950 hover:bg-blue-950 hover:text-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-950 text-amber-400 transition group-hover:bg-white/15">
                        <ServiceIcon icon={item.icon} />
                      </span>
                      <div>
                        <span className="block text-sm font-extrabold text-blue-950 transition group-hover:text-white">
                          {item.label}
                        </span>
                        <span className="block text-xs text-slate-500 transition group-hover:text-slate-300">
                          {item.sublabel}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-400"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
                <strong className="font-bold text-blue-950">
                  Sin sorpresas en el cobro:
                </strong>{" "}
                recibes el valor exacto antes de autorizar cualquier reparación.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS BAND */}
      <section
        aria-label="Compromisos del servicio"
        className="border-b border-slate-200 bg-slate-50/80 px-5 py-7 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-2xs ring-1 ring-slate-200/80">
            <Wrench
              className="h-5 w-5 shrink-0 text-blue-950"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-extrabold text-blue-950">
                Reparación en tu hogar
              </p>
              <p className="text-[11px] text-slate-600">
                Sin traslados innecesarios
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-2xs ring-1 ring-slate-200/80">
            <FileCheck2
              className="h-5 w-5 shrink-0 text-blue-950"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-extrabold text-blue-950">
                Presupuesto previo
              </p>
              <p className="text-[11px] text-slate-600">
                Valor cerrado antes de intervenir
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-2xs ring-1 ring-slate-200/80">
            <BadgeCheck
              className="h-5 w-5 shrink-0 text-blue-950"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-extrabold text-blue-950">
                Repuestos nuevos
              </p>
              <p className="text-[11px] text-slate-600">
                Componentes compatibles garantizados
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-2xs ring-1 ring-slate-200/80">
            <ShieldCheck
              className="h-5 w-5 shrink-0 text-blue-950"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-extrabold text-blue-950">
                Pruebas frente a ti
              </p>
              <p className="text-[11px] text-slate-600">
                Respaldo de garantía escrita
              </p>
            </div>
          </div>
        </div>

        {/* BRAND COMPATIBILITY STRIP (neutral typographic wordmarks, compliant with trademark/Ads policies) */}
        <div className="mx-auto mt-6 max-w-6xl border-t border-slate-200/80 pt-5">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Compatibilidad técnica independiente:
            </p>
            <ul
              aria-label="Marcas compatibles con el servicio técnico independiente"
              className="flex flex-wrap items-center gap-2"
            >
              {COMPATIBLE_BRANDS.map((brand) => (
                <li
                  key={brand}
                  className={`rounded-lg border px-3 py-1 text-xs font-extrabold tracking-tight ${
                    brand === "Whirlpool"
                      ? "border-amber-300 bg-amber-50 text-blue-950"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="servicios"
        aria-labelledby="servicios-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
              Especialidades técnicas
            </span>
            <h2
              id="servicios-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl"
            >
              Mantenimiento y reparación de línea blanca a domicilio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Atención técnica independiente para equipos residenciales
              Whirlpool y principales marcas del mercado.
            </p>
          </div>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-blue-950 transition hover:bg-slate-50 md:self-auto"
          >
            <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
            Línea directa: {siteConfig.phoneDisplay}
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-950/35 hover:shadow-lg"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={640}
                    height={360}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-blue-950 shadow-xs backdrop-blur-xs">
                    {service.badge}
                  </span>
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-amber-400 shadow-md ring-1 ring-white/15">
                    <ServiceIcon icon={service.icon} />
                  </div>
                </div>

                <div className="p-6 pb-0">
                  <h3 className="text-lg font-extrabold tracking-tight text-blue-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-6">
                <button
                  type="button"
                  data-quote-trigger=""
                  data-quote-appliance={service.appliance}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-blue-950 px-4 py-2.5 text-sm font-extrabold text-blue-950 transition hover:bg-blue-950 hover:text-white"
                >
                  <span>Cotizar {service.appliance}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE COMMON ISSUES SECTION */}
      <section
        id="fallas"
        aria-labelledby="fallas-heading"
        className="border-y border-slate-200/80 bg-slate-100/75 px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
              Diagnóstico rápido interactivo
            </span>
            <h2
              id="fallas-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl"
            >
              ¿Reconoces alguna de estas fallas?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Si tu equipo presenta alguno de estos síntomas, desconéctalo para
              evitar daños mayores en motor o tarjeta electrónica. Toca una
              falla para cotizarla de inmediato.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMON_ISSUES.map((issue) => (
              <button
                key={issue.id}
                type="button"
                data-quote-trigger=""
                data-quote-appliance={issue.appliance}
                data-quote-issue={issue.title}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-amber-500/70 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                      <AlertTriangle
                        className="h-3.5 w-3.5 text-amber-600"
                        aria-hidden="true"
                      />
                      {issue.tag}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-950"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-slate-900 group-hover:text-blue-950">
                    {issue.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {issue.hint}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-950">
                  Reportar esta falla
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section
        id="proceso"
        aria-labelledby="proceso-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
              Proceso transparente
            </span>
            <h2
              id="proceso-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl"
            >
              Así funciona nuestra visita técnica a domicilio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Claridad total desde el primer mensaje hasta la entrega de tu
              electrodoméstico funcionando con garantía escrita.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
              <div className="relative aspect-video w-full">
                <Image
                  src="/images/tecnico-domicilio.webp"
                  alt={`Técnico independiente realizando diagnóstico con multímetro a una lavadora en domicilio en ${siteConfig.city}`}
                  width={900}
                  height={506}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-950/90 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-amber-400"
                      aria-hidden="true"
                    />
                    Diagnóstico técnico en tu hogar
                  </span>
                  <span className="hidden rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-bold sm:inline-block">
                    Sin traslados
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ol className="grid gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-950 text-xs font-extrabold text-amber-400">
                    {item.step}
                  </span>
                  <h3 className="mt-3.5 text-sm font-extrabold text-blue-950 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Política de diagnóstico abonable
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                    Si apruebas la cotización de reparación, el valor de la
                    visita se abona al costo total del servicio.
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-quote-trigger=""
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-900"
              >
                Solicitar diagnóstico
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COVERAGE ZONES SECTION */}
      <section
        id="cobertura"
        aria-labelledby="cobertura-heading"
        className="mx-auto max-w-6xl px-5 pb-16 sm:px-6 sm:pb-20"
      >
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
                Unidades móviles por sector
              </span>
              <h2
                id="cobertura-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-blue-950"
              >
                Zonas de cobertura en {siteConfig.city}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Selecciona tu sector para agendar una visita prioritaria con el
                técnico más cercano a tu barrio.
              </p>
            </div>

            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
              Consultar disponibilidad en mi barrio
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COVERAGE_ZONES.map((zone) => (
              <button
                key={zone}
                type="button"
                data-quote-trigger=""
                data-quote-neighborhood={zone}
                className="group flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-xs font-bold text-slate-800 transition hover:border-blue-950 hover:bg-blue-950 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-amber-500"
                    aria-hidden="true"
                  />
                  {zone}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-400"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ZERO-JS NATIVE FAQ ACCORDION SECTION */}
      <section
        id="preguntas"
        aria-labelledby="preguntas-heading"
        className="border-t border-slate-200/80 bg-slate-50/70 px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-extrabold tracking-wider text-amber-600 uppercase">
              Resolvemos tus dudas
            </span>
            <h2
              id="preguntas-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl"
            >
              Preguntas frecuentes sobre el servicio
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Información clara sobre cobertura, garantía, visitas el mismo día
              y nuestra operación como técnicos independientes.
            </p>
          </div>

          <div className="mt-9 space-y-3">
            {FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-2xs transition open:border-blue-950/30 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-blue-950 sm:px-6 sm:text-base">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="faq-chevron h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL GUARANTEE CTA SECTION */}
      <section
        id="garantia"
        aria-labelledby="garantia-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="bg-tech-grid relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.16),transparent_60%)]"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
              <ShieldCheck className="h-8 w-8" aria-hidden="true" />
            </div>

            <h2
              id="garantia-heading"
              className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              Recupera tu electrodoméstico hoy con garantía por escrito
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Escríbenos ahora por WhatsApp o agenda tu visita técnica. Te
              confirmamos disponibilidad en tu zona y horario exacto de llegada.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Hablar con un técnico por WhatsApp
              </a>
              <button
                type="button"
                data-quote-trigger=""
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/60 px-6 py-3.5 text-sm font-bold text-amber-300 transition hover:bg-white/10"
              >
                Agendar visita ahora
              </button>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Horario de atención: {siteConfig.scheduleDisplay} · Línea directa{" "}
              <a
                href={siteConfig.phoneHref}
                className="font-bold text-white underline decoration-amber-400/60 underline-offset-4 hover:text-amber-300"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* DESKTOP FLOATING WHATSAPP BUTTON */}
      <a
        href={defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="fixed right-5 bottom-5 z-40 hidden items-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-emerald-950/25 transition hover:scale-[1.03] hover:bg-emerald-700 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Cotizar por WhatsApp</span>
      </a>

      {/* MOBILE STICKY CONVERSION BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-extrabold text-blue-950 shadow-2xs transition active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
            Llamar ahora
          </a>
          <a
            href={defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-extrabold text-white shadow-sm transition active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
