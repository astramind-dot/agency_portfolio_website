"use client";

import React, { useState } from "react";

interface CapabilityModule {
  id: string;
  index: string;
  name: string;
  category: string;
  spec: string;
  summary: string;
  fanX: number;
  fanY: number;
  fanRotate: number;
  stackOffset: number;
}

// fanX/fanY/fanRotate define expanded desktop card spread, while stackOffset controls collapsed deck layering on scroll/mobile.
const CAPABILITY_MODULES: CapabilityModule[] = [
  {
    id: "web-design",
    index: "01",
    name: "Brand & Web Design",
    category: "Editorial UI/UX",
    spec: "Figma · Motion",
    summary:
      "Bespoke responsive websites, interactive storytelling, and scalable design systems crafted for high conversion.",
    fanX: -410,
    fanY: 22,
    fanRotate: -8,
    stackOffset: -24,
  },
  {
    id: "fullstack-apps",
    index: "02",
    name: "Full-Stack Web Apps",
    category: "Next.js & TypeScript",
    spec: "99.9% · Cloud",
    summary:
      "Custom SaaS portals, EdTech LMS platforms, and fintech dashboards engineered with clean APIs and strict typing.",
    fanX: -205,
    fanY: 6,
    fanRotate: -4,
    stackOffset: -12,
  },
  {
    id: "mobile-studio",
    index: "03",
    name: "Mobile App Studio",
    category: "iOS & Android",
    spec: "60fps · Native",
    summary:
      "Cross-platform mobile apps with crisp gesture interactions, offline sync, and biometric security built for daily retention.",
    fanX: 0,
    fanY: 0,
    fanRotate: 0,
    stackOffset: 0,
  },
  {
    id: "technical-seo",
    index: "04",
    name: "Technical & Growth SEO",
    category: "Search Architecture",
    spec: "99+ · Schema",
    summary:
      "Core Web Vitals tuning, semantic site structure, and search-first content engines that compound organic traffic.",
    fanX: 205,
    fanY: 6,
    fanRotate: 4,
    stackOffset: 12,
  },
  {
    id: "ai-automation",
    index: "05",
    name: "Commerce & AI Ops",
    category: "Headless & APIs",
    spec: "< 50ms · Edge",
    summary:
      "Headless storefronts, Stripe billing pipelines, and AI-assisted workflows integrated seamlessly into your stack.",
    fanX: 410,
    fanY: 22,
    fanRotate: 8,
    stackOffset: 24,
  },
];

