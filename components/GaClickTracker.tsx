"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

/**
 * data-ga="イベント名" を付けたリンク・ボタンのクリックを GA4 に送る。
 * 例：<a data-ga="booking_click" data-ga-label="hero">…</a>
 */
export function GaClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-ga]");
      if (!el) return;
      sendGAEvent("event", el.dataset.ga!, {
        label: el.dataset.gaLabel ?? "",
        page_path: window.location.pathname,
        link_url: el instanceof HTMLAnchorElement ? el.href : "",
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
