export type ApplianceType =
  | "Lavadora"
  | "Nevera / Nevecón"
  | "Secadora"
  | "Torre de lavado";

export interface ServiceItem {
  id: string;
  icon: "washer" | "fridge" | "dryer";
  badge: string;
  title: string;
  appliance: ApplianceType;
  image: string;
  imageAlt: string;
  description: string;
  items: string[];
}

export interface CommonIssue {
  id: string;
  appliance: ApplianceType;
  tag: string;
  title: string;
  hint: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

function sanitizeDigits(value: string, fallback: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 ? digits : fallback;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "http://localhost:3000";
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

export function sanitizeSingleLineInput(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

const rawBusinessName =
  process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() ||
  "Servicio Técnico Línea Blanca";
const rawCity =
  process.env.NEXT_PUBLIC_CITY?.trim() || "Bogotá y alrededores";
const rawWhatsapp = sanitizeDigits(
  process.env.NEXT_PUBLIC_WHATSAPP || "573000000000",
  "573000000000"
);
const rawPhoneDisplay =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "300 000 0000";
const vercelFallbackUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";
const rawSiteUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || vercelFallbackUrl
);
const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const siteConfig = {
  businessName: rawBusinessName,
  city: rawCity,
  whatsappNumber: rawWhatsapp,
  phoneDisplay: rawPhoneDisplay,
  phoneHref: `tel:+${rawWhatsapp}`,
  siteUrl: rawSiteUrl,
  isDemoMode,
  scheduleDisplay: "Lunes a Sábado · 7:30 a.m. a 7:00 p.m.",
  responseTime: "Respuesta en menos de 10 min",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const defaultWhatsAppUrl = buildWhatsAppUrl(
  "Hola, necesito solicitar una visita técnica a domicilio para revisar un electrodoméstico."
);

export const SERVICES: ServiceItem[] = [
  {
    id: "lavadoras",
    icon: "washer",
    badge: "Carga superior y frontal",
    title: "Lavadoras Whirlpool y Línea Blanca",
    appliance: "Lavadora",
    image: "/images/servicio-lavadoras.webp",
    imageAlt:
      "Lavadora moderna de carga frontal en zona de lavandería limpia lista para mantenimiento y reparación a domicilio",
    description:
      "Diagnóstico y reparación de fallas en centrifugado, drenaje, transmisión, tarjetas electrónicas, electroválvulas y códigos de error.",
    items: [
      "Carga superior, carga frontal y sistemas digitales Inverter",
      "Cambio de bombas de drenaje, correas, rodamientos y amortiguadores",
      "Mantenimiento preventivo y desinfección interna de tina",
    ],
  },
  {
    id: "neveras",
    icon: "fridge",
    badge: "No Frost y Nevecones",
    title: "Neveras y Nevecones No Frost",
    appliance: "Nevera / Nevecón",
    image: "/images/servicio-neveras.webp",
    imageAlt:
      "Nevera nevecón No Frost de acero inoxidable en cocina moderna atendida por servicio técnico a domicilio",
    description:
      "Atención prioritaria cuando el equipo deja de enfriar, congela en exceso, presenta fugas de agua o fallas en sensores y tarjetas.",
    items: [
      "Detección de fugas y recarga técnica de gas refrigerante",
      "Reemplazo de sensores, bimetal, resistencias y ventiladores",
      "Diagnóstico de compresores, relés y tarjetas electrónicas",
    ],
  },
  {
    id: "secadoras",
    icon: "dryer",
    badge: "Gas y Eléctricas",
    title: "Secadoras y Torres de Lavado",
    appliance: "Secadora",
    image: "/images/servicio-secadoras.webp",
    imageAlt:
      "Torre de lavado y secadora residencial moderna en espacio limpio para diagnóstico y reparación técnica",
    description:
      "Solución segura para secadoras a gas o eléctricas que no calientan, no giran, emiten ruidos anormales o se apagan antes de terminar.",
    items: [
      "Cambio de ignitores, válvulas de gas, resistencias y termostatos",
      "Limpieza profunda de ductos de pelusa y cambio de poleas",
      "Calibración de sensores de temperatura, humedad y seguridad",
    ],
  },
];

export const COMPATIBLE_BRANDS = [
  "Whirlpool",
  "Mabe",
  "LG",
  "Samsung",
  "Haceb",
  "Challenger",
  "Electrolux",
  "Frigidaire",
] as const;

export const COMMON_ISSUES: CommonIssue[] = [
  {
    id: "no-centrifuga",
    appliance: "Lavadora",
    tag: "Lavadora",
    title: "Llena agua pero no lava ni centrifuga",
    hint: "Posible falla en actuador, bomba de drenaje o transmisión.",
  },
  {
    id: "codigo-error",
    appliance: "Lavadora",
    tag: "Panel digital",
    title: "Aparecen códigos de error o luces parpadeando",
    hint: "Requiere escaneo de tarjeta, seguro de tapa o sensores.",
  },
  {
    id: "no-enfria-abajo",
    appliance: "Nevera / Nevecón",
    tag: "Nevera",
    title: "Congela arriba pero no enfría abajo",
    hint: "Suele deberse a sistema de descongelación, ducto o ventilador.",
  },
  {
    id: "ruido-vibracion",
    appliance: "Lavadora",
    tag: "Lavadora",
    title: "Ruidos fuertes o golpes al exprimir",
    hint: "Desgaste de varillas de suspensión, balineras o desbalance.",
  },
  {
    id: "secadora-sin-calor",
    appliance: "Secadora",
    tag: "Secadora",
    title: "Gira normal pero no genera calor",
    hint: "Falla frecuente en termofusible, ignitor o resistencia.",
  },
  {
    id: "fuga-agua",
    appliance: "Nevera / Nevecón",
    tag: "Fuga",
    title: "Bota agua por debajo o acumula escarcha",
    hint: "Drenaje obstruido, manguera fisurada o sello de puerta.",
  },
];

export const COVERAGE_ZONES: string[] = [
  "Usaquén y Cedritos",
  "Chapinero y Teusaquillo",
  "Suba y Colina Campestre",
  "Engativá y Normandía",
  "Fontibón y Modelia",
  "Kennedy y Castilla",
  "Chía y Cajicá",
  "Soacha y alrededores",
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Nos cuentas la falla",
    description:
      "Indicas el electrodoméstico, el síntoma y tu sector por WhatsApp o en el formulario rápido.",
  },
  {
    step: "02",
    title: "Visita técnica en tu domicilio",
    description:
      "Asignamos un técnico disponible en tu zona para revisar el equipo sin necesidad de trasladarlo.",
  },
  {
    step: "03",
    title: "Presupuesto exacto antes de reparar",
    description:
      "Recibes el diagnóstico claro y el valor total cerrado. Tú decides si autorizas la intervención.",
  },
  {
    step: "04",
    title: "Reparación, pruebas y garantía escrita",
    description:
      "Probamos el equipo funcionando frente a ti y te entregamos respaldo de garantía por escrito.",
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    question: "¿Son centro oficial de Whirlpool?",
    answer:
      "No. Somos un servicio técnico independiente especializado en diagnóstico, mantenimiento y reparación de electrodomésticos Whirlpool y otras marcas de línea blanca. Esto nos permite ofrecer tiempos de respuesta ágiles y atención directa en tu domicilio.",
  },
  {
    question: "¿Qué costo tiene la visita de diagnóstico?",
    answer:
      "La visita de diagnóstico tiene una tarifa técnica que te informamos con total transparencia antes de agendar. Si apruebas la cotización de reparación, el valor de la visita se abona al costo total del servicio.",
  },
  {
    question: "¿Los trabajos incluyen garantía?",
    answer:
      "Sí. Todas nuestras reparaciones y repuestos instalados cuentan con garantía por escrito sobre el trabajo realizado, además de pruebas de funcionamiento en tu presencia antes de finalizar la visita.",
  },
  {
    question: "¿Pueden atender mi electrodoméstico el mismo día?",
    answer:
      "Contamos con técnicos móviles distribuidos por sectores para atender solicitudes el mismo día según disponibilidad de ruta, priorizando casos urgentes como neveras que no enfrían o fugas activas de agua.",
  },
  {
    question: "¿Debo llevar mi lavadora o nevera a un taller?",
    answer:
      "En la gran mayoría de los casos no. Más del 90% de los diagnósticos y reparaciones se realizan directamente en tu hogar, evitando traslados riesgosos y demoras innecesarias.",
  },
  {
    question: "¿Qué marcas atienden además de Whirlpool?",
    answer:
      "Aunque tenemos amplia experiencia técnica en equipos Whirlpool, también diagnosticamos y reparamos lavadoras, neveras y secadoras de las principales marcas residenciales de línea blanca.",
  },
];
