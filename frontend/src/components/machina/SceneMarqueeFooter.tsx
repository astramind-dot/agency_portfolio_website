"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/content";
import { MachinaMark } from "./MachinaMark";

type FilterCategory = "Websites" | "Apps" | "SEO";

interface SolutionItem {
  id: string;
  category: FilterCategory;
  title: string;
  metric: string;
  description: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "conversion-websites",
    category: "Websites",
    title: "High-Converting Marketing Websites",
    metric: "99+ Lighthouse · Custom UI",
    description:
      "Editorial brand sites, interactive product launches, and CMS-powered platforms engineered for speed and conversion across Education, SaaS, and Commerce.",
  },
  {
    id: "fullstack-apps",
    category: "Apps",
    title: "Custom Web & Mobile Applications",
    metric: "Next.js · React Native · APIs",
    description:
      "End-to-end portals, fintech dashboards, LMS platforms, and cross-platform mobile apps built with clean architecture and bank-grade reliability.",
  },
  {
    id: "technical-seo",
    category: "SEO",
    title: "Technical & Compounding SEO",
    metric: "+180% Avg. Organic Growth",
    description:
      "Core Web Vitals optimization, structured JSON-LD schema, programmatic landing pages, and semantic content strategy that capture high-intent search demand.",
  },
];

const FILTER_PILLS: FilterCategory[] = ["Websites", "Apps", "SEO"];

