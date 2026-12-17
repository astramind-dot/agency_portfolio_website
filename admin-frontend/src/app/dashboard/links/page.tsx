import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LinksClient } from "./LinksClient";

export const metadata: Metadata = { title: "Social Links" };

export default function LinksPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Social Links"
        description="Chat widget and footer links on the public site"
      />
      <main className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <LinksClient />
      </main>
    </div>
  );
}
