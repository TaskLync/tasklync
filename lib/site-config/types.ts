// lib/site-config/types.ts
export interface AppLinkConfig {
  enabled: boolean;
  android: string; // https URL or ""
  ios: string;     // https URL or ""
}

export interface AppLinksConfig {
  customerApp: AppLinkConfig;
  workerApp: AppLinkConfig;
}

export interface LaunchMessagingConfig {
  city: string;
  headline: string;
  subheadline: string;
  availabilityNote: string;
  unavailableNote: string;
}

export interface SiteConfig {
  appLinks: AppLinksConfig;
  launch: LaunchMessagingConfig;
}