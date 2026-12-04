"use client";

import { useState } from "react";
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
  TrendingUp,
  Wrench,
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
      "Electrodomestico",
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
      <div className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-5 py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950 text-amber-400">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-blue-950">
                Panel de Estadísticas
              </h1>
              <p className="text-xs text-slate-500">
                Acceso privado · {businessName}
              </p>
            </div>
          </div>

          {!adminConfigured ? (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              El acceso al panel se encuentra deshabilitado temporalmente.
              Contacta al soporte técnico para activarlo.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-slate-800"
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
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/15 focus:outline-none"
                />
              </div>

              {authError ? (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {authError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-blue-900 disabled:opacity-60"
              >
                <ShieldCheck
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                />
                {loading ? "Validando..." : "Ingresar al panel"}
              </button>
            </form>
          )}

          <p className="mt-5 border-t border-slate-100 pt-4 text-center text-[11px] text-slate-400">
            Área exclusiva para administración del sitio.
          </p>
        </div>
      </div>
    );
  }

  const stats = data || {
    updatedAt: new Date().toISOString(),
    totals: { pageviews: 0, quotes: 0, whatsappClicks: 0, phoneClicks: 0 },
    devices: { mobile: 0, desktop: 0 },
    sources: {},
    appliances: {},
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

  const appliancesList = topEntries(stats.appliances, 5);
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
    <div className="min-h-screen bg-slate-50 px-5 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* TOP BAR */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-950 px-3 py-1 text-[11px] font-bold text-amber-400">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                Resumen Comercial
              </span>
              {isDemoMode ? (
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                  Entorno de prueba
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  En vivo
                </span>
              )}
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-blue-950">
              Solicitudes y Rendimiento SEO
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-50 disabled:opacity-60"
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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Exportar CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Salir
            </button>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Visitas a la página</span>
              <Globe className="h-4 w-4 text-blue-950" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-blue-950">
              {stats.totals.pageviews}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Sesiones registradas en el sitio
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Solicitudes en formulario</span>
              <Wrench className="h-4 w-4 text-amber-600" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-blue-950">
              {stats.totals.quotes}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Cotizaciones con equipo, falla y barrio
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>WhatsApp y Llamadas</span>
              <MessageCircle
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-blue-950">
              {stats.totals.whatsappClicks + stats.totals.phoneClicks}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              {stats.totals.whatsappClicks} WhatsApp · {stats.totals.phoneClicks}{" "}
              llamadas directas
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Tasa de contacto</span>
              <TrendingUp
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-emerald-700">
              {conversionRate}%
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Interacciones comerciales sobre visitas
            </p>
          </div>
        </div>

        {/* 7-DAY TREND + SEO HEALTH */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-blue-950">
                  Actividad últimos 7 días
                </h2>
                <p className="text-xs text-slate-500">
                  Comparativa diaria de visitas frente a contactos
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 text-blue-950">
                  <span className="h-2.5 w-2.5 rounded-xs bg-blue-950" />
                  Visitas
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" />
                  Contactos
                </span>
              </div>
            </div>

            <div className="mt-6 grid h-48 grid-cols-7 items-end gap-2 border-b border-slate-100 pb-2">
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
                        style={{ height: `${day.pageviews > 0 ? pvHeight : 3}%` }}
                        className="w-3.5 rounded-t-md bg-blue-950 transition-all sm:w-4"
                      />
                      <div
                        title={`${day.contacts} contactos`}
                        style={{ height: `${day.contacts > 0 ? ctHeight : 3}%` }}
                        className="w-3.5 rounded-t-md bg-emerald-500 transition-all sm:w-4"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 capitalize">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Smartphone className="h-4 w-4 text-amber-600" />
                  Móvil: <strong>{mobilePct}%</strong> ({stats.devices.mobile})
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Monitor className="h-4 w-4 text-blue-950" />
                  Escritorio: <strong>{desktopPct}%</strong> (
                  {stats.devices.desktop})
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Phone className="h-3.5 w-3.5" />
                Llamadas totales: {stats.totals.phoneClicks}
              </span>
            </div>
          </div>

          {/* SEO HEALTH CHECKLIST */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-5">
            <h2 className="text-base font-extrabold text-blue-950">
              Salud SEO del Sitio
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Estado actual de posicionamiento y optimización
            </p>

            <ul className="mt-4 space-y-2.5">
              {seoChecklist.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 text-xs font-medium text-slate-700"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      item.ok ? "text-emerald-600" : "text-amber-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-[11px] font-bold">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-50"
              >
                Ver página principal
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="/opengraph-image"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-50"
              >
                Vista previa WhatsApp
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* BREAKDOWNS: APPLIANCES, NEIGHBORHOODS, SEO SOURCES */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-blue-950">
              <Wrench className="h-4 w-4 text-amber-600" />
              Equipos más solicitados
            </h3>
            {appliancesList.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500">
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
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span>{name}</span>
                        <span>
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-blue-950"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-blue-950">
              <MapPin className="h-4 w-4 text-amber-600" />
              Barrios con mayor demanda
            </h3>
            {neighborhoodsList.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500">
                Aún no hay zonas registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {neighborhoodsList.map(([zone, count]) => (
                  <li
                    key={zone}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <span className="truncate">{zone}</span>
                    <span className="rounded-full bg-blue-950 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-blue-950">
              <Globe className="h-4 w-4 text-amber-600" />
              Canales de llegada
            </h3>
            {sourcesList.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500">
                Aún no hay visitas registradas.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {sourcesList.map(([src, count]) => (
                  <li
                    key={src}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <span className="truncate">{src}</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* RECENT QUOTES TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-extrabold text-blue-950">
                Solicitudes recientes ({stats.recentQuotes.length})
              </h2>
              <p className="text-xs text-slate-500">
                Historial de las últimas cotizaciones enviadas desde la página
              </p>
            </div>
          </div>

          {stats.recentQuotes.length === 0 ? (
            <div className="px-6 py-10 text-center text-xs text-slate-500">
              Todavía no se ha registrado ninguna solicitud. Cuando un visitante
              envíe una cotización desde la página, aparecerá aquí
              automáticamente.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 bg-slate-50 text-[11px] font-extrabold text-slate-600 uppercase">
                  <tr>
                    <th className="px-5 py-3">Fecha</th>
                    <th className="px-5 py-3">Equipo</th>
                    <th className="px-5 py-3">Falla reportada</th>
                    <th className="px-5 py-3">Barrio / Zona</th>
                    <th className="px-5 py-3">Prioridad</th>
                    <th className="px-5 py-3">Canal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentQuotes.slice(0, 50).map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 whitespace-nowrap text-slate-500">
                        {new Date(q.timestamp).toLocaleString("es-CO", {
                          timeZone: "America/Bogota",
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </td>
                      <td className="px-5 py-3 font-bold text-blue-950">
                        {q.appliance}
                      </td>
                      <td className="max-w-xs px-5 py-3 text-slate-700">
                        {q.issue}
                      </td>
                      <td className="px-5 py-3 font-semibold text-slate-700">
                        {q.neighborhood}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            q.urgency === "Hoy mismo"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {q.urgency}
                        </span>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-slate-500">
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
