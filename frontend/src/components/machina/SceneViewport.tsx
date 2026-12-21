"use client";

import React, { useEffect, useRef } from "react";
import { Code2, Globe, LineChart, Smartphone } from "lucide-react";

const AGENCY_CAPABILITIES = [
  { icon: Globe, label: "Custom Websites" },
  { icon: Smartphone, label: "Web & Mobile Apps" },
  { icon: LineChart, label: "Technical & Growth SEO" },
  { icon: Code2, label: "Full-Stack Engineering" },
] as const;

const INDUSTRY_VERTICALS = [
  {
    code: "01",
    sector: "Education & EdTech",
    summary:
      "Interactive learning portals, LMS platforms, student onboarding flows, and fast content hubs built for scale.",
    deliverable: "Websites · LMS Apps · SEO",
  },
  {
    code: "02",
    sector: "Fintech & Banking",
    summary:
      "High-trust financial web platforms, real-time portfolio dashboards, and compliant digital payment experiences.",
    deliverable: "Web Apps · Mobile · Security",
  },
  {
    code: "03",
    sector: "SaaS & Enterprise",
    summary:
      "Conversion-engineered marketing sites, design systems, and multi-tenant product interfaces with sub-second loads.",
    deliverable: "Product UI · Next.js · APIs",
  },
  {
    code: "04",
    sector: "Commerce & Retail",
    summary:
      "Headless storefronts tuned for Core Web Vitals, structured schema markup, and compounding organic search traffic.",
    deliverable: "Storefronts · Technical SEO",
  },
] as const;

export function SceneViewport() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // High-FPS 3D perspective tunnel & neural lattice canvas stand-in.
  // Automatically pauses via IntersectionObserver when outside the viewport.
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = false;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderTunnel = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.fillStyle = "#08090B";
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.44;
      const maxDim = Math.max(w, h);

      // Ambient radial illumination at vanishing core
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxDim * 0.52);
      glow.addColorStop(0, "rgba(56, 189, 248, 0.18)");
      glow.addColorStop(0.24, "rgba(148, 163, 184, 0.10)");
      glow.addColorStop(0.55, "rgba(15, 23, 42, 0.05)");
      glow.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Radial perspective rays (tunnel ribs)
      const rayCount = 24;
      ctx.lineWidth = 1;
      for (let i = 0; i < rayCount; i++) {
        const angle = (i / rayCount) * Math.PI * 2 + Math.sin(t * 0.2) * 0.03;
        const innerR = 24;
        const outerR = maxDim * 0.82;
        const x1 = cx + Math.cos(angle) * innerR;
        const y1 = cy + Math.sin(angle) * innerR * 0.62;
        const x2 = cx + Math.cos(angle) * outerR;
        const y2 = cy + Math.sin(angle) * outerR * 0.62;

        const alpha = i % 3 === 0 ? 0.13 : 0.05;
        ctx.strokeStyle = `rgba(226, 232, 240, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Apply a non-linear power curve (progress^2.35) to simulate accelerating perspective depth as tunnel rings approach the viewer.
      const ringCount = 14;
      for (let i = 0; i < ringCount; i++) {
        const progress = ((i / ringCount) + t * 0.16) % 1;
        const depth = Math.pow(progress, 2.35);
        const rw = 42 + depth * w * 1.18;
        const rh = 28 + depth * h * 1.08;
        const radius = Math.min(rw, rh) * 0.18;
        const alpha = Math.sin(progress * Math.PI) * 0.28;

        ctx.strokeStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.75 + depth * 1.05;
        ctx.beginPath();
        ctx.roundRect(cx - rw * 0.5, cy - rh * 0.5, rw, rh, radius);
        ctx.stroke();
      }
    };

    resize();
    renderTunnel(0);

    if (reducedMotion) {
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.01 },
    );
    observer.observe(section);

    const tick = () => {
      if (isVisible && !document.hidden) {
        time += 0.016;
        renderTunnel(time);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="tech"
      ref={sectionRef}
      data-viewport-section
      className="relative bg-[#F7F7F8] lg:h-[205vh]"
    >
      <div className="flex items-center justify-center overflow-hidden px-3 py-10 sm:px-6 lg:sticky lg:top-0 lg:h-[100svh] lg:px-10 lg:py-14">
        {/* Expanding / Inset Rounded-3xl Agency Showcase Container */}
        <div
          data-viewport-card
          className="mf-gpu relative flex min-h-[78svh] w-full max-w-[1400px] flex-col justify-between overflow-hidden rounded-3xl border border-[#0B0C0E]/15 bg-[#08090B] p-6 text-white shadow-[0_32px_90px_-24px_rgba(11,12,14,0.45)] sm:p-9 lg:h-[86svh] lg:p-12"
        >
          {/* VIDEO / R3F DROP-IN POINT:
              Replace <canvas> with an MP4/WebM loop or R3F scene if desired. */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          />

          {/* Subtle vignette for high-contrast editorial typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,9,11,0.35)_0%,rgba(8,9,11,0.82)_100%)]"
          />

          {/* Top Bar: Section Tag + Core Agency Pillars */}
          <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
            <span className="mf-font-mono flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              02 // CUTTING-EDGE TECH — DIGITAL AGENCY
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {AGENCY_CAPABILITIES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-white/85 backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-sky-400" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Centerpiece: Scroll Cross-Fade Headline + Industry Verticals Copy */}
          <div className="relative z-10 my-6 flex flex-col justify-center gap-6 lg:my-auto">
            <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
              <div className="relative h-16 w-full max-w-2xl sm:h-24">
                <h2 className="relative h-full w-full">
                  <span
                    data-viewport-title-a
                    className="mf-gpu absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(2.1rem,5.2vw,4.75rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-white uppercase"
                  >
                    CUTTING-EDGE TECH
                  </span>
                  <span
                    data-viewport-title-b
                    className="mf-gpu absolute inset-x-0 top-1/2 hidden -translate-y-1/2 text-[clamp(2rem,4.9vw,4.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-white uppercase lg:block lg:opacity-0"
                  >
                    WEBSITES · APPS · SEO
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-[13.5px] leading-[1.6] text-white/75 sm:text-[14.5px]">
                We architect high-converting websites, full-stack web &amp; mobile applications, and
                data-driven SEO growth systems tailored for ambitious industries.
              </p>
            </div>

            {/* Industry Verticals Grid: Education, Fintech, SaaS, Commerce */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INDUSTRY_VERTICALS.map((item) => (
                <article
                  key={item.code}
                  data-viewport-vertical
                  className="mf-gpu group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.045] p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.08] sm:p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="mf-font-mono text-[10.5px] tracking-[0.12em] text-sky-400">
                        {item.code}
                      </span>
                      <span className="mf-font-mono text-[10px] tracking-[0.06em] text-white/50 uppercase">
                        {item.deliverable}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-white">
                      {item.sector}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.55] text-white/65">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
            <div className="mf-font-mono flex flex-wrap items-center gap-3 text-[11px] tracking-[0.12em] text-white/55 uppercase">
              <span>NEXT.JS &amp; TYPESCRIPT</span>
              <span className="h-3 w-px bg-white/20" />
              <span>REACT NATIVE &amp; WEB APPS</span>
              <span className="h-3 w-px bg-white/20 hidden sm:inline-block" />
              <span className="hidden sm:inline">CORE WEB VITALS &amp; SEO</span>
            </div>

            <p className="mf-font-mono text-[11px] tracking-[0.1em] text-white/60 uppercase">
              BUILT FOR SPEED, RANKING &amp; SCALE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
