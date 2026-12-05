// hooks/usePlatform.ts
"use client";

import { useEffect, useState } from "react";

export type Platform = "ios" | "android" | "other";

/** Detected after mount (SSR renders "other"), so there is no hydration mismatch. */
export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>("other");

  useEffect(() => {
    const ua = navigator.userAgent;
    const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/i.test(ua) || iPadOs) setPlatform("ios");
    else if (/Android/i.test(ua)) setPlatform("android");
  }, []);

  return platform;
}