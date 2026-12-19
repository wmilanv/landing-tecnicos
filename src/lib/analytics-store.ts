import { promises as fs } from "fs";
import path from "path";

export type TrackEventType =
  | "pageview"
  | "quote_submit"
  | "whatsapp_click"
  | "phone_click";

export interface QuoteLeadRecord {
  id: string;
  timestamp: string;
  appliance: string;
  brand?: string;
  issue: string;
  neighborhood: string;
  urgency: string;
  source: string;
  device: "mobile" | "desktop";
}

export interface DailyBucket {
  pageviews: number;
  quotes: number;
  whatsappClicks: number;
  phoneClicks: number;
}

export interface AnalyticsData {
  updatedAt: string;
  totals: {
    pageviews: number;
    quotes: number;
    whatsappClicks: number;
    phoneClicks: number;
  };
  devices: {
    mobile: number;
    desktop: number;
  };
  sources: Record<string, number>;
  appliances: Record<string, number>;
  brands: Record<string, number>;
  neighborhoods: Record<string, number>;
  daily: Record<string, DailyBucket>;
  recentQuotes: QuoteLeadRecord[];
}

export interface TrackPayload {
  type: TrackEventType;
  source: string;
  device: "mobile" | "desktop";
  appliance?: string;
  brand?: string;
  issue?: string;
  neighborhood?: string;
  urgency?: string;
}

const MAX_RECENT_QUOTES = 200;
const MAX_DAILY_KEYS = 45;
const REDIS_KEY = "landing_tecnicos:analytics:v1";

function getLocalStorePath(): string {
  // On Vercel serverless without Upstash Redis, /tmp is writable for live client demos.
  if (process.env.VERCEL === "1") {
    return path.join("/tmp", "landing-tecnicos-analytics.json");
  }
  // Locally, keep outside /public so it is never directly downloadable over HTTP.
  return path.join(process.cwd(), "data", "analytics.json");
}

function createEmptyAnalytics(): AnalyticsData {
  return {
    updatedAt: new Date().toISOString(),
    totals: {
      pageviews: 0,
      quotes: 0,
      whatsappClicks: 0,
      phoneClicks: 0,
    },
    devices: {
      mobile: 0,
      desktop: 0,
    },
    sources: {},
    appliances: {},
    brands: {},
    neighborhoods: {},
    daily: {},
    recentQuotes: [],
  };
}

export function getStorageMode(): "upstash-redis" | "vercel-tmp" | "local-json" {
  if (
    process.env.UPSTASH_REDIS_REST_URL?.trim() &&
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  ) {
    return "upstash-redis";
  }
  if (process.env.VERCEL === "1") {
    return "vercel-tmp";
  }
  return "local-json";
}

async function readFromUpstash(): Promise<AnalyticsData> {
  const url = process.env.UPSTASH_REDIS_REST_URL!.replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;

  const response = await fetch(`${url}/get/${encodeURIComponent(REDIS_KEY)}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return createEmptyAnalytics();
  }

  const json = (await response.json()) as { result?: string | null };
  if (!json.result) {
    return createEmptyAnalytics();
  }

  try {
    return mergeWithDefaults(JSON.parse(json.result));
  } catch {
    return createEmptyAnalytics();
  }
}

async function writeToUpstash(data: AnalyticsData): Promise<void> {
  const url = process.env.UPSTASH_REDIS_REST_URL!.replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;

  await fetch(`${url}/set/${encodeURIComponent(REDIS_KEY)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(data)),
    cache: "no-store",
  });
}

async function readFromLocalJson(): Promise<AnalyticsData> {
  const filePath = getLocalStorePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return createEmptyAnalytics();
  }
}

async function writeToLocalJson(data: AnalyticsData): Promise<void> {
  const filePath = getLocalStorePath();
  const dir = path.dirname(filePath);
  try {
    await fs.mkdir(dir, { recursive: true });
    const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmpPath, filePath);
  } catch {
    // On read-only serverless filesystems without Upstash configured, fail gracefully without crashing user flows.
  }
}

