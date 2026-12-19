"use client";

import type { TrackEventType } from "./analytics-store";

export function detectTrafficSource(): string {
  if (typeof window === "undefined") return "Directo";

  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source")?.trim();
  const utmMedium = params.get("utm_medium")?.trim();
  if (utmSource) {
    return utmMedium ? `${utmSource} (${utmMedium})` : utmSource;
  }

  const referrer = document.referrer;
  if (!referrer) return "Directo";

  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host === window.location.hostname.toLowerCase()) return "Directo";
    if (host.includes("google.")) return "Google Orgánico";
    if (host.includes("bing.")) return "Bing Orgánico";
    if (host.includes("facebook.") || host.includes("fb.")) return "Facebook";
    if (host.includes("instagram.")) return "Instagram";
    if (host.includes("tiktok.")) return "TikTok";
    if (host.includes("whatsapp.") || host.includes("wa.me")) return "WhatsApp";
    return host.replace(/^www\./, "").slice(0, 40);
  } catch {
    return "Directo";
  }
}

export function detectDevice(): "mobile" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

export function sendTrackEvent(
  type: TrackEventType,
  extra?: {
    appliance?: string;
    brand?: string;
    issue?: string;
    neighborhood?: string;
    urgency?: string;
  }
): void {
  if (typeof window === "undefined") return;

  const payload = JSON.stringify({
    type,
    source: detectTrafficSource(),
    device: detectDevice(),
    ...extra,
  });

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) {
        return;
      }
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    });
  } catch {
    // Never interrupt user UX if analytics fails
  }
}
