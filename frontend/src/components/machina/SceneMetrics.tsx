"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface MetricRow {
  id: string;
  value: string;
  label: string;
  caption: string;
  tag: string;
  targetScale: number;
  thumbEndPercent: number;
}

const METRICS: MetricRow[] = [
  {
    id: "retention",
    value: "98%",
    label: "Client Retention & Satisfaction",
    caption:
      "Long-term agency partnerships built on transparent weekly sprints, clean TypeScript codebases, and measurable commercial ROI.",
    tag: "CLIENT // RETENTION",
    targetScale: 0.96,
    thumbEndPercent: 88,
  },
  {
    id: "shipped",
    value: "120+",
    label: "Websites, Apps & SEO Launches",
    caption:
      "Production platforms delivered across Education, Fintech, Healthcare, SaaS, and high-growth E-Commerce brands worldwide.",
    tag: "SHIPPED // GLOBALLY",
    targetScale: 0.84,
    thumbEndPercent: 76,
  },
  {
    id: "vitals",
    value: "99+",
    label: "Core Web Vitals & SEO Score",
    caption:
      "Sub-second page transitions, clean semantic markup, and technical SEO foundations engineered into every release.",
    tag: "SEO // LIGHTHOUSE",
    targetScale: 0.92,
    thumbEndPercent: 84,
  },
];

export function SceneMetrics() {
  return (
    <section
      id="metrics"
      data-metrics-section
      className="relative overflow-hidden bg-[#F7F7F8] px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      {/* Soft Blurred Ambient Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-metrics-glow-a
          className="mf-gpu absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-[#DCE6FA]/75 blur-[110px]"
        />
        <div
          data-metrics-glow-b
          className="mf-gpu absolute top-1/3 right-[8%] h-[460px] w-[460px] rounded-full bg-[#E1F1EC]/75 blur-[120px]"
        />
        <div className="absolute -bottom-28 left-1/3 h-[380px] w-[520px] rounded-full bg-white/90 blur-[90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Section Eyebrow */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#0B0C0E]/[0.08] pb-6 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <p className="mf-font-mono mb-3 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#6B7280] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B0C0E]" />
              04 // MEASURED AGENCY IMPACT
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.06] font-medium tracking-[-0.04em] text-[#0B0C0E]">
              Built to rank, convert, and scale.
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] leading-[1.55] text-[#6B7280]">
            Real outcomes tracked across client websites, full-stack web &amp; mobile apps, and
            organic search growth campaigns.
          </p>
        </div>

        {/* Three Stacked Horizontal Metric Rows */}
        <div className="divide-y divide-[#0B0C0E]/[0.08] border-b border-[#0B0C0E]/[0.08]">
          {METRICS.map((metric, index) => (
            <article
              key={metric.id}
              data-metric-row
              data-target-scale={metric.targetScale}
              data-thumb-end={metric.thumbEndPercent}
              className="group grid grid-cols-1 items-center gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
            >
              {/* Big Metric Display Number */}
              <div className="flex items-baseline justify-between lg:col-span-3">
                <span className="text-[clamp(3.25rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.055em] text-[#0B0C0E]">
                  {metric.value}
                </span>
                <span className="mf-font-mono text-[10.5px] tracking-[0.12em] text-[#6B7280] uppercase lg:hidden">
                  {metric.tag}
                </span>
              </div>

              {/* Circular Arrow Badge + Caption */}
              <div className="flex items-start gap-4 lg:col-span-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0B0C0E]/15 bg-white text-[#0B0C0E] shadow-[0_4px_12px_rgba(11,12,14,0.04)] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#0B0C0E] group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#0B0C0E]">
                    {metric.label}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#6B7280]">
                    {metric.caption}
                  </p>
                </div>
              </div>

              {/* Wide Pill-Shaped Scroll-Linked Progress / Slider Track */}
              <div className="lg:col-span-5">
                <div className="mb-2 hidden items-center justify-between lg:flex">
                  <span className="mf-font-mono text-[10px] tracking-[0.14em] text-[#6B7280] uppercase">
                    {metric.tag}
                  </span>
                  <span className="mf-font-mono text-[10px] tracking-[0.1em] text-[#6B7280]">
                    0{index + 1} / 03
                  </span>
                </div>

                <div
                  data-metric-track
                  className="relative flex h-12 w-full items-center overflow-hidden rounded-full border border-[#0B0C0E]/[0.08] bg-white/80 p-1.5 shadow-[inset_0_1px_2px_rgba(11,12,14,0.04)] backdrop-blur-md"
                >
                  {/* GPU-composited progress bar using scaleX only (zero layout reflow) */}
                  <div
                    data-metric-fill
                    className="mf-gpu h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0B0C0E]/85 via-[#0B0C0E] to-[#2B303A]"
                    style={{ transform: `scaleX(${metric.targetScale})` }}
                  />

                  {/* Sliding pill knob riding along track */}
                  <div
                    data-metric-knob
                    className="mf-gpu pointer-events-none absolute left-2 flex h-9 w-16 items-center justify-center rounded-full border border-white/25 bg-white shadow-[0_6px_18px_rgba(11,12,14,0.18)]"
                  >
                    <span className="h-1.5 w-5 rounded-full bg-[#0B0C0E]" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
