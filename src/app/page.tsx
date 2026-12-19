import Image from "next/image";
import {
  ArrowRight,
  Banknote,
  Check,
  Clock,
  Droplets,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  WashingMachine,
  Wind,
  Wrench,
} from "lucide-react";
import "./landing.css";
import {
  BRANDS,
  buildWhatsAppUrl,
  CATEGORIES,
  defaultWhatsAppUrl,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  siteConfig,
  TESTIMONIALS,
  type ServiceItem,
} from "@/lib/site-config";
import { BrandMark } from "@/components/BrandMarks";
import ContactForm from "@/components/ContactForm";
import LandingEffects from "@/components/LandingEffects";

export const dynamic = "force-static";

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.504-.334-.01-.669-.01-.993-.01-.347 0-.52.075-.795.298-.273.223-.966.966-.966 2.362 0 1.395 1.015 2.741 1.163 2.933.149.198 2.001 3.056 4.846 4.284.68.295 1.21.469 1.624.601.683.22 1.305.189 1.797.114.547-.082 1.758-.718 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.405 0 0 5.406 0 12.052c0 2.117.553 4.178 1.605 5.997L.037 24l2.117-.552a11.8 11.8 0 0 0 5.896 1.524c6.647 0 12.052-5.407 12.052-12.052 0-3.221-1.254-6.247-3.538-8.504" />
    </svg>
  );
}

function ServiceIcon({
  icon,
  size = 25,
}: {
  icon: ServiceItem["icon"];
  size?: number;
}) {
  switch (icon) {
    case "washer":
      return <WashingMachine size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "droplets":
      return <Droplets size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "wrench":
      return <Wrench size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "wind":
      return <Wind size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "banknote":
      return <Banknote size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "truck":
      return <Truck size={size} strokeWidth={1.9} aria-hidden="true" />;
  }
}

