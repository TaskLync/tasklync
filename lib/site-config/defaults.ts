// lib/site-config/defaults.ts
import type { SiteConfig } from "./types";

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  appLinks: {
    customerApp: { enabled: false, android: "", ios: "" },
    workerApp: { enabled: false, android: "", ios: "" },
  },
  launch: {
    city: "Faisalabad",
    headline: "Now serving Faisalabad",
    subheadline: "Download the TaskLync app to check available services in your area.",
    availabilityNote:
      "Service availability is currently expanding across Faisalabad. Some services may not be available in every location yet.",
    unavailableNote:
      "If no professionals are available for a service in your area yet, the app will tell you. Please check again later.",
  },
};