"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/layout/chat-widget";
import type { SiteSettings } from "@/types/content";

export function SiteChrome({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Bypass the legacy Header, Footer, and ChatWidget on '/' because MachinaLanding renders its own bespoke shell.
  const isMachinaHome = pathname === "/";

  if (isMachinaHome) {
    return <>{children}</>;
  }

  return (
    <>
      <Header settings={settings} />
      {children}
      <Footer settings={settings} />
      <ChatWidget />
    </>
  );
}
