"use client";

import { useEffect } from "react";
import { usePageView, useScrollTracker } from "@/hooks/useAnalytics";

// Keys written by the removed waitlist popup and the old contact client guard.
function clearLegacyStorage() {
  try {
    localStorage.removeItem("tl_wl_joined");
    sessionStorage.removeItem("tl_wl_shown_count");
    Object.keys(localStorage)
      .filter((k) => k.startsWith("tl_contact_last_submit_"))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* storage unavailable */
  }
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  usePageView();
  useScrollTracker();
  useEffect(clearLegacyStorage, []);
  return <>{children}</>;
}