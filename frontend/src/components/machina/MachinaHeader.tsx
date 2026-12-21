"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Command, Moon, Search, Sun, X } from "lucide-react";
import type { SiteSettings } from "@/types/content";
import { useThemeMode } from "@/providers/theme-provider";
import { MachinaMark } from "./MachinaMark";

export type NavTabId = "vision" | "tech" | "projects" | "videos" | "adapted" | "contact";

interface NavTab {
  id: NavTabId;
  label: string;
  target: string;
}

const NAV_TABS: NavTab[] = [
  { id: "vision", label: "Vision", target: "#vision" },
  { id: "tech", label: "Cutting-edge tech", target: "#tech" },
  { id: "projects", label: "Projects", target: "#projects" },
  { id: "videos", label: "Videos", target: "#videos" },
  { id: "adapted", label: "Adapted to", target: "#adapted" },
  { id: "contact", label: "Contact", target: "#contact" },
];

const QUICK_JUMP_ITEMS = [
  { label: "Vision — Intelligence that feels", section: "#vision", tag: "Scene 01" },
  { label: "Cutting-Edge Tech — Websites, Apps & SEO", section: "#tech", tag: "Scene 02" },
  { label: "Selected Projects — Education, Fintech & SaaS", section: "#projects", tag: "Scene 03" },
  { label: "Studio videos — Ideas in motion", section: "#videos", tag: "Scene 04" },
  { label: "Measured Agency Impact (98% / 120+ / 99+)", section: "#metrics", tag: "Scene 05" },
  { label: "Building tomorrow, today — Core Disciplines", section: "#adapted", tag: "Scene 06" },
  { label: "Agency Solutions — Websites, Apps & SEO", section: "#solutions", tag: "Scene 07" },
  { label: "Contact Us — Start Your Project", section: "#contact", tag: "Scene 08" },
];

export function MachinaHeader({
  settings,
  activeTab,
  onNavigate,
}: {
  settings: SiteSettings;
  activeTab: NavTabId;
  onNavigate: (target: string, tabId?: NavTabId) => void;
}) {
  const { theme, toggleTheme } = useThemeMode();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pillStyle, setPillStyle] = useState<{ x: number; width: number; ready: boolean }>({
    x: 0,
    width: 0,
    ready: false,
  });

  const groupRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<NavTabId, HTMLButtonElement | null>>({
    vision: null,
    tech: null,
    projects: null,
    videos: null,
    adapted: null,
    contact: null,
  });
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const measureActivePill = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    const containerEl = groupRef.current;
    if (!activeEl || !containerEl) return;
    setPillStyle({
      x: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    measureActivePill();
  }, [measureActivePill]);

  useEffect(() => {
    window.addEventListener("resize", measureActivePill);
    return () => window.removeEventListener("resize", measureActivePill);
  }, [measureActivePill]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = requestAnimationFrame(() => searchInputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const filteredItems = QUICK_JUMP_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      item.tag.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3">
          {/* Left: MachinaFusion Mark + Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate("#vision", "vision")}
            className="mf-glass-pill pointer-events-auto flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-left transition-transform duration-200 hover:scale-[1.015] active:scale-[0.985]"
            aria-label={`${settings.brandName} home`}
          >
            {settings.logoUrl ? (
              <Image
                src={settings.logoUrl}
                alt={settings.logoAlt}
                width={28}
                height={28}
                unoptimized
                className="h-7 w-7 shrink-0 rounded-full object-contain"
              />
            ) : (
              <MachinaMark className="h-7 w-7 shrink-0" />
            )}
            <span className="text-[14px] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
              {settings.brandName}
            </span>
          </button>

          {/* Center: Floating Pill Group with Sliding Active Dark Pill */}
          <nav
            aria-label="Primary sections"
            className="mf-glass-pill pointer-events-auto hidden items-center rounded-full p-1 md:flex"
          >
            <div ref={groupRef} className="relative flex items-center gap-0.5">
              {/* GPU-composited sliding dark pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-[#0B0C0E] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${pillStyle.x}px, 0, 0)`,
                  width: pillStyle.width ? `${pillStyle.width}px` : "0px",
                  opacity: pillStyle.ready ? 1 : 0,
                }}
              />
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    onClick={() => onNavigate(tab.target, tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[-0.015em] transition-colors duration-200 ${
                      isActive ? "text-white" : "text-[#6B7280] hover:text-[#0B0C0E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Right: Search Icon Button + Pill CTA */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="mf-glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#0B0C0E] transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
              className="mf-glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#0B0C0E] transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95"
            >
              <Search className="h-4 w-4 stroke-[1.9]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("#solutions")}
              className="group flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#0B0C0E] px-4 text-[13px] font-medium tracking-[-0.015em] text-white shadow-[0_10px_24px_-8px_rgba(11,12,14,0.35)] transition-all duration-200 hover:bg-[#1A1D22] active:scale-[0.98] sm:px-5"
            >
              <span>Explore Solutions</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Mobile Compact Floating Pill Nav */}
        <nav
          aria-label="Mobile section navigation"
          className="mf-glass-pill pointer-events-auto mx-auto mt-2.5 flex w-fit items-center gap-1 rounded-full p-1 md:hidden"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.target, tab.id)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive ? "bg-[#0B0C0E] text-white" : "text-[#6B7280]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Lightweight Command Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0B0C0E]/25 px-4 pt-24 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Search ${settings.brandName} scenes and capabilities`}
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#0B0C0E]/10 bg-white/95 p-3 shadow-[0_32px_80px_-20px_rgba(11,12,14,0.28)] backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-[#0B0C0E]/[0.07] bg-[#F7F7F8] px-3.5 py-2.5">
              <Search className="h-4 w-4 text-[#6B7280]" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to Vision, Next-Gen Engineering, Hardware..."
                className="w-full bg-transparent text-[14px] text-[#0B0C0E] placeholder:text-[#6B7280] focus:outline-none"
              />
              <span className="mf-font-mono hidden items-center gap-1 rounded-md border border-[#0B0C0E]/10 bg-white px-1.5 py-0.5 text-[10px] text-[#6B7280] sm:inline-flex">
                <Command className="h-2.5 w-2.5" />K
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-[#6B7280] hover:bg-[#0B0C0E]/5 hover:text-[#0B0C0E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-2 space-y-1">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <button
                    key={item.section}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      onNavigate(item.section);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#F7F7F8]"
                  >
                    <span className="text-[13.5px] font-medium text-[#0B0C0E]">{item.label}</span>
                    <span className="mf-font-mono rounded-full border border-[#0B0C0E]/10 px-2.5 py-0.5 text-[10px] text-[#6B7280]">
                      {item.tag}
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-3.5 py-5 text-center text-[13px] text-[#6B7280]">
                  No matching modules found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
