import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  FolderKanbanIcon,
  GlobeIcon,
  SettingsIcon,
  Share2Icon,
  VideoIcon,
} from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = { title: "Overview" };

const sections = [
  {
    href: "/dashboard/projects",
    icon: FolderKanbanIcon,
    label: "Projects",
    desc: "Create, edit and publish portfolio projects.",
    iconClass: "bg-indigo-500/15 text-indigo-400 ring-indigo-500/25",
  },
  {
    href: "/dashboard/videos",
    icon: VideoIcon,
    label: "Videos",
    desc: "Manage YouTube video entries on the public site.",
    iconClass: "bg-rose-500/15 text-rose-400 ring-rose-500/25",
  },
  {
    href: "/dashboard/links",
    icon: Share2Icon,
    label: "Social Links",
    desc: "Update WhatsApp, Facebook Messenger and social links.",
    iconClass: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/25",
  },
  {
    href: "/dashboard/settings",
    icon: SettingsIcon,
    label: "Site Settings",
    desc: "Edit branding, footer text and contact information.",
    iconClass: "bg-amber-500/15 text-amber-400 ring-amber-500/25",
  },
];

export default function OverviewPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Dashboard Overview"
        description="Manage your portfolio content"
        actions={
          <Badge variant="success" className="gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Active
          </Badge>
        }
      />

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8 lg:px-8">
        <p className="text-sm text-muted-foreground">
          Select a section below to manage content on the public website.
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <Link key={s.href} href={s.href} className="group block">
                <Card className="h-full transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70 hover:shadow-lg hover:shadow-black/20">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-lg ring-1 transition-transform duration-200 group-hover:scale-105 ${s.iconClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowRightIcon className="h-4 w-4 text-muted-foreground/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-indigo-400" />
                    </div>
                    <div className="pt-3 space-y-1.5">
                      <CardTitle className="text-base font-semibold transition-colors group-hover:text-indigo-300">
                        {s.label}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {s.desc}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400">
                      Manage section
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <Card className="border-indigo-500/20 bg-indigo-950/15">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-indigo-300">
              <GlobeIcon className="h-4 w-4 text-indigo-400" />
              API Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs leading-relaxed text-zinc-400">
              Public API endpoints are served by the public Next.js site on{" "}
              <code className="rounded bg-indigo-500/15 px-1.5 py-0.5 font-mono text-indigo-300 ring-1 ring-indigo-500/25">
                {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}
              </code>
              . Published changes appear on the public site within one minute
              (cache expiry).
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
