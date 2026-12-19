import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientKey,
  isSameOriginRequest,
} from "@/lib/admin-auth";
import {
  recordEvent,
  type TrackEventType,
  type TrackPayload,
} from "@/lib/analytics-store";
import { sanitizeSingleLineInput } from "@/lib/site-config";

const ALLOWED_TYPES = new Set<TrackEventType>([
  "pageview",
  "quote_submit",
  "whatsapp_click",
  "phone_click",
]);

const ALLOWED_APPLIANCES = new Set([
  "Reparación de lavadora",
  "Mantenimiento preventivo",
  "Instalación de lavadora",
  "Reparación de secadora",
  "Comprar lavadora usada",
  "Lavadora reacondicionada",
  "Lavadora",
  "Nevera / Nevecón",
  "Secadora",
  "Torre de lavado",
]);

const ALLOWED_BRANDS = new Set([
  "Samsung",
  "LG",
  "Mabe",
  "Haceb",
  "Electrolux",
  "Daewoo",
  "Bosch",
  "Whirlpool",
  "Otra marca",
]);

const ALLOWED_URGENCIES = new Set(["Hoy mismo", "Programar visita"]);

const MAX_BODY_BYTES = 2048;

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const clientKey = `track:${getClientKey(request)}`;
  const rate = checkRateLimit(clientKey, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const rawType = typeof body.type === "string" ? body.type : "";
  if (!ALLOWED_TYPES.has(rawType as TrackEventType)) {
    return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
  }

  const device = body.device === "mobile" ? "mobile" : "desktop";
  const source =
    sanitizeSingleLineInput(
      typeof body.source === "string" ? body.source : "Directo",
      48
    ) || "Directo";

  const payload: TrackPayload = {
    type: rawType as TrackEventType,
    source,
    device,
  };

  if (rawType === "quote_submit") {
    const rawAppliance =
      typeof body.appliance === "string"
        ? body.appliance
        : "Reparación de lavadora";
    payload.appliance = ALLOWED_APPLIANCES.has(rawAppliance)
      ? rawAppliance
      : "Reparación de lavadora";

    const rawBrand =
      typeof body.brand === "string" ? body.brand : "Otra marca";
    payload.brand = ALLOWED_BRANDS.has(rawBrand) ? rawBrand : "Otra marca";

    const rawUrgency =
      typeof body.urgency === "string" ? body.urgency : "Hoy mismo";
    payload.urgency = ALLOWED_URGENCIES.has(rawUrgency)
      ? rawUrgency
      : "Hoy mismo";

    payload.issue =
      sanitizeSingleLineInput(
        typeof body.issue === "string" ? body.issue : "",
        180
      ) || "Revisión general";

    payload.neighborhood =
      sanitizeSingleLineInput(
        typeof body.neighborhood === "string" ? body.neighborhood : "",
        100
      ) || "Por confirmar";
  }

  await recordEvent(payload);

  // 204 No Content: 0 bytes response body for minimum Vercel bandwidth
  return new NextResponse(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
}