function CapabilityIllustration({ id }: { id: string }) {
  switch (id) {
    case "web-design":
      return (
        <svg viewBox="0 0 180 200" fill="none" className="h-40 w-36" aria-hidden="true">
          <rect x="24" y="42" width="132" height="116" rx="16" fill="#F3F4F6" stroke="#0B0C0E" strokeWidth="1.4" />
          <rect x="34" y="54" width="112" height="18" rx="6" fill="#FFFFFF" stroke="#0B0C0E" strokeWidth="1.1" />
          <circle cx="44" cy="63" r="2.5" fill="#0B0C0E" />
          <circle cx="53" cy="63" r="2.5" fill="#0B0C0E" fillOpacity="0.35" />
          <rect x="34" y="80" width="66" height="66" rx="10" fill="#0B0C0E" />
          <rect x="106" y="80" width="40" height="30" rx="8" fill="#FFFFFF" stroke="#0B0C0E" strokeWidth="1.2" />
          <rect x="106" y="116" width="40" height="30" rx="8" fill="#E5E7EB" stroke="#0B0C0E" strokeWidth="1.2" />
          <path d="M46 102H86M46 114H74" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "fullstack-apps":
      return (
        <svg viewBox="0 0 180 200" fill="none" className="h-40 w-36" aria-hidden="true">
          <rect x="34" y="36" width="112" height="128" rx="16" fill="#0B0C0E" />
          <rect x="46" y="48" width="88" height="104" rx="10" fill="#17191E" stroke="#FFFFFF" strokeOpacity="0.18" />
          <rect x="58" y="64" width="64" height="28" rx="6" fill="#FFFFFF" />
          <rect x="58" y="100" width="30" height="38" rx="6" fill="#2A2E37" stroke="#FFFFFF" strokeOpacity="0.2" />
          <rect x="94" y="100" width="28" height="38" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
          <path d="M68 78H112" stroke="#0B0C0E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "mobile-studio":
      return (
        <svg viewBox="0 0 180 200" fill="none" className="h-40 w-36" aria-hidden="true">
          <rect x="52" y="26" width="76" height="148" rx="18" fill="#0B0C0E" />
          <rect x="58" y="34" width="64" height="132" rx="13" fill="#FFFFFF" />
          <rect x="78" y="40" width="24" height="5" rx="2.5" fill="#0B0C0E" />
          <rect x="66" y="54" width="48" height="36" rx="8" fill="#F3F4F6" stroke="#0B0C0E" strokeWidth="1.2" />
          <rect x="66" y="98" width="48" height="14" rx="7" fill="#0B0C0E" />
          <rect x="66" y="120" width="22" height="34" rx="7" fill="#F3F4F6" stroke="#0B0C0E" strokeWidth="1.1" />
          <rect x="92" y="120" width="22" height="34" rx="7" fill="#E5E7EB" stroke="#0B0C0E" strokeWidth="1.1" />
        </svg>
      );
    case "technical-seo":
      return (
        <svg viewBox="0 0 180 200" fill="none" className="h-40 w-36" aria-hidden="true">
          <rect x="28" y="44" width="124" height="112" rx="16" fill="#F3F4F6" stroke="#0B0C0E" strokeWidth="1.4" />
          <path d="M44 134L72 106L96 118L134 70" stroke="#0B0C0E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="134" r="4" fill="#0B0C0E" />
          <circle cx="72" cy="106" r="4" fill="#0B0C0E" />
          <circle cx="96" cy="118" r="4" fill="#0B0C0E" />
          <circle cx="134" cy="70" r="6" fill="#FFFFFF" stroke="#0B0C0E" strokeWidth="2.2" />
          <path d="M122 70H134V82" stroke="#0B0C0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 200" fill="none" className="h-40 w-36" aria-hidden="true">
          <circle cx="90" cy="100" r="56" fill="#F3F4F6" stroke="#0B0C0E" strokeWidth="1.4" />
          <circle cx="90" cy="100" r="36" fill="#FFFFFF" stroke="#0B0C0E" strokeWidth="1.3" strokeDasharray="4 4" />
          <circle cx="90" cy="100" r="18" fill="#0B0C0E" />
          <circle cx="90" cy="100" r="6" fill="#FFFFFF" />
          {[
            [146, 100],
            [118, 148.5],
            [62, 148.5],
            [34, 100],
            [62, 51.5],
            [118, 51.5],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#0B0C0E" />
          ))}
        </svg>
      );
  }
}

export function SceneHardware() {
  const [selectedId, setSelectedId] = useState<string>("mobile-studio");
  const activeModule =
    CAPABILITY_MODULES.find((m) => m.id === selectedId) ?? CAPABILITY_MODULES[2];

  return (
    <section
      id="adapted"
      data-hardware-section
      className="relative bg-[#F7F7F8] pt-12 pb-20 sm:pt-16 sm:pb-28"
    >
      {/* Desktop Sticky Fan-Out Runway */}
      <div className="lg:h-[185vh]">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between px-4 sm:px-8 lg:sticky lg:top-0 lg:min-h-[100svh] lg:px-12 lg:py-24">
          {/* Header with Scroll-Linked Contrast Shift ("tomorrow," -> "today") */}
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mf-font-mono mb-3 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#6B7280] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B0C0E]" />
                05 // ADAPTED TO YOUR GROWTH
              </p>
              <h2 className="text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.05em]">
                <span className="text-[#0B0C0E]">Building </span>
                <span data-word-tomorrow className="mf-gpu text-[#0B0C0E] transition-colors">
                  tomorrow,
                </span>{" "}
                <span data-word-today className="mf-gpu text-[#9CA3AF] transition-colors">
                  today
                </span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-[14px] leading-[1.6] text-[#6B7280]">
                Five dedicated agency disciplines—from conversion websites and mobile apps to
                compounding technical SEO—working under one roof.
              </p>
            </div>
          </div>

          {/* DESKTOP: Stacked Monochrome Deck -> Fan Out Into 5 Tilted Vertical Discipline Cards */}
          <div className="relative my-10 hidden h-[430px] w-full items-center justify-center lg:flex">
            {CAPABILITY_MODULES.map((mod, idx) => {
              const isSelected = mod.id === selectedId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  data-hardware-card
                  data-fan-x={mod.fanX}
                  data-fan-y={mod.fanY}
                  data-fan-rotate={mod.fanRotate}
                  data-stack-offset={mod.stackOffset}
                  onClick={() => setSelectedId(mod.id)}
                  style={{ zIndex: isSelected ? 30 : 10 + idx }}
                  className={`mf-gpu group absolute flex h-[380px] w-[248px] cursor-pointer flex-col justify-between rounded-3xl border bg-white p-5 text-left transition-[border-color,box-shadow] duration-300 ${
                    isSelected
                      ? "border-[#0B0C0E] shadow-[0_28px_60px_-18px_rgba(11,12,14,0.22)]"
                      : "border-[#0B0C0E]/10 shadow-[0_18px_42px_-16px_rgba(11,12,14,0.12)] hover:border-[#0B0C0E]/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="mf-font-mono text-[11px] font-medium text-[#6B7280]">
                      {mod.index}
                    </span>
                    <span className="mf-font-mono rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-2.5 py-0.5 text-[10px] font-medium text-[#0B0C0E]">
                      {mod.spec}
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <CapabilityIllustration id={mod.id} />
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium tracking-[0.04em] text-[#6B7280] uppercase">
                      {mod.category}
                    </p>
                    <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
                      {mod.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* MOBILE / TABLET: Clean Responsive Card Grid */}
          <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {CAPABILITY_MODULES.map((mod) => {
              const isSelected = mod.id === selectedId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedId(mod.id)}
                  className={`flex flex-col justify-between rounded-3xl border bg-white p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#0B0C0E] shadow-[0_18px_40px_-16px_rgba(11,12,14,0.16)]"
                      : "border-[#0B0C0E]/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="mf-font-mono text-[11px] text-[#6B7280]">{mod.index}</span>
                    <span className="mf-font-mono rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-2.5 py-0.5 text-[10px] text-[#0B0C0E]">
                      {mod.spec}
                    </span>
                  </div>
                  <div className="my-4 flex justify-center">
                    <CapabilityIllustration id={mod.id} />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6B7280] uppercase">{mod.category}</p>
                    <p className="text-[17px] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
                      {mod.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Capability Readout Pill */}
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-3 rounded-2xl border border-[#0B0C0E]/[0.08] bg-white px-5 py-3.5 shadow-[0_8px_24px_-12px_rgba(11,12,14,0.08)] sm:flex-row sm:rounded-full">
            <div className="flex items-center gap-3">
              <span className="mf-font-mono flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0C0E] text-[11px] font-medium text-white">
                {activeModule.index}
              </span>
              <span className="text-[13.5px] font-semibold tracking-[-0.02em] text-[#0B0C0E]">
                {activeModule.name}
              </span>
            </div>
            <p className="text-center text-[13px] text-[#6B7280] sm:text-right">
              {activeModule.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Modern Tech & Platform Stack Strip */}
      <div className="mx-auto mt-10 max-w-[1400px] px-4 sm:mt-12 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-[#0B0C0E]/[0.08] bg-white px-6 py-7 sm:px-10">
          <p className="mf-font-mono mb-6 text-center text-[10.5px] tracking-[0.16em] text-[#6B7280] uppercase">
            Production Stack Powering Our Websites, Apps &amp; Search Infrastructure
          </p>

          <div className="grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex items-center gap-2.5 text-[#0B0C0E]/70 transition-colors hover:text-[#0B0C0E]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M9 16V8L16.5 17.5M15 8V12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
              <span className="text-[12.5px] font-semibold tracking-[0.16em] uppercase">NEXT.JS</span>
            </div>

            <div className="flex items-center gap-2.5 text-[#0B0C0E]/70 transition-colors hover:text-[#0B0C0E]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 4L21 19H3L12 4Z" />
              </svg>
              <span className="text-[12.5px] font-semibold tracking-[0.16em] uppercase">VERCEL</span>
            </div>

            <div className="flex items-center gap-2.5 text-[#0B0C0E]/70 transition-colors hover:text-[#0B0C0E]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <path d="M8.5 10H15.5M12 10V16" strokeLinecap="round" />
              </svg>
              <span className="text-[12.5px] font-semibold tracking-[0.14em] uppercase">TYPESCRIPT</span>
            </div>

            <div className="flex items-center gap-2.5 text-[#0B0C0E]/70 transition-colors hover:text-[#0B0C0E]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="9.5" cy="7.5" r="2.5" />
                <circle cx="14.5" cy="7.5" r="2.5" />
                <circle cx="9.5" cy="12.5" r="2.5" />
                <circle cx="14.5" cy="12.5" r="2.5" />
                <circle cx="9.5" cy="17.5" r="2.5" />
              </svg>
              <span className="text-[12.5px] font-semibold tracking-[0.16em] uppercase">FIGMA</span>
            </div>

            <div className="col-span-2 flex items-center gap-2.5 text-[#0B0C0E]/70 transition-colors hover:text-[#0B0C0E] sm:col-span-1">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M6 16.5C8.5 18 15.5 18.5 15.5 14C15.5 9.5 8.5 11 8.5 7.5C8.5 4.5 13.5 4.5 17 6" strokeLinecap="round" />
              </svg>
              <span className="text-[12.5px] font-semibold tracking-[0.16em] uppercase">STRIPE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
