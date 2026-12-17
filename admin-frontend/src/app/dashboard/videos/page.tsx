import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { VideosClient } from "./VideosClient";

export const metadata: Metadata = { title: "Videos" };

export default function VideosPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Videos"
        description={
          <>
            <span>Changes sync to</span>
            <Badge variant="outline" className="font-mono text-[11px]">
              /api/v1/videos
            </Badge>
            <span>within 1 minute</span>
          </>
        }
      />
      <main className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <VideosClient />
      </main>
    </div>
  );
}
