import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Projects"
        description={
          <>
            <span>Changes sync to</span>
            <Badge variant="outline" className="font-mono text-[11px]">
              /api/v1/projects
            </Badge>
            <span>within 1 minute</span>
          </>
        }
      />
      <main className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <ProjectsClient />
      </main>
    </div>
  );
}