export function SceneMarqueeFooter({
  settings,
  onNavigate,
  contactSection,
}: {
  settings: SiteSettings;
  onNavigate: (target: string) => void;
  contactSection?: React.ReactNode;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory | null>(null);

  const visibleSolutions = activeFilter
    ? SOLUTIONS.filter((item) => item.category === activeFilter)
    : SOLUTIONS;

  return (
    <section
      id="solutions"
      data-marquee-section
      className="relative overflow-hidden bg-[#F7F7F8] pt-12 sm:pt-20"
    >
      {/* Interactive Solution Filter Pills & Cards */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#0B0C0E]/[0.08] pt-12 sm:flex-row sm:items-center">
          <div>
            <p className="mf-font-mono mb-2 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#6B7280] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B0C0E]" />
              06 // AGENCY SOLUTIONS
            </p>
            <h2 className="text-[clamp(1.65rem,3.1vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.04em] text-[#0B0C0E]">
              Everything needed to launch &amp; grow.
            </h2>
          </div>

          {/* Interactive Filter Pills ("Websites", "Apps", "SEO") */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter agency solutions"
          >
            {FILTER_PILLS.map((pill) => {
              const selected = activeFilter === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActiveFilter(selected ? null : pill)}
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 active:scale-95 ${
                    selected
                      ? "border-[#0B0C0E] bg-[#0B0C0E] text-white shadow-[0_8px_20px_-8px_rgba(11,12,14,0.35)]"
                      : "border-[#0B0C0E]/10 bg-white text-[#0B0C0E] hover:border-[#0B0C0E]/35"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
            {activeFilter && (
              <button
                type="button"
                onClick={() => setActiveFilter(null)}
                className="cursor-pointer rounded-full px-3 py-2 text-[12px] font-medium text-[#6B7280] transition-colors hover:text-[#0B0C0E]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Filtered Agency Solution Cards */}
        <div
          className={`mt-8 grid gap-4 ${
            visibleSolutions.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
          }`}
        >
          {visibleSolutions.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#0B0C0E]/[0.08] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B0C0E]/25 hover:shadow-[0_20px_50px_-24px_rgba(11,12,14,0.16)] sm:p-7"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-3 py-1 text-[11.5px] font-medium text-[#0B0C0E]">
                    {item.category}
                  </span>
                  <span className="mf-font-mono text-[10.5px] tracking-[0.06em] text-[#6B7280]">
                    {item.metric}
                  </span>
                </div>
                <h3 className="text-[20px] leading-[1.2] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#6B7280]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#0B0C0E]/[0.06] pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate("#contact")}
                  className="cursor-pointer text-[12.5px] font-medium text-[#0B0C0E] transition-colors hover:text-[#6B7280]"
                >
                  Start a project
                </button>
                <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0C0E]" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Oversized Horizontal Scroll-Linked Marquee */}
      <div className="relative mt-20 border-y border-[#0B0C0E]/[0.08] bg-white py-12 sm:mt-28 sm:py-16">
        <div className="overflow-hidden whitespace-nowrap select-none">
          <div
            data-marquee-track-a
            className="mf-gpu inline-flex items-baseline gap-10 text-[clamp(3.25rem,8.8vw,8.25rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-[#0B0C0E]"
          >
            <span>{settings.brandName}</span>
            <span className="font-normal text-[#6B7280]">Websites · Apps · SEO</span>
            <span>Built to Scale</span>
            <span aria-hidden="true" className="text-[#0B0C0E]/20">
              —
            </span>
            <span>{settings.brandName}</span>
            <span className="font-normal text-[#6B7280]">Websites · Apps · SEO</span>
            <span>Built to Scale</span>
          </div>
        </div>

        <div className="mt-3 overflow-hidden whitespace-nowrap select-none sm:mt-4">
          <div
            data-marquee-track-b
            className="mf-gpu inline-flex items-baseline gap-10 text-[clamp(2.25rem,5.5vw,5rem)] leading-[1] font-medium tracking-[-0.045em] text-[#6B7280]/60"
          >
            <span>Education &amp; EdTech</span>
            <span>·</span>
            <span>Fintech &amp; SaaS</span>
            <span>·</span>
            <span>Technical SEO Growth</span>
            <span>·</span>
            <span>Education &amp; EdTech</span>
            <span>·</span>
            <span>Fintech &amp; SaaS</span>
            <span>·</span>
            <span>Technical SEO Growth</span>
          </div>
        </div>
      </div>

      {/* Contact Us Section Placed Directly Above Footer */}
      {contactSection}

      {/* Editorial Footer */}
      <footer className="mx-auto max-w-[1400px] border-t border-[#0B0C0E]/[0.08] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate("#vision")}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              {settings.logoUrl ? (
                <Image
                  src={settings.logoUrl}
                  alt={settings.logoAlt}
                  width={32}
                  height={32}
                  unoptimized
                  className="h-8 w-8 rounded-full object-contain"
                />
              ) : (
                <MachinaMark className="h-8 w-8" />
              )}
              <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
                {settings.brandName}
              </span>
            </button>
            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.6] text-[#6B7280]">
              {settings.footerIntro ||
                "Digital product and growth studio designing conversion-focused websites, scalable apps, and technical SEO systems."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="mf-font-mono mb-3 text-[10.5px] tracking-[0.14em] text-[#6B7280] uppercase">
                Navigation
              </p>
              <ul className="space-y-2 text-[13px] font-medium text-[#0B0C0E]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#vision")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Vision
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#tech")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Cutting-edge tech
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#projects")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#videos")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Videos
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#adapted")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Adapted to
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("#contact")}
                    className="cursor-pointer transition-colors hover:text-[#6B7280]"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="mf-font-mono mb-3 text-[10.5px] tracking-[0.14em] text-[#6B7280] uppercase">
                Services
              </p>
              <ul className="space-y-2 text-[13px] text-[#6B7280]">
                <li>Websites &amp; Design Systems</li>
                <li>Web &amp; Mobile Apps</li>
                <li>Technical &amp; Growth SEO</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mf-font-mono mb-3 text-[10.5px] tracking-[0.14em] text-[#6B7280] uppercase">
                Start a Project
              </p>
              <button
                type="button"
                onClick={() => onNavigate("#contact")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0B0C0E]/12 bg-white px-4 py-2 text-[13px] font-medium text-[#0B0C0E] transition-colors hover:bg-[#0B0C0E] hover:text-white"
              >
                Book a Discovery Call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <div className="mt-3 space-y-1 text-[12px] text-[#6B7280]">
                {settings.email && (
                  <a className="block hover:text-[#0B0C0E]" href={`mailto:${settings.email}`}>
                    {settings.email}
                  </a>
                )}
                {settings.phone && (
                  <a className="block hover:text-[#0B0C0E]" href={`tel:${settings.phone}`}>
                    {settings.phone}
                  </a>
                )}
                {settings.location && <p>{settings.location}</p>}
                {settings.socialLinks.length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                    {settings.socialLinks.map((link) => (
                      <a
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#0B0C0E]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#0B0C0E]/[0.08] pt-6 text-[12px] text-[#6B7280] sm:flex-row sm:items-center">
          <p>{settings.copyrightText || `© ${settings.brandName}. All rights reserved.`}</p>
          <p className="mf-font-mono text-[11px] tracking-[0.06em]">
            WEBSITES · APPS · TECHNICAL SEO
          </p>
        </div>
      </footer>
    </section>
  );
}
