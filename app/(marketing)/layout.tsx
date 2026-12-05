import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { AnalyticsProvider } from "@/components/layout/AnalyticsProvider";
import { SiteConfigProvider } from "@/components/site/SiteConfigProvider";
import { getSiteConfig } from "@/lib/site-config/server";

import CookieProvider from "@/components/cookies/CookieProvider";
import { ToastProvider } from "@/components/ui/Toast";

// Admin-managed settings (app links, launch text) refresh at most every minute.
export const revalidate = 60;

export default async function MarketingLayout({ children }: { children: ReactNode }) {
  const siteConfig = await getSiteConfig();

  return (
    <ToastProvider>
      <CookieProvider>
        <SiteConfigProvider config={siteConfig}>
          <AnalyticsProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </AnalyticsProvider>
        </SiteConfigProvider>
      </CookieProvider>
    </ToastProvider>
  );
}