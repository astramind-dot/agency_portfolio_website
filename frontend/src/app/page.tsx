import type { Metadata } from "next";
import { MachinaLanding } from "@/components/machina/MachinaLanding";
import { getSiteSettings } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `${settings.brandName} — Digital, with direction`,
    description:
      settings.footerIntro || "Digital strategy, design and development for ambitious teams.",
  };
}

export default async function Home() {
  const settings = await getSiteSettings();
  return <MachinaLanding settings={settings} />;
}
