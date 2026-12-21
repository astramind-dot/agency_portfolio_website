"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import { MachinaHeader, type NavTabId } from "./MachinaHeader";
import { SceneHero } from "./SceneHero";
import { SceneViewport } from "./SceneViewport";
import { SceneProjects } from "./SceneProjects";
import { SceneMetrics } from "./SceneMetrics";
import { SceneHardware } from "./SceneHardware";
import { SceneMarqueeFooter } from "./SceneMarqueeFooter";
import { SceneContact } from "./SceneContact";

export function MachinaLanding() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeTab, setActiveTab] = useState<NavTabId>("vision");

  const handleNavigate = useCallback((target: string, tabId?: NavTabId) => {
    if (tabId) {
      setActiveTab(tabId);
    }

    const el = document.querySelector(target);
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: 0, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    // Dynamically import GSAP, ScrollTrigger, and Lenis on the client to avoid SSR window access and shrink the initial JS bundle.
    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: LenisClass }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);

      if (cancelled || !root.isConnected) return;

      gsap.registerPlugin(ScrollTrigger);

      // Initialize Lenis only when motion is allowed
      let lenisInstance: Lenis | null = null;
      let tickerHandler: ((time: number) => void) | null = null;

      if (!reducedMotion) {
        lenisInstance = new LenisClass({
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.5,
        });
        lenisRef.current = lenisInstance;
        lenisInstance.on("scroll", ScrollTrigger.update);

        // Convert GSAP's ticker time (seconds) to milliseconds for Lenis and disable lagSmoothing to keep scroll-linked triggers in sync.
        tickerHandler = (time: number) => {
          lenisInstance?.raf(time * 1000);
        };
        gsap.ticker.add(tickerHandler);
        gsap.ticker.lagSmoothing(0);
      }

      const ctx = gsap.context(() => {
        // Active Navigation Pill Sync
        const sections: Array<{ selector: string; tab: NavTabId }> = [
          { selector: "#vision", tab: "vision" },
          { selector: "#tech", tab: "tech" },
          { selector: "#projects", tab: "projects" },
          { selector: "#adapted", tab: "adapted" },
          { selector: "#contact", tab: "contact" },
        ];

        sections.forEach(({ selector, tab }) => {
          const el = root.querySelector(selector);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: "top 42%",
            end: "bottom 42%",
            onEnter: () => setActiveTab(tab),
            onEnterBack: () => setActiveTab(tab),
          });
        });

        if (reducedMotion) {
          // Ensure resting positions are crisp and legible without motion
          gsap.set("[data-viewport-title-a]", { autoAlpha: 0 });
          gsap.set("[data-viewport-title-b]", { autoAlpha: 1 });
          gsap.set("[data-word-today]", { color: "#0B0C0E" });
          return;
        }

        // ------------------------------------------------------------------
        // SCENE 1: Entrance Reveal + Continuous Float + Scroll Convergence
        // ------------------------------------------------------------------
        const heroIntroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        heroIntroTl
          .fromTo(
            "[data-hero-eyebrow]",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            0,
          )
          .fromTo(
            "[data-hero-line-left]",
            { yPercent: 105 },
            { yPercent: 0, duration: 0.9 },
            0.06,
          )
          .fromTo(
            "[data-hero-line-right]",
            { yPercent: 105 },
            { yPercent: 0, duration: 0.9 },
            0.16,
          )
          .fromTo(
            "[data-hero-float-left]",
            { x: -48, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.05 },
            0.12,
          )
          .fromTo(
            "[data-hero-float-right]",
            { x: 48, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.05 },
            0.12,
          )
          .fromTo(
            "[data-hero-synapse-core]",
            { scale: 0.78, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.9 },
            0.35,
          );

        // Subtle continuous weightless levitation on inner hand layers
        gsap.to("[data-hero-float-left]", {
          y: -8,
          rotate: 0.8,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.1,
        });

        gsap.to("[data-hero-float-right]", {
          y: 8,
          rotate: -0.8,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.3,
        });

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#vision",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        heroTl
          .to("[data-hero-line-left]", { x: "-6vw", opacity: 0.35, ease: "none" }, 0)
          .to("[data-hero-line-right]", { x: "6vw", opacity: 0.35, ease: "none" }, 0)
          .fromTo(
            "[data-hero-hand-left]",
            { x: "0vw", scale: 1, rotate: 0 },
            { x: "8vw", scale: 1.05, rotate: 1.6, ease: "none" },
            0,
          )
          .fromTo(
            "[data-hero-hand-right]",
            { x: "0vw", scale: 1, rotate: 0 },
            { x: "-8vw", scale: 1.05, rotate: -1.6, ease: "none" },
            0,
          )
          .to(
            "[data-hero-synapse-core]",
            { scale: 1.16, y: -12, ease: "none" },
            0,
          );

        // ------------------------------------------------------------------
        // SCENE 2: Rounded-3xl Viewport Scale & Title Cross-Fade (Desktop)
        // ------------------------------------------------------------------
        const viewportMm = gsap.matchMedia();
        viewportMm.add("(min-width: 1024px)", () => {
          const viewportTl = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-viewport-section]",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.7,
            },
          });

          viewportTl
            .fromTo(
              "[data-viewport-card]",
              { scale: 0.88, y: 20 },
              { scale: 1, y: 0, ease: "none" },
              0,
            )
            .fromTo(
              "[data-viewport-title-a]",
              { opacity: 1, y: 0, scale: 1 },
              { opacity: 0, y: -24, scale: 1.04, ease: "power1.inOut" },
              0.08,
            )
            .fromTo(
              "[data-viewport-title-b]",
              { opacity: 0, y: 24, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, ease: "power1.out" },
              0.38,
            );
        });

        // SCENE 3 (`#projects`) scroll-slide choreography is owned by SceneProjects.tsx
        // so filter switches cleanly rebuild left/right ScrollTriggers.

        // ------------------------------------------------------------------
        // SCENE 3: Metrics Band — Ambient Parallax & GPU Progress Sliders
        // ------------------------------------------------------------------
        gsap.to("[data-metrics-glow-a]", {
          y: 48,
          x: 24,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-metrics-section]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to("[data-metrics-glow-b]", {
          y: -48,
          x: -24,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-metrics-section]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        const metricRows = gsap.utils.toArray<HTMLElement>("[data-metric-row]", root);
        metricRows.forEach((row) => {
          const fill = row.querySelector<HTMLElement>("[data-metric-fill]");
          const knob = row.querySelector<HTMLElement>("[data-metric-knob]");
          const track = row.querySelector<HTMLElement>("[data-metric-track]");
          const targetScale = Number(row.dataset.targetScale || 0.85);
          const thumbEnd = Number(row.dataset.thumbEnd || 75);

          if (!fill || !knob || !track) return;

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              end: "top 28%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          rowTl.fromTo(fill, { scaleX: 0.14 }, { scaleX: targetScale, ease: "none" }, 0).fromTo(
            knob,
            { x: 0 },
            {
              x: () => Math.max(24, (track.clientWidth - 76) * (thumbEnd / 100)),
              ease: "none",
            },
            0,
          );
        });

        // ------------------------------------------------------------------
        // SCENE 4: Hardware Deck Fan-Out & Contrast Emphasis Shift
        // ------------------------------------------------------------------
        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-hardware-card]", root);

          const hwTl = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-hardware-section]",
              start: "top top",
              end: "72% bottom",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });

          hwTl
            .to("[data-word-tomorrow]", { color: "#9CA3AF", ease: "none" }, 0.15)
            .to("[data-word-today]", { color: "#0B0C0E", ease: "none" }, 0.15);

          cards.forEach((card, idx) => {
            const fanX = Number(card.dataset.fanX || 0);
            const fanY = Number(card.dataset.fanY || 0);
            const fanRotate = Number(card.dataset.fanRotate || 0);
            const stackOffset = Number(card.dataset.stackOffset || 0);

            hwTl.fromTo(
              card,
              {
                x: stackOffset * 0.75,
                y: Math.abs(idx - 2) * 9,
                rotate: (idx - 2) * 1.6,
                scale: 1 - Math.abs(idx - 2) * 0.035,
              },
              {
                x: () => {
                  const spreadFactor = Math.min(1, Math.max(0.76, window.innerWidth / 1280));
                  return fanX * spreadFactor;
                },
                y: fanY,
                rotate: fanRotate,
                scale: 1,
                ease: "power1.out",
              },
              0,
            );
          });
        });

        // ------------------------------------------------------------------
        // SCENE 5: Oversized Scroll-Linked Horizontal Marquee
        // ------------------------------------------------------------------
        const marqueeTl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-marquee-section]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        marqueeTl
          .fromTo("[data-marquee-track-a]", { xPercent: 0 }, { xPercent: -26, ease: "none" }, 0)
          .fromTo("[data-marquee-track-b]", { xPercent: -20 }, { xPercent: 4, ease: "none" }, 0);
      }, root);

      cleanupFn = () => {
        ctx.revert();
        if (tickerHandler) {
          gsap.ticker.remove(tickerHandler);
        }
        lenisInstance?.destroy();
        lenisRef.current = null;
      };
    })();

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="mf-page min-h-screen bg-[#F7F7F8] text-[#0B0C0E]">
      <MachinaHeader activeTab={activeTab} onNavigate={handleNavigate} />
      <main>
        <SceneHero onNavigate={handleNavigate} />
        <SceneViewport />
        <SceneProjects />
        <SceneMetrics />
        <SceneHardware />
        <SceneMarqueeFooter
          onNavigate={handleNavigate}
          contactSection={<SceneContact />}
        />
      </main>
    </div>
  );
}
