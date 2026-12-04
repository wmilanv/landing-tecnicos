import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  createSessionToken,
  getClientKey,
  isAdminConfigured,
  isSameOriginRequest,
  shouldUseSecureCookie,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origen no permitido" }, { status: 403 });
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error: "El acceso al panel no está disponible en este momento.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Strict brute-force protection: max 5 attempts per 15 minutes per IP
  const clientKey = `admin-login:${getClientKey(request)}`;
  const rate = checkRateLimit(clientKey, 5, 15 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Demasiados intentos fallidos. Intenta de nuevo en ${Math.ceil(
          rate.retryAfterSec / 60
        )} min.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    if (typeof body.password === "string") {
      password = body.password.slice(0, 256);
    }
  } catch {
    return NextResponse.json(
      { error: "Solicitud inválida" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!verifyAdminPassword(password)) {
    return NextResponse.json(
      { error: "Clave incorrecta" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "No fue posible crear la sesión" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store, private" } }
  );

  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "strict",
    secure: shouldUseSecureCookie(request),
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return response;
}
