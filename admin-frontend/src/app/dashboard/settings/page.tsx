import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SettingsClient } from "./SettingsClient";

export const metadata: Metadata = { title: "Site Settings" };

export default function SettingsPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Site Settings"
        description="Branding, footer text, and contact info displayed on the public site"
      />
      <main className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <SettingsClient />
      </main>
    </div>
  );
}
