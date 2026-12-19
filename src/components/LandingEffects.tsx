"use client";

import { useEffect } from "react";
import { sendTrackEvent } from "@/lib/client-tracker";

export default function LandingEffects() {
  useEffect(() => {
    const siteEl = document.querySelector<HTMLElement>(".site");
    const headerEl = document.querySelector<HTMLElement>(".site-header");

    // Header scroll shadow
    const onScroll = () => {
      if (!headerEl) return;
      headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Progressive scroll reveal
    let observer: IntersectionObserver | null = null;
    if (siteEl) {
      const revealEls = Array.from(
        siteEl.querySelectorAll<HTMLElement>("[data-reveal]")
      );

      // Reveal above-the-fold items immediately before arming transitions to prevent LCP flicker
      for (const el of revealEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-visible");
        }
      }

      siteEl.dataset.revealReady = "true";

      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer?.unobserve(entry.target);
              }
            }
          },
          { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
        );

        for (const el of revealEls) {
          if (!el.classList.contains("is-visible")) {
            observer.observe(el);
          }
        }
      } else {
        for (const el of revealEls) {
          el.classList.add("is-visible");
        }
      }
    }

    // Track landing pageview once per tab session
    if (window.location.pathname === "/") {
      const seenKey = "pt_pv_recorded";
      if (!sessionStorage.getItem(seenKey)) {
        sessionStorage.setItem(seenKey, "1");
        sendTrackEvent("pageview");
      }
    }

    // Delegated click tracking for WhatsApp and phone links
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("https://wa.me/")) {
        sendTrackEvent("whatsapp_click");
      } else if (href.startsWith("tel:")) {
        sendTrackEvent("phone_click");
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      observer?.disconnect();
    };
  }, []);

  return null;
}
