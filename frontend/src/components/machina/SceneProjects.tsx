"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import { toast } from "sonner";

export type ProjectFilter = "All" | "Websites" | "Apps" | "SEO";

export interface AgencyProject {
  id: string;
  title: string;
  sector: string;
  category: Exclude<ProjectFilter, "All">;
  description: string;
  metrics: string;
  year: string;
  accent: string;
  bars: [number, number, number, number, number];
  // DEMO LINK: Replace "#demo-..." with your real live URL, e.g. "https://example.com"
  liveUrl: string;
}

const DEMO_PROJECTS: AgencyProject[] = [
  {
    id: "edusphere-lms",
    title: "EduSphere Academy",
    sector: "Education · Website & LMS",
    category: "Websites",
    description:
      "Interactive EdTech marketing platform and cohort learning portal built with Next.js, serving 45k+ monthly learners with instant page transitions.",
    metrics: "99 Lighthouse · +140% Enrollments",
    year: "2026",
    accent: "from-sky-500/15 via-indigo-500/10 to-transparent",
    bars: [0.55, 0.78, 0.65, 0.92, 1],
    liveUrl: "#demo-edusphere",
  },
  {
    id: "vaultflow-fintech",
    title: "VaultFlow Treasury",
    sector: "Fintech · Full-Stack Web App",
    category: "Apps",
    description:
      "Real-time corporate treasury dashboard, multi-currency payout workflows, and encrypted audit ledger engineered for high-volume finance teams.",
    metrics: "0.4s TTI · SOC2 Ready UI",
    year: "2026",
    accent: "from-emerald-500/15 via-teal-500/10 to-transparent",
    bars: [0.72, 0.54, 0.88, 0.76, 0.96],
    liveUrl: "#demo-vaultflow",
  },
  {
    id: "kinetix-commerce",
    title: "Kinetix Headless Store",
    sector: "E-Commerce · Website & SEO",
    category: "SEO",
    description:
      "Headless storefront rebuild with programmatic schema architecture, edge caching, and technical SEO cleanup that doubled organic revenue.",
    metrics: "+215% Organic Traffic · 0.8s LCP",
    year: "2025",
    accent: "from-amber-500/15 via-orange-500/10 to-transparent",
    bars: [0.42, 0.66, 0.74, 0.88, 1],
    liveUrl: "#demo-kinetix",
  },
  {
    id: "pulsecare-health",
    title: "PulseCare Telehealth",
    sector: "Healthcare · Web & Mobile App",
    category: "Apps",
    description:
      "Cross-platform patient booking, encrypted video consultations, and real-time clinician scheduling app with zero-friction onboarding.",
    metrics: "4.9★ App Rating · 82% Retention",
    year: "2025",
    accent: "from-cyan-500/15 via-sky-500/10 to-transparent",
    bars: [0.64, 0.82, 0.7, 0.9, 0.85],
    liveUrl: "#demo-pulsecare",
  },
  {
    id: "stratagem-saas",
    title: "Stratagem Cloud",
    sector: "B2B SaaS · Brand & Website",
    category: "Websites",
    description:
      "Editorial product launch website with interactive pricing calculators, motion storytelling, and modular component library.",
    metrics: "3.2x Demo Conversion Lift",
    year: "2026",
    accent: "from-violet-500/15 via-slate-500/10 to-transparent",
    bars: [0.5, 0.7, 0.84, 0.78, 0.95],
    liveUrl: "#demo-stratagem",
  },
  {
    id: "rankforge-seo",
    title: "Lumina FinEdu Hub",
    sector: "Finance Education · Technical SEO",
    category: "SEO",
    description:
      "Content architecture, Core Web Vitals optimization, and semantic topic clusters ranking across 380+ high-intent financial keywords.",
    metrics: "Top 3 SERP · 380+ Keywords",
    year: "2025",
    accent: "from-zinc-900/10 via-slate-500/10 to-transparent",
    bars: [0.48, 0.62, 0.8, 0.91, 1],
    liveUrl: "#demo-lumina",
  },
];

const FILTERS: ProjectFilter[] = ["All", "Websites", "Apps", "SEO"];