function mergeWithDefaults(parsed: unknown): AnalyticsData {
  const base = createEmptyAnalytics();
  if (!parsed || typeof parsed !== "object") return base;
  const obj = parsed as Partial<AnalyticsData>;
  return {
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : base.updatedAt,
    totals: {
      pageviews: Number(obj.totals?.pageviews || 0),
      quotes: Number(obj.totals?.quotes || 0),
      whatsappClicks: Number(obj.totals?.whatsappClicks || 0),
      phoneClicks: Number(obj.totals?.phoneClicks || 0),
    },
    devices: {
      mobile: Number(obj.devices?.mobile || 0),
      desktop: Number(obj.devices?.desktop || 0),
    },
    sources: obj.sources && typeof obj.sources === "object" ? obj.sources : {},
    appliances:
      obj.appliances && typeof obj.appliances === "object" ? obj.appliances : {},
    brands: obj.brands && typeof obj.brands === "object" ? obj.brands : {},
    neighborhoods:
      obj.neighborhoods && typeof obj.neighborhoods === "object"
        ? obj.neighborhoods
        : {},
    daily: obj.daily && typeof obj.daily === "object" ? obj.daily : {},
    recentQuotes: Array.isArray(obj.recentQuotes)
      ? obj.recentQuotes.slice(0, MAX_RECENT_QUOTES)
      : [],
  };
}

function getBogotaDateKey(date: Date): string {
  // Format YYYY-MM-DD in America/Bogota timezone
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function incrementCounter(
  map: Record<string, number>,
  key: string,
  maxKeys = 60
): void {
  const normalized = key.trim();
  if (!normalized) return;
  if (!(normalized in map) && Object.keys(map).length >= maxKeys) {
    map["Otros"] = (map["Otros"] || 0) + 1;
    return;
  }
  map[normalized] = (map[normalized] || 0) + 1;
}

export async function readAnalytics(): Promise<AnalyticsData> {
  if (getStorageMode() === "upstash-redis") {
    return readFromUpstash();
  }
  return readFromLocalJson();
}

export async function recordEvent(payload: TrackPayload): Promise<void> {
  const data = await readAnalytics();
  const now = new Date();
  const dayKey = getBogotaDateKey(now);

  if (!data.daily[dayKey]) {
    data.daily[dayKey] = {
      pageviews: 0,
      quotes: 0,
      whatsappClicks: 0,
      phoneClicks: 0,
    };
  }

  const bucket = data.daily[dayKey];

  if (payload.type === "pageview") {
    data.totals.pageviews += 1;
    bucket.pageviews += 1;
    data.devices[payload.device] += 1;
    incrementCounter(data.sources, payload.source);
  } else if (payload.type === "whatsapp_click") {
    data.totals.whatsappClicks += 1;
    bucket.whatsappClicks += 1;
  } else if (payload.type === "phone_click") {
    data.totals.phoneClicks += 1;
    bucket.phoneClicks += 1;
  } else if (payload.type === "quote_submit") {
    data.totals.quotes += 1;
    bucket.quotes += 1;

    const appliance = payload.appliance || "Reparación de lavadora";
    const brand = payload.brand || "Otra marca";
    const issue = payload.issue || "Revisión general";
    const neighborhood = payload.neighborhood || "Por confirmar";
    const urgency = payload.urgency || "Hoy mismo";

    incrementCounter(data.appliances, appliance, 20);
    incrementCounter(data.brands, brand, 20);
    incrementCounter(data.neighborhoods, neighborhood, 50);

    data.recentQuotes.unshift({
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: now.toISOString(),
      appliance,
      brand,
      issue,
      neighborhood,
      urgency,
      source: payload.source,
      device: payload.device,
    });

    if (data.recentQuotes.length > MAX_RECENT_QUOTES) {
      data.recentQuotes = data.recentQuotes.slice(0, MAX_RECENT_QUOTES);
    }
  }

  // Keep daily map bounded to avoid unbounded file growth
  const sortedDays = Object.keys(data.daily).sort();
  if (sortedDays.length > MAX_DAILY_KEYS) {
    for (const oldDay of sortedDays.slice(0, sortedDays.length - MAX_DAILY_KEYS)) {
      delete data.daily[oldDay];
    }
  }

  data.updatedAt = now.toISOString();

  if (getStorageMode() === "upstash-redis") {
    await writeToUpstash(data);
  } else {
    await writeToLocalJson(data);
  }
}
