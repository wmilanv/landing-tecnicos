"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { type ApplianceType } from "@/lib/site-config";
import { sendTrackEvent } from "@/lib/client-tracker";
import type { QuotePrefill } from "./QuoteModal";

const QuoteModal = dynamic(() => import("./QuoteModal"), { ssr: false });

const VALID_APPLIANCES = new Set<ApplianceType>([
  "Lavadora",
  "Nevera / Nevecón",
  "Secadora",
  "Torre de lavado",
]);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState<{
    open: boolean;
    sessionId: number;
    prefill: QuotePrefill;
  }>({
    open: false,
    sessionId: 0,
    prefill: {},
  });

  const openQuote = useCallback((prefill: QuotePrefill = {}) => {
    setModalState((prev) => ({
      open: true,
      sessionId: prev.sessionId + 1,
      prefill,
    }));
  }, []);

  const closeQuote = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  useEffect(() => {
    // Record landing pageview once per browser tab session (skip /admin)
    if (window.location.pathname === "/") {
      const seenKey = "st_pv_recorded";
      if (!sessionStorage.getItem(seenKey)) {
        sessionStorage.setItem(seenKey, "1");
        sendTrackEvent("pageview");
      }
    }

    const handleDelegatedClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        if (href.startsWith("https://wa.me/")) {
          sendTrackEvent("whatsapp_click");
        } else if (href.startsWith("tel:")) {
          sendTrackEvent("phone_click");
        }
      }

      const trigger = target.closest<HTMLElement>("[data-quote-trigger]");
      if (!trigger) return;

      const rawAppliance = trigger.dataset.quoteAppliance as
        | ApplianceType
        | undefined;
      const appliance =
        rawAppliance && VALID_APPLIANCES.has(rawAppliance)
          ? rawAppliance
          : undefined;
      const issue = trigger.dataset.quoteIssue || undefined;
      const neighborhood = trigger.dataset.quoteNeighborhood || undefined;

      openQuote({ appliance, issue, neighborhood });
    };

    document.addEventListener("click", handleDelegatedClick);
    return () => document.removeEventListener("click", handleDelegatedClick);
  }, [openQuote]);

  return (
    <>
      {children}
      {modalState.open ? (
        <QuoteModal
          key={modalState.sessionId}
          prefill={modalState.prefill}
          onClose={closeQuote}
        />
      ) : null}
    </>
  );
}
