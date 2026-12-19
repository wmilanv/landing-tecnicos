export interface ServiceItem {
  id: string;
  index: string;
  featured?: boolean;
  badge?: string;
  icon: "washer" | "droplets" | "wrench" | "wind" | "banknote" | "truck";
  title: string;
  description: string;
  tags?: string[];
  whatsappMessage: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  cityTag: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export type BrandId =
  | "samsung"
  | "lg"
  | "mabe"
  | "haceb"
  | "electrolux"
  | "daewoo"
  | "bosch"
  | "whirlpool";

export interface BrandItem {
  id: BrandId;
  name: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  quote: string;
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
  process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "Punto Técnico";
const rawCity =
  process.env.NEXT_PUBLIC_CITY?.trim() || "Bogotá y municipios cercanos";
const rawWhatsapp = sanitizeDigits(
  process.env.NEXT_PUBLIC_WHATSAPP || "573144572579",
  "573144572579"
);
const rawPhoneDisplay =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "314 457 2579";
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
  scheduleDisplay: "Lunes a sábado",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const defaultWhatsAppUrl = buildWhatsAppUrl(
  "Hola Punto Técnico, necesito servicio para mi lavadora."
);

export const BRANDS: BrandItem[] = [
  { id: "samsung", name: "Samsung" },
  { id: "lg", name: "LG" },
  { id: "mabe", name: "Mabe" },
  { id: "haceb", name: "Haceb" },
  { id: "electrolux", name: "Electrolux" },
  { id: "daewoo", name: "Daewoo" },
  { id: "bosch", name: "Bosch" },
  { id: "whirlpool", name: "Whirlpool" },
];

export const FORM_SERVICES = [
  "Reparación de lavadora",
  "Mantenimiento preventivo",
  "Instalación de lavadora",
  "Reparación de secadora",
  "Comprar lavadora usada",
  "Lavadora reacondicionada",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "reparacion",
    index: "01",
    featured: true,
    badge: "Servicio principal",
    icon: "washer",
    title: "Reparación de lavadoras",
    description:
      "Fallas eléctricas, mecánicas y de electrónica. Todas las marcas y modelos, con diagnóstico a domicilio el mismo día.",
    tags: ["Todas las marcas", "Diagnóstico el mismo día", "Garantía escrita"],
    whatsappMessage: "Hola Punto Técnico, necesito reparar mi lavadora.",
  },
  {
    id: "mantenimiento",
    index: "02",
    icon: "droplets",
    title: "Mantenimiento preventivo",
    description:
      "Limpieza profunda de tambor, filtros y bomba para evitar fallas y malos olores.",
    whatsappMessage:
      "Hola Punto Técnico, quiero mantenimiento para mi lavadora.",
  },
  {
    id: "instalacion",
    index: "03",
    icon: "wrench",
    title: "Instalación y nivelación",
    description:
      "Instalación correcta, conexiones de agua y desagüe, y prueba de funcionamiento.",
    whatsappMessage: "Hola Punto Técnico, necesito instalar una lavadora.",
  },
  {
    id: "secadoras",
    index: "04",
    icon: "wind",
    title: "Reparación de secadoras",
    description:
      "Secadoras de carga frontal y superior. Diagnóstico y repuestos con garantía.",
    whatsappMessage: "Hola Punto Técnico, necesito reparar mi secadora.",
  },
  {
    id: "compra",
    index: "05",
    icon: "banknote",
    title: "Compramos tu lavadora",
    description:
      "Si ya no conviene repararla, la compramos o la recibimos como parte de pago.",
    whatsappMessage:
      "Hola Punto Técnico, quiero vender mi lavadora usada.",
  },
  {
    id: "reacondicionadas",
    index: "06",
    icon: "truck",
    title: "Reacondicionadas con garantía",
    description:
      "Lavadoras revisadas, probadas y entregadas a domicilio con garantía escrita.",
    whatsappMessage:
      "Hola Punto Técnico, me interesa una lavadora reacondicionada.",
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: "nevecones",
    title: "Mantenimiento de nevecones",
    cityTag: "Bogotá",
    subtitle: "Reparación de nevecones Bogotá",
    image: "/images/cat-nevecon.webp",
    imageAlt: "Nevecón side by side de dos puertas en una cocina",
    whatsappMessage:
      "Hola Punto Técnico, necesito servicio para mi nevecón en Bogotá.",
  },
  {
    id: "lavadoras-secadoras",
    title: "Lavadoras y secadoras",
    cityTag: "Bogotá",
    subtitle: "Reparación de lavadoras y secadoras Bogotá",
    image: "/images/cat-lavaseca.webp",
    imageAlt: "Torre de lavadora y secadora apiladas",
    whatsappMessage:
      "Hola Punto Técnico, necesito servicio para mi lavadora o secadora en Bogotá.",
  },
  {
    id: "neveras",
    title: "Mantenimiento de neveras",
    cityTag: "Bogotá",
    subtitle: "Reparación de neveras Bogotá",
    image: "/images/cat-nevera.webp",
    imageAlt: "Nevera vertical de dos puertas en una cocina",
    whatsappMessage:
      "Hola Punto Técnico, necesito servicio para mi nevera en Bogotá.",
  },
  {
    id: "estufas",
    title: "Mantenimiento de estufas",
    cityTag: "Bogotá",
    subtitle: "Reparación de estufas Bogotá",
    image: "/images/cat-estufa.webp",
    imageAlt: "Estufa con horno en una cocina",
    whatsappMessage:
      "Hola Punto Técnico, necesito servicio para mi estufa en Bogotá.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "1",
    title: "Contáctanos",
    description: "Escríbenos por WhatsApp o llámanos y cuéntanos la falla.",
  },
  {
    num: "2",
    title: "Agendamos",
    description: "Coordinamos el día y la hora de la visita a domicilio.",
  },
  {
    num: "3",
    title: "Diagnóstico",
    description: "Revisamos la lavadora y te explicamos la falla.",
  },
  {
    num: "4",
    title: "Presupuesto",
    description: "Apruebas el presupuesto antes de reparar. Sin sorpresas.",
  },
  {
    num: "5",
    title: "Garantía",
    description:
      "Entregamos tu lavadora funcionando y con garantía por escrito.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: "LM",
    name: "Luz M.",
    quote:
      "Excelente servicio. El técnico llegó puntual, diagnosticó la falla de mi lavadora y la dejó funcionando el mismo día.",
  },
  {
    initials: "CR",
    name: "Carlos R.",
    quote:
      "Muy profesionales. Respetaron el presupuesto inicial y la garantía se cumplió. Recomendados.",
  },
  {
    initials: "PG",
    name: "Paola G.",
    quote:
      "Me compraron una lavadora vieja que ya no funcionaba y me entregaron una reacondicionada con garantía. Todo muy rápido.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "¿Reparan todas las marcas?",
    answer:
      "Sí. Trabajamos con Samsung, LG, Mabe, Haceb, Electrolux, Daewoo, Bosch y Whirlpool, entre otras marcas.",
  },
  {
    question: "¿Dan garantía?",
    answer:
      "Sí. Las reparaciones se entregan con garantía por escrito para que tengas respaldo total.",
  },
  {
    question: "¿Cobran el diagnóstico?",
    answer:
      "El diagnóstico a domicilio tiene un costo que te confirmamos por WhatsApp antes de agendar. Si apruebas la reparación, se descuenta del presupuesto.",
  },
  {
    question: "¿Compran lavadoras dañadas?",
    answer:
      "Sí. Compramos lavadoras usadas, incluso si no encienden o tienen fallas mecánicas. Evaluamos el equipo y te damos un precio justo.",
  },
  {
    question: "¿Atienden mi zona?",
    answer:
      "Atendemos a domicilio en la ciudad y municipios cercanos. Confirma tu dirección por WhatsApp y te decimos de inmediato si llegamos.",
  },
];

export const COVERAGE_ZONES: string[] = [
  "Bogotá",
  "Usaquén y Cedritos",
  "Suba y Colina",
  "Chapinero y Teusaquillo",
  "Engativá y Fontibón",
  "Kennedy y Castilla",
  "Chía y Cajicá",
  "Soacha y municipios cercanos",
];
