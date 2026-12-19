"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tag,
  TrendingUp,
  WashingMachine,
} from "lucide-react";
import type { AnalyticsData } from "@/lib/analytics-store";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  initialData: AnalyticsData | null;
  siteUrl: string;
  isDemoMode: boolean;
  businessName: string;
}

function escapeCsvCell(value: string): string {
  // Neutralize leading spreadsheet formula characters
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function getLast7Days(daily: AnalyticsData["daily"]) {
  const days: {
    key: string;
    label: string;
    pageviews: number;
    contacts: number;
  }[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Bogota",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);
    const label = new Intl.DateTimeFormat("es-CO", {
      timeZone: "America/Bogota",
      weekday: "short",
      day: "2-digit",
    }).format(d);
    const bucket = daily[key];
    days.push({
      key,
      label,
      pageviews: bucket?.pageviews || 0,
      contacts:
        (bucket?.quotes || 0) +
        (bucket?.whatsappClicks || 0) +
        (bucket?.phoneClicks || 0),
    });
  }

  return days;
}

function topEntries(map: Record<string, number>, limit = 6) {
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

export default function AdminDashboard({
  initialAuthenticated,
  adminConfigured,
  initialData,
  siteUrl,
  isDemoMode,
  businessName,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<AnalyticsData | null>(initialData);

  const fetchStats = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/stats", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        setData(null);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as { data: AnalyticsData };
        setData(json.data);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setAuthError(json.error || "No fue posible iniciar sesión");
        return;
      }

      setPassword("");
      setAuthenticated(true);
      await fetchStats();
    } catch {
      setAuthError("Error de conexión al validar el acceso");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  const handleExportCsv = () => {
    if (!data) return;
    const headers = [
      "Fecha",
      "Servicio",
      "Marca",
      "Falla",
      "Barrio",
      "Prioridad",
      "Canal",
      "Dispositivo",
    ];
    const rows = data.recentQuotes.map((q) => [
      new Date(q.timestamp).toLocaleString("es-CO", {
        timeZone: "America/Bogota",
      }),
      q.appliance,
      q.brand || "Por confirmar",
      q.issue,
      q.neighborhood,
      q.urgency,
      q.source,
      q.device === "mobile" ? "Móvil" : "Escritorio",
    ]);

    const csv = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((r) => r.map(escapeCsvCell).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `solicitudes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#041d3a] via-[#0a417c] to-[#0f6fb8] px-5 py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#6cd6ee]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/15 blur-3xl"
        />

        <div className="relative w-full max-w-md rounded-[26px] border border-white/60 bg-white p-7 shadow-2xl shadow-[#041428]/45 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/images/logo-punto-tecnico-sm.webp"
              alt={`Logo ${businessName}`}
              width={96}
              height={96}
              unoptimized
              priority
              className="h-24 w-24 object-contain drop-shadow-md"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#c6d8e8] bg-[#e6f2fa] px-3 py-1 text-[11px] font-bold text-[#0b4f9e]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Acceso privado
            </span>
            <h1 className="font-display mt-3 text-xl font-extrabold tracking-tight text-[#0b1f30]">
              Panel de Estadísticas
            </h1>
            <p className="mt-1 text-xs text-[#5a738a]">{businessName}</p>
          </div>

          {!adminConfigured ? (
            <div className="mt-6 rounded-2xl border border-[#c6d8e8] bg-[#e6f2fa] p-4 text-xs leading-relaxed text-[#0b4f9e]">
              El acceso al panel se encuentra deshabilitado temporalmente.
              Contacta al soporte técnico para activarlo.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-[11px] font-bold tracking-wider text-[#5a738a] uppercase"
                >
                  Contraseña de administrador
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu clave de acceso"
                  className="mt-1.5 w-full rounded-[14px] border-[1.5px] border-transparent bg-[#eef5fb] px-4 py-3 text-sm text-[#0b1f30] placeholder:text-[#5a738a]/65 transition focus:border-[#0b4f9e] focus:bg-white focus:ring-4 focus:ring-[#0b4f9e]/12 focus:outline-none"
                />
              </div>

              {authError ? (
                <p
                  role="alert"
                  className="rounded-[14px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {authError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="font-display flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#1764bd] via-[#0b4f9e] to-[#083d7d] px-6 text-sm font-bold text-white shadow-lg shadow-[#0b4f9e]/35 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
              >
                <ShieldCheck
                  className="h-4 w-4 text-[#6cd6ee]"
                  aria-hidden="true"
                />
                {loading ? "Validando..." : "Ingresar al panel"}
              </button>
            </form>
          )}

          <p className="mt-6 border-t border-[#dde8f2] pt-4 text-center text-[11px] text-[#5a738a]">
            Área exclusiva para administración de {businessName}.
          </p>
        </div>
      </div>
    );
  }

  const stats: AnalyticsData = data || {
    updatedAt: new Date().toISOString(),
    totals: { pageviews: 0, quotes: 0, whatsappClicks: 0, phoneClicks: 0 },
    devices: { mobile: 0, desktop: 0 },
    sources: {},
    appliances: {},
    brands: {},
    neighborhoods: {},
    daily: {},
    recentQuotes: [],
  };

  const totalContacts =
    stats.totals.quotes + stats.totals.whatsappClicks + stats.totals.phoneClicks;
  const conversionRate =
    stats.totals.pageviews > 0
      ? ((totalContacts / stats.totals.pageviews) * 100).toFixed(1)
      : "0.0";

  const totalDevices = stats.devices.mobile + stats.devices.desktop;
  const mobilePct =
    totalDevices > 0
      ? Math.round((stats.devices.mobile / totalDevices) * 100)
      : 0;
  const desktopPct = totalDevices > 0 ? 100 - mobilePct : 0;

  const last7Days = getLast7Days(stats.daily);
  const maxDayVal = Math.max(
    1,
    ...last7Days.map((d) => Math.max(d.pageviews, d.contacts))
  );

  const appliancesList = topEntries(stats.appliances, 6);
  const brandsList = topEntries(stats.brands || {}, 6);
  const neighborhoodsList = topEntries(stats.neighborhoods, 6);
  const sourcesList = topEntries(stats.sources, 6);
  const isHttpsDomain =
    siteUrl.startsWith("https://") && !siteUrl.includes("localhost");

  const seoChecklist = [
    { label: "Velocidad optimizada para carga rápida en móviles", ok: true },
    { label: "Información estructurada de negocio local para Google", ok: true },
    { label: "Preguntas frecuentes optimizadas para buscadores", ok: true },
    { label: "Vista previa profesional al compartir en WhatsApp", ok: true },
    { label: "Seguridad web y conexión cifrada habilitadas", ok: true },
    {
      label: isDemoMode
        ? "Modo vista previa activo (oculto a Google hasta publicar dominio final)"
        : isHttpsDomain
          ? "Sitio listo para indexación en Google con dominio seguro"
          : "Pendiente conectar dominio definitivo con HTTPS",
      ok: !isDemoMode && isHttpsDomain,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2f8fd] text-[#0b1f30]">
      {/* TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#dde8f2] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-punto-tecnico-sm.webp"
              alt={`Logo ${businessName}`}
              width={54}
              height={54}
              unoptimized
              className="h-[54px] w-[54px] shrink-0 object-contain drop-shadow-xs"
            />
            <div>
              <span className="font-display block text-base leading-tight font-extrabold tracking-tight text-[#0b1f30]">
                PUNTO <span className="text-[#0b4f9e]">TÉCNICO</span>
              </span>
              <span className="block text-[11px] font-medium text-[#5a738a]">
                Panel de solicitudes y SEO
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#c6d8e8] bg-white px-4 py-2 text-xs font-bold text-[#0b4f9e] transition hover:border-[#0b4f9e] hover:bg-[#e6f2fa] sm:inline-flex"
            >
              Ver sitio
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#dde8f2] bg-white px-4 py-2 text-xs font-bold text-[#5a738a] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-7 px-5 py-8 sm:px-6 sm:py-10">
        {/* HERO SUMMARY BANNER */}
        <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#041d3a] via-[#0a417c] to-[#0f6fb8] p-6 text-white shadow-xl shadow-[#062c5e]/20 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#6cd6ee]/20 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                  <BarChart3
                    className="h-3.5 w-3.5 text-[#6cd6ee]"
                    aria-hidden="true"
                  />
                  Resumen Comercial
                </span>
                {isDemoMode ? (
                  <span className="inline-flex items-center rounded-full border border-[#6cd6ee]/40 bg-[#6cd6ee]/15 px-3 py-1 text-[11px] font-bold text-[#a9edff]">
                    Versión de prueba
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25d366]/40 bg-[#25d366]/20 px-3 py-1 text-[11px] font-bold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25d366]" />
                    En vivo
                  </span>
                )}
              </div>
              <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Solicitudes y Rendimiento SEO
              </h1>
              <p className="mt-1 text-xs text-white/75">
                Última actualización:{" "}
                {new Date(stats.updatedAt).toLocaleString("es-CO", {
                  timeZone: "America/Bogota",
                })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={fetchStats}
                disabled={refreshing}
                className="font-display inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/35 bg-white/12 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/22 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                Actualizar
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={stats.recentQuotes.length === 0}
                className="font-display inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0b4f9e] shadow-md transition hover:-translate-y-0.5 hover:bg-[#f2f8fd] disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Exportar CSV
              </button>
            </div>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5a738a]">
                Visitas a la página
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e6f2fa] text-[#0b4f9e]">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-display mt-3 text-3xl font-extrabold text-[#0b1f30]">
              {stats.totals.pageviews}
            </p>
            <p className="mt-1 text-[11px] text-[#5a738a]">
              Sesiones registradas en el sitio
            </p>
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5a738a]">
                Solicitudes en formulario
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e6f2fa] text-[#0b4f9e]">
                <WashingMachine className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-display mt-3 text-3xl font-extrabold text-[#0b1f30]">
              {stats.totals.quotes}
            </p>
            <p className="mt-1 text-[11px] text-[#5a738a]">
              Cotizaciones con marca, falla y zona
            </p>
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5a738a]">
                WhatsApp y Llamadas
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e7f8ef] text-[#0e8a5f]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-display mt-3 text-3xl font-extrabold text-[#0b1f30]">
              {stats.totals.whatsappClicks + stats.totals.phoneClicks}
            </p>
            <p className="mt-1 text-[11px] text-[#5a738a]">
              {stats.totals.whatsappClicks} WhatsApp · {stats.totals.phoneClicks}{" "}
              llamadas directas
            </p>
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5a738a]">
                Tasa de contacto
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e7f8ef] text-[#0e8a5f]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-display mt-3 text-3xl font-extrabold text-[#0e8a5f]">
              {conversionRate}%
            </p>
            <p className="mt-1 text-[11px] text-[#5a738a]">
              Interacciones comerciales sobre visitas
            </p>
          </div>
        </div>

        {/* 7-DAY TREND + SEO HEALTH */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-extrabold text-[#0b1f30]">
                  Actividad últimos 7 días
                </h2>
                <p className="text-xs text-[#5a738a]">
                  Comparativa diaria de visitas frente a contactos
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#0b4f9e]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#0b4f9e]" />
                  Visitas
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0e8a5f]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#25d366]" />
                  Contactos
                </span>
              </div>
            </div>

            <div className="mt-6 grid h-48 grid-cols-7 items-end gap-2 border-b border-[#eef5fb] pb-2">
              {last7Days.map((day) => {
                const pvHeight = Math.max(
                  4,
                  Math.round((day.pageviews / maxDayVal) * 100)
                );
                const ctHeight = Math.max(
                  4,
                  Math.round((day.contacts / maxDayVal) * 100)
                );
                return (
                  <div
                    key={day.key}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <div className="flex h-36 w-full items-end justify-center gap-1">
                      <div
                        title={`${day.pageviews} visitas`}
                        style={{
                          height: `${day.pageviews > 0 ? pvHeight : 3}%`,
                        }}
                        className="w-3.5 rounded-t-md bg-gradient-to-t from-[#083d7d] to-[#149fc9] transition-all sm:w-4"
                      />
                      <div
                        title={`${day.contacts} contactos`}
                        style={{
                          height: `${day.contacts > 0 ? ctHeight : 3}%`,
                        }}
                        className="w-3.5 rounded-t-md bg-[#25d366] transition-all sm:w-4"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#5a738a] capitalize">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5a738a]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Smartphone className="h-4 w-4 text-[#149fc9]" />
                  Móvil:{" "}
                  <strong className="text-[#0b1f30]">{mobilePct}%</strong> (
                  {stats.devices.mobile})
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Monitor className="h-4 w-4 text-[#0b4f9e]" />
                  Escritorio:{" "}
                  <strong className="text-[#0b1f30]">{desktopPct}%</strong> (
                  {stats.devices.desktop})
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                <Phone className="h-3.5 w-3.5 text-[#0b4f9e]" />
                Llamadas totales: {stats.totals.phoneClicks}
              </span>
            </div>
          </div>

          {/* SEO HEALTH CHECKLIST */}
          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="font-display text-base font-extrabold text-[#0b1f30]">
              Salud SEO del Sitio
            </h2>
            <p className="mt-0.5 text-xs text-[#5a738a]">
              Estado actual de posicionamiento y optimización
            </p>

            <ul className="mt-4 space-y-2.5">
              {seoChecklist.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 text-xs font-medium text-[#0b1f30]/85"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      item.ok ? "text-[#0e8a5f]" : "text-[#149fc9]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#eef5fb] pt-4 text-[11px] font-bold">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#c6d8e8] px-3.5 py-1.5 text-[#0b4f9e] transition hover:bg-[#e6f2fa]"
              >
                Ver página principal
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="/opengraph-image"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#c6d8e8] px-3.5 py-1.5 text-[#0b4f9e] transition hover:bg-[#e6f2fa]"
              >
                Vista previa WhatsApp
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* BREAKDOWNS: SERVICES, BRANDS, NEIGHBORHOODS, SOURCES */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-[#0b1f30]">
              <WashingMachine className="h-4 w-4 text-[#0b4f9e]" />
              Servicios solicitados
            </h3>
            {appliancesList.length === 0 ? (
              <p className="mt-4 text-xs text-[#5a738a]">
                Aún no hay solicitudes registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {appliancesList.map(([name, count]) => {
                  const pct = Math.round(
                    (count / Math.max(1, stats.totals.quotes)) * 100
                  );
                  return (
                    <li key={name} className="space-y-1">
                      <div className="flex justify-between gap-2 text-xs font-semibold text-[#0b1f30]">
                        <span className="truncate">{name}</span>
                        <span className="shrink-0 text-[#5a738a]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#eef5fb]">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#0b4f9e] to-[#149fc9]"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-[#0b1f30]">
              <Tag className="h-4 w-4 text-[#149fc9]" />
              Marcas más consultadas
            </h3>
            {brandsList.length === 0 ? (
              <p className="mt-4 text-xs text-[#5a738a]">
                Aún no hay marcas registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {brandsList.map(([brand, count]) => (
                  <li
                    key={brand}
                    className="flex items-center justify-between rounded-xl bg-[#f2f8fd] px-3 py-2 text-xs font-semibold text-[#0b1f30]"
                  >
                    <span className="truncate">{brand}</span>
                    <span className="rounded-full bg-[#0b4f9e] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-[#0b1f30]">
              <MapPin className="h-4 w-4 text-[#0b4f9e]" />
              Barrios / zonas
            </h3>
            {neighborhoodsList.length === 0 ? (
              <p className="mt-4 text-xs text-[#5a738a]">
                Aún no hay zonas registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {neighborhoodsList.map(([zone, count]) => (
                  <li
                    key={zone}
                    className="flex items-center justify-between rounded-xl bg-[#f2f8fd] px-3 py-2 text-xs font-semibold text-[#0b1f30]"
                  >
                    <span className="truncate">{zone}</span>
                    <span className="rounded-full bg-[#e6f2fa] px-2.5 py-0.5 text-[11px] font-bold text-[#0b4f9e]">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-[22px] border border-[#dde8f2] bg-white p-5 shadow-xs">
            <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-[#0b1f30]">
              <Globe className="h-4 w-4 text-[#0e8a5f]" />
              Canales de llegada
            </h3>
            {sourcesList.length === 0 ? (
              <p className="mt-4 text-xs text-[#5a738a]">
                Aún no hay visitas registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {sourcesList.map(([src, count]) => (
                  <li
                    key={src}
                    className="flex items-center justify-between rounded-xl bg-[#f2f8fd] px-3 py-2 text-xs font-semibold text-[#0b1f30]"
                  >
                    <span className="truncate">{src}</span>
                    <span className="rounded-full bg-[#e7f8ef] px-2.5 py-0.5 text-[11px] font-bold text-[#0e8a5f]">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* RECENT QUOTES TABLE */}
        <div className="overflow-hidden rounded-[22px] border border-[#dde8f2] bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-[#eef5fb] px-6 py-4">
            <div>
              <h2 className="font-display text-base font-extrabold text-[#0b1f30]">
                Solicitudes recientes ({stats.recentQuotes.length})
              </h2>
              <p className="text-xs text-[#5a738a]">
                Historial de las últimas cotizaciones enviadas desde la página
              </p>
            </div>
          </div>

          {stats.recentQuotes.length === 0 ? (
            <div className="px-6 py-12 text-center text-xs text-[#5a738a]">
              Todavía no se ha registrado ninguna solicitud. Cuando un visitante
              envíe el formulario desde la página, aparecerá aquí
              automáticamente.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#eef5fb] bg-[#f2f8fd] text-[11px] font-extrabold text-[#5a738a] uppercase">
                  <tr>
                    <th className="px-5 py-3">Fecha</th>
                    <th className="px-5 py-3">Servicio</th>
                    <th className="px-5 py-3">Marca</th>
                    <th className="px-5 py-3">Falla reportada</th>
                    <th className="px-5 py-3">Barrio / Zona</th>
                    <th className="px-5 py-3">Canal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef5fb]">
                  {stats.recentQuotes.slice(0, 50).map((q) => (
                    <tr key={q.id} className="hover:bg-[#f2f8fd]/60">
                      <td className="px-5 py-3 whitespace-nowrap text-[#5a738a]">
                        {new Date(q.timestamp).toLocaleString("es-CO", {
                          timeZone: "America/Bogota",
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </td>
                      <td className="px-5 py-3 font-bold text-[#0b4f9e]">
                        {q.appliance}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <span className="rounded-full bg-[#e6f2fa] px-2.5 py-0.5 text-[11px] font-bold text-[#0b4f9e]">
                          {q.brand || "—"}
                        </span>
                      </td>
                      <td className="max-w-xs px-5 py-3 text-[#0b1f30]">
                        {q.issue}
                      </td>
                      <td className="px-5 py-3 font-semibold text-[#0b1f30]">
                        {q.neighborhood}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-[#5a738a]">
                        {q.source}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