function HeroWasherMini() {
  return (
    <svg
      className="hero-washer"
      viewBox="0 0 440 480"
      role="img"
      aria-label="Lavadora en servicio técnico a domicilio"
    >
      <defs>
        <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="58%" stopColor="var(--primary-2)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#f7fafc" />
          <stop offset="100%" stopColor="#e9f0f6" />
        </linearGradient>
        <radialGradient id="glassGrad" cx="38%" cy="28%" r="80%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
        </radialGradient>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0b1f30" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0b1f30" stopOpacity="0" />
        </radialGradient>
        <clipPath id="doorClip">
          <circle cx="220" cy="300" r="84" />
        </clipPath>
        <clipPath id="backClip">
          <rect x="14" y="14" width="412" height="452" rx="52" />
        </clipPath>
        <pattern
          id="dotsPattern"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,0.55)" />
        </pattern>
      </defs>
      <rect
        x="14"
        y="14"
        width="412"
        height="452"
        rx="52"
        fill="var(--soft)"
        opacity="0.92"
      />
      <rect
        x="14"
        y="14"
        width="412"
        height="452"
        fill="url(#dotsPattern)"
        clipPath="url(#backClip)"
        opacity="0.55"
      />
      <ellipse
        cx="220"
        cy="272"
        rx="176"
        ry="196"
        fill="var(--wash)"
        opacity="0.45"
      />
      <ellipse cx="220" cy="446" rx="152" ry="20" fill="url(#floorShadow)" />
      <rect
        x="100"
        y="42"
        width="240"
        height="386"
        rx="30"
        fill="url(#bodyGrad)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      <rect
        x="108"
        y="50"
        width="224"
        height="8"
        rx="4"
        fill="#ffffff"
        opacity="0.55"
      />
      <path
        d="M100 72a30 30 0 0 1 30-30h180a30 30 0 0 1 30 30v44H100z"
        fill="url(#panelGrad)"
      />
      <rect
        x="100"
        y="44"
        width="240"
        height="38"
        rx="19"
        fill="#ffffff"
        opacity="0.08"
      />
      <rect
        x="100"
        y="116"
        width="240"
        height="2"
        fill="#ffffff"
        opacity="0.14"
      />
      <rect
        x="122"
        y="56"
        width="68"
        height="28"
        rx="14"
        fill="rgba(4,16,28,0.35)"
        stroke="rgba(255,255,255,0.28)"
      />
      <rect
        x="130"
        y="64"
        width="52"
        height="12"
        rx="6"
        fill="var(--hero-accent)"
        opacity="0.9"
      />
      <circle
        cx="230"
        cy="70"
        r="11"
        fill="rgba(255,255,255,0.18)"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="2"
      />
      <circle cx="230" cy="70" r="3.4" fill="#ffffff" />
      <rect
        x="228.5"
        y="61"
        width="3"
        height="6"
        rx="1.5"
        fill="#ffffff"
        opacity="0.9"
      />
      <circle
        cx="272"
        cy="70"
        r="11"
        fill="rgba(255,255,255,0.18)"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="2"
      />
      <circle cx="272" cy="70" r="3.4" fill="#ffffff" />
      <rect
        x="270.5"
        y="61"
        width="3"
        height="6"
        rx="1.5"
        fill="#ffffff"
        opacity="0.9"
      />
      <rect
        x="124"
        y="132"
        width="88"
        height="26"
        rx="9"
        fill="var(--wash)"
        stroke="rgba(11,31,48,0.06)"
      />
      <rect
        x="146"
        y="141"
        width="44"
        height="5"
        rx="2.5"
        fill="#ffffff"
        opacity="0.85"
      />
      <circle
        cx="220"
        cy="300"
        r="106"
        fill="var(--surface)"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <circle
        cx="220"
        cy="300"
        r="94"
        fill="none"
        stroke="url(#panelGrad)"
        strokeWidth="7"
      />
      <circle
        cx="220"
        cy="300"
        r="84"
        fill="url(#glassGrad)"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="2"
      />
      <rect
        x="322"
        y="288"
        width="7"
        height="24"
        rx="3.5"
        fill="var(--line-strong)"
      />
      <g clipPath="url(#doorClip)">
        <path
          d="M136 316c12-9 24-9 36 0s24 9 36 0 24-9 36 0 24 9 36 0v120H136z"
          fill="url(#waterGrad)"
        />
        <path
          d="M136 328c12-8 24-8 36 0s24 8 36 0 24-8 36 0 24 8 36 0"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <circle cx="182" cy="330" r="7" fill="#ffffff" opacity="0.75" />
        <circle cx="252" cy="342" r="5" fill="#ffffff" opacity="0.7" />
        <circle cx="216" cy="354" r="4" fill="#ffffff" opacity="0.65" />
        <ellipse
          cx="190"
          cy="262"
          rx="38"
          ry="20"
          fill="#ffffff"
          opacity="0.35"
          transform="rotate(-28 190 262)"
        />
      </g>
      <circle
        cx="220"
        cy="300"
        r="66"
        fill="none"
        stroke="var(--primary)"
        opacity="0.25"
        strokeWidth="2"
        strokeDasharray="5 9"
      />
      <rect
        x="126"
        y="422"
        width="26"
        height="12"
        rx="6"
        fill="#9db0c1"
        opacity="0.55"
      />
      <rect
        x="288"
        y="422"
        width="26"
        height="12"
        rx="6"
        fill="#9db0c1"
        opacity="0.55"
      />
      <circle
        cx="352"
        cy="160"
        r="13"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        opacity="0.6"
      />
      <circle
        cx="376"
        cy="200"
        r="7"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        opacity="0.5"
      />
      <circle
        cx="80"
        cy="180"
        r="9"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        opacity="0.55"
      />
      <circle cx="56" cy="232" r="5" fill="var(--accent)" opacity="0.25" />
      <circle cx="368" cy="126" r="4" fill="var(--accent)" opacity="0.3" />
      <circle cx="72" cy="100" r="5" fill="var(--accent)" opacity="0.3" />
      <path
        d="M348 286l4.5 11.5L364 302l-11.5 4.5L348 318l-4.5-11.5L332 302l11.5-4.5z"
        fill="var(--accent)"
        opacity="0.55"
      />
      <path
        d="M74 118l3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5z"
        fill="var(--accent)"
        opacity="0.45"
      />
      <g transform="translate(352 410) rotate(-28)">
        <rect x="-60" y="-8" width="120" height="16" rx="8" fill="url(#panelGrad)" />
        <rect
          x="-52"
          y="-6"
          width="104"
          height="4"
          rx="2"
          fill="#ffffff"
          opacity="0.3"
        />
        <circle cx="-60" cy="0" r="20" fill="var(--accent)" />
        <circle cx="-60" cy="0" r="8.5" fill="var(--surface)" />
        <rect x="-72" y="-22" width="16" height="14" fill="var(--surface)" />
        <circle cx="60" cy="0" r="16" fill="var(--accent)" />
        <circle cx="60" cy="0" r="7" fill="var(--surface)" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="site" id="top">
      <LandingEffects />

      {/* 1. HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Punto Técnico, inicio">
            <Image
              src="/images/logo-punto-tecnico-sm.webp"
              alt="Logo Punto Técnico"
              width={60}
              height={60}
              unoptimized
              priority
              className="brand-logo-img"
            />
            <span className="brand-text">
              <span className="brand-name">
                PUNTO <b>TÉCNICO</b>
              </span>
              <span className="brand-sub">
                Servicio independiente de lavadoras
              </span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Secciones">
            <a href="#servicios">Servicios</a>
            <a href="#marcas">Marcas</a>
            <a href="#proceso">Proceso</a>
            <a href="#compra-venta">Compra y venta</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <div className="header-cta">
            <a
              className="btn btn-outline btn-sm"
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp"
            >
              <WhatsAppIcon size={17} />
              <span className="cta-label">WhatsApp</span>
            </a>
            <a
              className="btn btn-primary btn-sm"
              href={siteConfig.phoneHref}
              aria-label={`Llamar al ${siteConfig.phoneDisplay}`}
            >
              <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
              <span className="cta-label">{siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO + MARQUEE */}
        <section className="hero">
          <div className="grain" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="seal" data-reveal="true">
                <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
                Servicio técnico independiente — no somos técnicos oficiales
              </span>

              <h1 data-reveal="true" style={{ ["--d" as string]: "60ms" }}>
                Reparación y mantenimiento de{" "}
                <span className="hero-em">lavadoras</span> a domicilio
              </h1>

              <p
                className="lead"
                data-reveal="true"
                style={{ ["--d" as string]: "120ms" }}
              >
                Diagnóstico el mismo día, presupuesto antes de reparar y
                garantía por escrito. También compramos tu lavadora usada y
                vendemos reacondicionadas.
              </p>

              <ul
                className="hero-meta"
                data-reveal="true"
                style={{ ["--d" as string]: "180ms" }}
              >
                <li>
                  <span className="dot" />
                  Diagnóstico a domicilio el mismo día
                </li>
                <li>
                  <span className="dot" />
                  Presupuesto aprobado antes de reparar
                </li>
                <li>
                  <span className="dot" />
                  Garantía por escrito
                </li>
              </ul>

              <div
                className="hero-cta"
                data-reveal="true"
                style={{ ["--d" as string]: "240ms" }}
              >
                <a
                  className="btn btn-invert btn-lg"
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={20} />
                  Escribir por WhatsApp
                  <ArrowRight
                    size={16}
                    strokeWidth={1.9}
                    className="btn-arrow"
                    aria-hidden="true"
                  />
                </a>
                <a className="btn btn-ghost btn-lg" href={siteConfig.phoneHref}>
                  <Phone size={18} strokeWidth={1.9} aria-hidden="true" />
                  Llamar al {siteConfig.phoneDisplay}
                </a>
              </div>

              <p
                className="hero-note"
                data-reveal="true"
                style={{ ["--d" as string]: "300ms" }}
              >
                Atendemos a domicilio en tu ciudad y municipios cercanos.
                Confirma tu zona por WhatsApp.
              </p>
            </div>

            <div className="hero-art">
              <span className="orb orb-1" aria-hidden="true" />
              <span className="orb orb-2" aria-hidden="true" />
              <div className="hero-photo-stack">
                <div className="photo-frame main-photo">
                  <Image
                    src="/images/hero-tecnico.webp"
                    alt="Técnico de Punto Técnico reparando una lavadora a domicilio"
                    width={720}
                    height={960}
                    unoptimized
                    priority
                  />
                </div>
                <div className="washer-mini" aria-hidden="true">
                  <HeroWasherMini />
                </div>
              </div>
              <span className="art-chip art-chip-1">
                <ShieldCheck size={17} strokeWidth={1.9} aria-hidden="true" />
                Garantía por escrito
              </span>
              <span className="art-chip art-chip-2">
                <Clock size={17} strokeWidth={1.9} aria-hidden="true" />
                Respuesta el mismo día
              </span>
            </div>
          </div>

          <div className="marquee" aria-label="Marcas que reparamos">

            <div className="marquee-track">
              <div className="marquee-group" aria-hidden="false">
                {BRANDS.map((brand) => (
                  <span key={brand.id} className="marquee-item">
                    {brand.name}
                  </span>
                ))}
              </div>
              <div className="marquee-group" aria-hidden="true">
                {BRANDS.map((brand) => (
                  <span key={`${brand.id}-dup`} className="marquee-item">
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRUST BAND */}
        <section className="trust" aria-label="Beneficios del servicio">
          <div className="container trust-grid">
            <div className="trust-item">
              <span className="trust-icon">
                <MapPin size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div>
                <strong>Diagnóstico a domicilio</strong>
                <span>El mismo día</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <FileText size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div>
                <strong>Presupuesto transparente</strong>
                <span>Antes de reparar</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <ShieldCheck size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div>
                <strong>Garantía por escrito</strong>
                <span>En cada reparación</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <Wrench size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div>
                <strong>Repuestos con garantía</strong>
                <span>Calidad comprobada</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ¿POR QUÉ ELEGIRNOS? */}
        <section id="porque" className="section">
          <div className="container about-grid">
            <div className="about-media" data-reveal="true">
              <div className="photo-frame about-photo">
                <Image
                  src="/images/entrega-lavadora.webp"
                  alt="Técnico llevando e instalando una lavadora en domicilio"
                  width={900}
                  height={675}
                  unoptimized
                  loading="lazy"
                />
              </div>
              <div className="about-card">
                <span className="about-card-icon">
                  <MapPin size={20} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <strong>A domicilio</strong>
                  <span>Visitas el mismo día en tu zona</span>
                </div>
              </div>
            </div>

            <div
              className="about-copy"
              data-reveal="true"
              style={{ ["--d" as string]: "120ms" }}
            >
              <span className="eyebrow">¿Por qué elegirnos?</span>
              <h2>Técnicos que llegan, explican y garantizan</h2>
              <p>
                Somos un servicio técnico independiente especializado en
                lavadoras: llegamos a tu casa, revisamos el equipo, te
                explicamos la falla con palabras simples y solo reparas cuando
                apruebas el presupuesto.
              </p>
              <ul className="about-list">
                <li>
                  <span className="about-check">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  Diagnóstico a domicilio el mismo día, sin llevarnos tu
                  lavadora.
                </li>
                <li>
                  <span className="about-check">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  Presupuesto claro antes de reparar: repuesto y mano de obra
                  por separado.
                </li>
                <li>
                  <span className="about-check">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  Garantía por escrito en cada reparación y repuesto instalado.
                </li>
                <li>
                  <span className="about-check">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  Si no conviene reparar, te la compramos o la recibimos como
                  parte de pago.
                </li>
              </ul>
              <a
                className="btn btn-primary"
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={19} />
                Agendar visita
                <ArrowRight
                  size={16}
                  strokeWidth={1.9}
                  className="btn-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* 5. SERVICIOS */}
        <section id="servicios" className="section">
          <div className="container">
            <div className="section-head" data-reveal="true">
              <span className="eyebrow">Servicios</span>
              <h2>Todo lo que tu lavadora necesita, a domicilio</h2>
              <p>
                Reparación, mantenimiento, instalación y también compra y venta
                de lavadoras. Agenda por WhatsApp y te confirmamos la visita.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) =>
                service.featured ? (
                  <article
                    key={service.id}
                    className="service-card featured"
                    data-reveal="true"
                  >
                    <span className="service-index">{service.index}</span>
                    <span className="service-icon">
                      <ServiceIcon icon={service.icon} size={32} />
                    </span>
                    <div className="service-body">
                      {service.badge ? (
                        <span className="service-badge">
                          <Check size={11} strokeWidth={3} aria-hidden="true" />
                          {service.badge}
                        </span>
                      ) : null}
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      {service.tags ? (
                        <div className="service-tags">
                          {service.tags.map((tag) => (
                            <span key={tag}>
                              <Check
                                size={11}
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <a
                        className="service-link"
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Agendar por WhatsApp{" "}
                        <ArrowRight
                          size={15}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                ) : (
                  <article
                    key={service.id}
                    className="service-card"
                    data-reveal="true"
                  >
                    <span className="service-index">{service.index}</span>
                    <span className="service-icon">
                      <ServiceIcon icon={service.icon} size={25} />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a
                      className="service-link"
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Agendar por WhatsApp{" "}
                      <ArrowRight
                        size={15}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </a>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* 6. CATEGORÍAS BOGOTÁ */}
        <section id="categorias" className="section section-alt">
          <div className="container">
            <div className="section-head" data-reveal="true">
              <span className="eyebrow">Servicios en Bogotá</span>
              <h2>Neveras, lavadoras, secadoras y estufas a domicilio</h2>
              <p>
                Mantenimiento y reparación de electrodomésticos en Bogotá y
                municipios cercanos. El técnico llega a tu casa, diagnostica y
                te da presupuesto antes de reparar.
              </p>
            </div>

            <div className="cat-grid">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  className="cat-card"
                  href={buildWhatsAppUrl(cat.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-reveal="true"
                >
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    width={640}
                    height={440}
                    unoptimized
                    loading="lazy"
                  />
                  <div className="cat-body">
                    <h3>
                      {cat.title} <span>{cat.cityTag}</span>
                    </h3>
                    <p>{cat.subtitle}</p>
                    <span className="cat-cta">
                      Agendar servicio{" "}
                      <ArrowRight
                        size={15}
                        strokeWidth={1.9}
                        className="btn-arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 7. MARCAS + LOGO REMASTERIZADO DEL CLIENTE (SIN WHIRLPOOL) */}
        <section id="marcas" className="section marcas">
          
          <div className="container">
            <div className="section-head center" data-reveal="true">
              <div className="seal-figure">
                <Image
                  src="/images/logo-punto-tecnico.webp"
                  alt="Insignia oficial de Punto Técnico — Lavadoras y Secadoras"
                  width={260}
                  height={260}
                  unoptimized
                  loading="lazy"
                  className="service-seal-img"
                />
              </div>

              <span className="sena-badge">
                <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
                Servicio técnico independiente · Certificado por el SENA · Todas
                las marcas
              </span>
              <span className="eyebrow">Marcas que reparamos</span>
              <h2>Expertos en lavadoras de todas las marcas</h2>
              <p>
                Reparamos y damos mantenimiento a lavadoras y secadoras de estas
                marcas, con repuestos originales y compatibles.
              </p>
            </div>

            <div className="brand-logo-grid" data-reveal="true">
              {BRANDS.map((brand) => (
                <span key={brand.id} className="brand-logo" title={brand.name}>
                  <BrandMark id={brand.id} />
                </span>
              ))}
            </div>

            <p className="legal-note" data-reveal="true">
              <span className="legal-icon">
                <ShieldCheck size={18} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span>
                <strong>Servicio independiente.</strong> No somos técnicos
                oficiales ni estamos afiliados con estas marcas. Los logotipos y
                nombres se usan únicamente para identificar los equipos que
                reparamos y pertenecen a sus respectivos titulares.
              </span>
            </p>
          </div>
        </section>

        {/* 8. PROCESO (5 PASOS) */}
        <section id="proceso" className="section section-alt">
          <div className="container">
            <div className="section-head center" data-reveal="true">
              <span className="eyebrow">Así funciona</span>
              <h2>De tu mensaje a tu lavadora funcionando, en 5 pasos</h2>
            </div>

            <div className="steps">
              {PROCESS_STEPS.map((step) => (
                <article key={step.num} className="step" data-reveal="true">
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. COMPRA Y VENTA */}
        <section id="compra-venta" className="section">
          <div className="container">
            <div className="section-head" data-reveal="true">
              <span className="eyebrow">Compra y venta</span>
              <h2>Si ya no conviene repararla, te la compramos</h2>
              <p>
                Compramos tu lavadora usada, aunque esté dañada, o la recibimos
                como parte de pago. También tenemos reacondicionadas con
                garantía.
              </p>
            </div>

            <div className="split">
              <article className="deal-card deal-dark" data-reveal="true">
                <div className="deal-media">
                  <Image
                    src="/images/compra-lavadora.webp"
                    alt="Técnico evaluando una lavadora usada para comprarla"
                    width={800}
                    height={450}
                    unoptimized
                    loading="lazy"
                  />
                </div>
                <span className="deal-icon">
                  <Banknote size={26} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="deal-tag">Compra</span>
                <h3>Vende tu lavadora usada</h3>
                <p>
                  La evaluamos, te damos un precio justo y la recogemos a
                  domicilio. Sirve incluso si ya no enciende o tiene fallas
                  mecánicas.
                </p>
                <a
                  className="btn btn-invert"
                  href={buildWhatsAppUrl(
                    "Hola Punto Técnico, quiero vender mi lavadora usada."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cotizar mi lavadora{" "}
                  <ArrowRight
                    size={16}
                    strokeWidth={1.9}
                    className="btn-arrow"
                    aria-hidden="true"
                  />
                </a>
              </article>

              <article
                className="deal-card deal-light"
                data-reveal="true"
                style={{ ["--d" as string]: "120ms" }}
              >
                <div className="deal-media">
                  <Image
                    src="/images/tambor-lavadora.webp"
                    alt="Tambor de lavadora revisado y probado"
                    width={800}
                    height={450}
                    unoptimized
                    loading="lazy"
                  />
                </div>
                <span className="deal-icon">
                  <Truck size={26} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="deal-tag">Venta</span>
                <h3>Lavadoras reacondicionadas</h3>
                <p>
                  Unidades revisadas, con repuestos nuevos y garantía. Te la
                  llevamos e instalamos en tu casa.
                </p>
                <a
                  className="btn btn-primary"
                  href={buildWhatsAppUrl(
                    "Hola Punto Técnico, me interesa una lavadora reacondicionada."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver disponibles{" "}
                  <ArrowRight
                    size={16}
                    strokeWidth={1.9}
                    className="btn-arrow"
                    aria-hidden="true"
                  />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 10. TESTIMONIOS */}
        <section id="testimonios" className="section section-alt">
          <div className="container">
            <div className="section-head center" data-reveal="true">
              <span className="eyebrow">Testimonios</span>
              <h2>Lo que dicen quienes ya nos llamaron</h2>
            </div>

            <div className="testi-grid">
              {TESTIMONIALS.map((t) => (
                <article key={t.name} className="testi-card" data-reveal="true">
                  <div className="stars" aria-label="Calificación de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote>{t.quote}</blockquote>
                  <div className="testi-foot">
                    <span className="avatar">{t.initials}</span>
                    <div>
                      <strong>{t.name}</strong>
                      <span className="verified">
                        <Check size={12} strokeWidth={2} aria-hidden="true" />
                        Cliente verificado
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="testi-note">
              Testimonios de ejemplo para esta versión de prueba.
            </p>
          </div>
        </section>

        {/* 11. PREGUNTAS FRECUENTES */}
        <section id="faq" className="section">
          <div className="container">
            <div className="section-head center" data-reveal="true">
              <span className="eyebrow">Preguntas frecuentes</span>
              <h2>Resolvemos tus dudas antes de que llames</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((faq) => (
                <details key={faq.question} data-reveal="true">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12. CONTACTO + FORMULARIO + CTA FINAL */}
        <section id="contacto" className="section section-alt">
          <div className="container">
            <div className="section-head" data-reveal="true">
              <span className="eyebrow">Contacto</span>
              <h2>Agenda tu servicio hoy</h2>
              <p>
                Escríbenos por WhatsApp o déjanos tus datos y te contactamos
                para confirmar la visita.
              </p>
            </div>

            <div className="contact-grid">
              <aside className="contact-info" data-reveal="true">
                <h3>Hablemos de tu lavadora</h3>
                <p>
                  Respondemos rápido por WhatsApp y coordinamos la visita a
                  domicilio.
                </p>

                <a className="info-row" href={siteConfig.phoneHref}>
                  <span className="info-icon">
                    <Phone size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="info-label">Llámanos</span>
                    {siteConfig.phoneDisplay}
                  </span>
                </a>

                <a
                  className="info-row"
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="info-icon">
                    <WhatsAppIcon size={19} />
                  </span>
                  <span>
                    <span className="info-label">WhatsApp</span>
                    {siteConfig.phoneDisplay}
                  </span>
                </a>

                <div className="info-row">
                  <span className="info-icon">
                    <Clock size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="info-label">Horario</span>
                    {siteConfig.scheduleDisplay}
                  </span>
                </div>

                <div className="info-row">
                  <span className="info-icon">
                    <MapPin size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="info-label">Cobertura</span>
                    {siteConfig.city}
                  </span>
                </div>

                <span className="seal">
                  <ShieldCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                  Servicio independiente — no somos técnicos oficiales
                </span>
              </aside>

              <ContactForm />
            </div>

            <div className="cta-panel" data-reveal="true">
              <div className="cta-grid">
                <div>
                  <h2>¿Tu lavadora dejó de funcionar?</h2>
                  <p>
                    Escríbenos hoy mismo: te respondemos por WhatsApp, agendamos
                    la visita y te damos el presupuesto antes de reparar.
                  </p>
                </div>
                <div className="cta-actions">
                  <a
                    className="btn btn-invert"
                    href={defaultWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon size={19} />
                    Escribir por WhatsApp
                  </a>
                  <a className="btn btn-ghost" href={siteConfig.phoneHref}>
                    <Phone size={18} strokeWidth={1.9} aria-hidden="true" />
                    Llamar al {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 13. FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand footer-brand">
                <Image
                  src="/images/logo-punto-tecnico-sm.webp"
                  alt="Logo Punto Técnico"
                  width={56}
                  height={56}
                  unoptimized
                  loading="lazy"
                  className="brand-logo-img"
                />
                <span className="brand-text">
                  <span className="brand-name">
                    PUNTO <b>TÉCNICO</b>
                  </span>
                  <span className="brand-sub">
                    Reparación, compra y venta de lavadoras
                  </span>
                </span>
              </div>
              <p className="footer-desc">
                Servicio técnico independiente especializado en lavadoras y
                secadoras: reparación a domicilio, mantenimiento, compra de
                usadas y venta de reacondicionadas con garantía.
              </p>
            </div>

            <div>
              <h4>Servicios</h4>
              <div className="footer-links">
                <a href="#servicios">Reparación de lavadoras</a>
                <a href="#compra-venta">Compra y venta</a>
                <a href="#proceso">Cómo funciona</a>
                <a href="#contacto">Agendar visita</a>
              </div>
            </div>

            <div>
              <h4>Contacto</h4>
              <div className="footer-links">
                <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <a href="#contacto">Formulario de contacto</a>
              </div>
            </div>
          </div>

          

          <p className="footer-legal">
            Punto Técnico es un servicio técnico independiente. No somos
            técnicos oficiales ni tenemos afiliación con Samsung, LG, Mabe,
            Haceb, Electrolux, Daewoo, Bosch ni Whirlpool. Las marcas
            mencionadas son propiedad de sus respectivos titulares y se usan
            únicamente para describir los equipos que reparamos.
          </p>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {siteConfig.businessName}. Todos los
              derechos reservados.
            </span>
            <span className="indep">
              <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />
              Servicio independiente — no somos técnicos oficiales
            </span>
            <a className="footer-top-link" href="#top">
              Volver arriba
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="wa-float"
        href={defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
