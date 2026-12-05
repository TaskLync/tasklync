// lib/site-config/server.ts
// Server only. Reads admin-managed settings (service role) and caches them for 60 s.
import { unstable_cache } from "next/cache";
import { supabaseServer } from "@/lib/supabase";
import { DEFAULT_SITE_CONFIG } from "./defaults";
import type { AppLinkConfig, SiteConfig } from "./types";

function safeUrl(value: unknown): string {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const u = new URL(value.trim());
    return u.protocol === "https:" ? u.toString() : ""; // defence in depth: https only
  } catch {
    return "";
  }
}

function str(value: unknown, fallback: string, max = 400): string {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function app(raw: any): AppLinkConfig {
  return { enabled: raw?.enabled === true, android: safeUrl(raw?.android), ios: safeUrl(raw?.ios) };
}

async function load(): Promise<SiteConfig> {
  const { data, error } = await supabaseServer
    .from("site_settings")
    .select("key, value")
    .in("key", ["app_links", "launch_messaging"]);

  if (error) {
    console.error("[site-config] load failed, using defaults:", error.message);
    return DEFAULT_SITE_CONFIG;
  }

  const byKey = new Map((data ?? []).map((r) => [r.key as string, r.value]));
  const links = byKey.get("app_links") as { customerApp?: unknown; workerApp?: unknown } | undefined;
  const launch = byKey.get("launch_messaging") as Record<string, unknown> | undefined;
  const d = DEFAULT_SITE_CONFIG.launch;

  return {
    appLinks: { customerApp: app(links?.customerApp), workerApp: app(links?.workerApp) },
    launch: {
      city: str(launch?.city, d.city, 60),
      headline: str(launch?.headline, d.headline, 120),
      subheadline: str(launch?.subheadline, d.subheadline),
      availabilityNote: str(launch?.availabilityNote, d.availabilityNote),
      unavailableNote: str(launch?.unavailableNote, d.unavailableNote),
    },
  };
}

export const getSiteConfig = unstable_cache(load, ["site-config-v1"], {
  revalidate: 60,
  tags: ["site-config"],
});