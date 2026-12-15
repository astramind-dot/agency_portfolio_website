import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/providers/query-provider";
import { Toaster } from "sonner";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { RouteTransitionLoader } from "@/components/motion/route-transition-loader";
import { getSiteSettings } from "@/lib/content";
import { ChatWidget } from "@/components/layout/chat-widget";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Astramind — Digital, with direction",
    template: "%s — Astramind",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Astramind — Digital, with direction",
    description: siteConfig.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astramind — Digital, with direction",
    description: siteConfig.description,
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
    <html lang="en">
      <body>
        <QueryProvider>
          <Header settings={settings} />
          {children}
          <Footer settings={settings} />
          <ChatWidget />
          <Toaster richColors position="top-right" />
          <RouteTransitionLoader />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