function ProjectPreviewVisual({ project, index }: { project: AgencyProject; index: number }) {
  return (
    <div
      data-project-preview
      className={`mf-gpu relative h-52 w-full overflow-hidden rounded-2xl border border-[#0B0C0E]/[0.07] bg-gradient-to-br ${project.accent} bg-[#F7F7F8] p-4`}
    >
      {/* Subtle Architectural Dot Grid with smooth hover scale */}
      <div className="mf-dot-matrix pointer-events-none absolute inset-0 opacity-45 transition-transform duration-700 ease-out group-hover:scale-110" />

      {/* Continuous subtle light shimmer beam across UI stage */}
      <div
        aria-hidden="true"
        style={{ animationDelay: `${(index * 0.7).toFixed(1)}s` }}
        className="mf-scan-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/55 to-transparent"
      />

      {/* Top Mini Browser / App Chrome */}
      <div className="relative z-10 flex items-center justify-between rounded-xl border border-[#0B0C0E]/[0.08] bg-white/90 px-3 py-1.5 shadow-[0_4px_12px_rgba(11,12,14,0.04)] backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0B0C0E]/20 transition-colors duration-300 group-hover:bg-sky-500" />
          <span className="h-2 w-2 rounded-full bg-[#0B0C0E]/15" />
          <span className="h-2 w-2 rounded-full bg-[#0B0C0E]/10" />
        </div>
        <span className="mf-font-mono text-[9.5px] tracking-[0.06em] text-[#6B7280]">
          {`${project.category.toUpperCase()} // ${project.year}`}
        </span>
      </div>

      {/* Layered Floating UI Preview Cards */}
      <div className="relative z-10 mt-3.5 grid grid-cols-12 gap-3">
        <div
          style={{ animationDelay: `${(index * 0.35).toFixed(2)}s` }}
          className="mf-float-chip col-span-7 rounded-xl border border-[#0B0C0E]/[0.07] bg-white/95 p-3.5 shadow-[0_10px_24px_-12px_rgba(11,12,14,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:-rotate-1"
        >
          <div className="flex items-center gap-1.5">
            <Layers className="h-3 w-3 text-[#0B0C0E]" />
            <span className="h-1.5 w-16 rounded-full bg-[#0B0C0E]/80 transition-all duration-500 group-hover:w-20" />
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-[#0B0C0E]/10" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#0B0C0E]/10 transition-all duration-500 group-hover:w-full" />
          </div>
          <div className="mt-3.5 flex items-center justify-between">
            <span className="inline-flex h-4 w-12 rounded-full bg-[#0B0C0E] transition-transform duration-300 group-hover:scale-x-110" />
            <span className="mf-font-mono flex items-center gap-1 text-[9px] text-[#0B0C0E]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              LIVE
            </span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#0B0C0E]/[0.07] bg-[#0B0C0E] p-3.5 text-white shadow-[0_12px_26px_-12px_rgba(11,12,14,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 group-hover:-translate-y-2 group-hover:rotate-1">
          <div className="flex items-center justify-between">
            <Sparkles className="h-3.5 w-3.5 text-sky-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45" />
            <span className="mf-font-mono text-[8px] text-white/45">PERF</span>
          </div>

          <div className="my-2 flex h-8 items-end gap-1">
            {project.bars.map((heightRatio, barIdx) => (
              <span
                key={barIdx}
                style={{
                  height: `${Math.round(heightRatio * 100)}%`,
                  animationDelay: `${(barIdx * 0.22 + index * 0.15).toFixed(2)}s`,
                }}
                className="mf-bar-animate w-full rounded-sm bg-gradient-to-t from-sky-400/50 to-white/85"
              />
            ))}
          </div>

          <p className="mf-font-mono truncate text-[8.5px] tracking-[0.06em] text-white/75 uppercase">
            {project.metrics.split("·")[0]?.trim()}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SceneProjects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled || !grid.isConnected) return;
      gsap.registerPlugin(ScrollTrigger);

      const wasFilterClick = !isFirstRender.current;
      isFirstRender.current = false;

      if (reducedMotion) {
        ScrollTrigger.refresh();
        return;
      }

      const ctx = gsap.context(() => {
        const slides = gsap.utils.toArray<HTMLElement>("[data-project-slide]", grid);
        const isDesktop = window.innerWidth >= 768;
        const offsetPx = isDesktop ? 130 : 48;

        slides.forEach((slideEl) => {
          const side = slideEl.dataset.projectSlide; // "left" | "right"
          const fromX = side === "right" ? offsetPx : -offsetPx;
          const fromRotate = side === "right" ? 2.2 : -2.2;

          if (wasFilterClick) {
            gsap.fromTo(
              slideEl,
              { x: fromX * 0.65, rotate: fromRotate * 0.6, opacity: 0 },
              {
                x: 0,
                rotate: 0,
                opacity: 1,
                duration: 0.62,
                ease: "power3.out",
              },
            );
          } else {
            gsap.fromTo(
              slideEl,
              { x: fromX, rotate: fromRotate, opacity: 0.08 },
              {
                x: 0,
                rotate: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: slideEl,
                  start: "top 95%",
                  end: "top 46%",
                  scrub: 0.7,
                },
              },
            );
          }
        });
      }, grid);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((project) => project.category === activeFilter);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--mx", `${px.toFixed(1)}%`);
    card.style.setProperty("--my", `${py.toFixed(1)}%`);
    card.style.transform = `perspective(1000px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translate3d(0, -6px, 0)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const handleLiveClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: AgencyProject,
  ) => {
    if (project.liveUrl.startsWith("#demo")) {
      e.preventDefault();
      toast.info(`${project.title} — Demo link placeholder`, {
        description:
          "Replace liveUrl in SceneProjects.tsx with your real live project URL when ready.",
      });
    }
  };

  return (
    <section
      id="projects"
      data-projects-section
      className="relative overflow-hidden bg-[#F7F7F8] px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header + Interactive Filter Pills */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#0B0C0E]/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mf-font-mono mb-3 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#6B7280] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B0C0E]" />
              03 // TECHFORM PROJECTS
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-[#0B0C0E]">
              Digital products shipped{" "}
              <span className="font-normal text-[#6B7280]">for growth.</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter portfolio projects"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-medium tracking-[-0.01em] transition-all duration-200 active:scale-95 ${
                    isSelected
                      ? "border-[#0B0C0E] bg-[#0B0C0E] text-white shadow-[0_8px_20px_-8px_rgba(11,12,14,0.35)]"
                      : "border-[#0B0C0E]/10 bg-white text-[#0B0C0E] hover:border-[#0B0C0E]/35"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column TechForm Grid: Left Cards Slide From Left, Right Cards Slide From Right */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-9"
        >
          {visibleProjects.map((project, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            return (
              <div
                key={project.id}
                data-project-slide={side}
                className={`mf-gpu ${side === "right" ? "md:mt-10" : ""}`}
              >
                <article
                  data-project-card
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                  className="mf-gpu group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#0B0C0E]/[0.08] bg-white p-5 shadow-[0_12px_36px_-20px_rgba(11,12,14,0.12)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#0B0C0E]/25 hover:shadow-[0_32px_68px_-24px_rgba(11,12,14,0.22)] sm:p-6"
                >
                  {/* Cursor-Tracked Glass Spotlight Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(380px circle at var(--mx, 50%) var(--my, 40%), rgba(14, 165, 233, 0.085), transparent 65%)",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Animated UI Device / Browser Preview */}
                    <ProjectPreviewVisual project={project} index={index} />

                    {/* Sector & Metrics Row */}
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="mf-font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                        {project.sector}
                      </span>
                      <span className="rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-2.5 py-0.5 text-[10.5px] font-medium text-[#0B0C0E] transition-colors duration-300 group-hover:border-[#0B0C0E]/25">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="mt-2.5 text-[22px] leading-[1.2] font-semibold tracking-[-0.03em] text-[#0B0C0E] transition-transform duration-300 group-hover:translate-x-0.5">
                      {project.title}
                    </h3>

                    {/* Small Description */}
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#6B7280]">
                      {project.description}
                    </p>
                  </div>

                  {/* Outcome Metric + Clickable Live Site Link */}
                  <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-[#0B0C0E]/[0.07] pt-4">
                    <span className="mf-font-mono text-[11px] font-medium text-[#0B0C0E]/75">
                      {project.metrics}
                    </span>

                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                      rel={project.liveUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleLiveClick(e, project)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0B0C0E] px-4 py-2 text-[12px] font-medium tracking-[-0.01em] text-white transition-all duration-200 hover:bg-[#1F242D] group-hover:shadow-[0_8px_20px_-6px_rgba(11,12,14,0.4)] active:scale-95"
                    >
                      <span>Live Site</span>
                      {project.liveUrl.startsWith("http") ? (
                        <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
