// components/site/SiteConfigProvider.tsx
"use client";

import { createContext, useContext } from "react";
import { DEFAULT_SITE_CONFIG } from "@/lib/site-config/defaults";
import type { SiteConfig } from "@/lib/site-config/types";

const SiteConfigContext = createContext<SiteConfig>(DEFAULT_SITE_CONFIG);

export function SiteConfigProvider({
  config,
  children,
}: {
  config: SiteConfig;
  children: React.ReactNode;
}) {
  return <SiteConfigContext.Provider value={config}>{children}</SiteConfigContext.Provider>;
}

export function useSiteConfig(): SiteConfig {
  return useContext(SiteConfigContext);
}