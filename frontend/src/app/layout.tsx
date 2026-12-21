import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { QueryProvider } from "@/providers/query-provider";
import { Toaster } from "sonner";
import { siteConfig } from "@/config/site";
import { SiteChrome } from "@/components/layout/site-chrome";
import { RouteTransitionLoader } from "@/components/motion/route-transition-loader";
import { getSiteSettings } from "@/lib/content";
import { ThemeProvider } from "@/providers/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "MachinaFusion — Intelligence that feels",
    template: "%s — MachinaFusion",
  },
  description: "Bridging the gap between humanity and robotics for a safer, more connected future.",
  applicationName: "MachinaFusion",
  openGraph: {
    type: "website",
    siteName: "MachinaFusion",
    title: "MachinaFusion — Intelligence that feels",
    description:
      "Bridging the gap between humanity and robotics for a safer, more connected future.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MachinaFusion — Intelligence that feels",
    description:
      "Bridging the gap between humanity and robotics for a safer, more connected future.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.brandName,
    url: siteConfig.url,
    logo: settings.logoUrl,
    email: settings.email || undefined,
    telephone: settings.phone || undefined,
    address: settings.location || undefined,
  };

  return (
    <html lang="en" data-theme="light">
      <body>
        <ThemeProvider>
          <QueryProvider>
            <SiteChrome settings={settings}>{children}</SiteChrome>
            <Toaster richColors position="top-right" />
            <RouteTransitionLoader />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
