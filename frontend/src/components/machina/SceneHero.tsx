"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { useThemeMode } from "@/providers/theme-provider";

const HERO_PILLS = [
  { label: "Algorithms", target: "#metrics" },
  { label: "AI", target: "#tech" },
  { label: "Robotics", target: "#adapted" },
] as const;

interface Node3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  accent: boolean;
}

export function SceneHero({
  brandName,
  onNavigate,
}: {
  brandName: string;
  onNavigate: (target: string) => void;
}) {
  const { theme } = useThemeMode();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  });

  // High-FPS 3D-projected synaptic neural constellation & energy field.
  // Pauses automatically when scrolled out of view or when prefers-reduced-motion is active.
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    // Deterministic seeded 3D nodes distributed diagonally along the fingertip bridge
    const nodeCount = 34;
    const nodes: Node3D[] = Array.from({ length: nodeCount }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin((i + 7) * 78.233) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin((i + 19) * 39.425) * 43758.5453;
      const r3 = s3 - Math.floor(s3);

      const spread = (r1 - 0.5) * 2.2;
      return {
        x: spread * 210,
        y: -spread * 44 + (r2 - 0.5) * 115,
        z: (r3 - 0.5) * 140,
        vx: (r2 - 0.5) * 0.14,
        vy: (r3 - 0.5) * 0.12,
        vz: (r1 - 0.5) * 0.14,
        size: i % 5 === 0 ? 2.6 : 1.5 + r2 * 1.1,
        accent: i % 3 === 0,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawConstellation = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      // Smooth pointer damping
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      const cx = w * 0.5 + p.x * 16;
      const cy = h * 0.49 + p.y * 10;

      // Soft luminous cyan-silver core aura at fingertip bridge
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(w, h) * 0.42);
      aura.addColorStop(0, "rgba(14, 165, 233, 0.22)");
      aura.addColorStop(0.26, "rgba(56, 189, 248, 0.10)");
      aura.addColorStop(0.6, "rgba(11, 12, 14, 0.03)");
      aura.addColorStop(1, "rgba(247, 247, 248, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Subtle concentric radar / synaptic pulse rings
      for (let i = 0; i < 3; i++) {
        const pulse = (t * 0.28 + i * 0.333) % 1;
        const radius = 16 + pulse * Math.min(w, h) * 0.34;
        const alpha = (1 - pulse) * 0.22;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          i === 0
            ? `rgba(14, 165, 233, ${alpha.toFixed(3)})`
            : `rgba(11, 12, 14, ${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = i === 0 ? 1.15 : 0.85;
        ctx.stroke();
      }

      // 3D rotation angles driven by time + subtle cursor tilt
      const rotY = t * 0.22 + p.x * 0.25;
      const rotX = Math.sin(t * 0.16) * 0.18 + p.y * 0.18;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const focal = 420;
      const scaleFactor = Math.min(1.25, Math.max(0.7, w / 860));

      const projected: Array<{
        x: number;
        y: number;
        depth: number;
        size: number;
        accent: boolean;
      }> = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = n.x * scaleFactor + Math.sin(t * 0.8 + i) * 7;
        const driftY = n.y * scaleFactor + Math.cos(t * 0.7 + i * 1.3) * 6;
        const driftZ = n.z * scaleFactor;

        // Rotate around Y then X
        const x1 = driftX * cosY - driftZ * sinY;
        const z1 = driftX * sinY + driftZ * cosY;
        const y2 = driftY * cosX - z1 * sinX;
        const z2 = driftY * sinX + z1 * cosX;

        const perspective = focal / (focal + z2 + 160);
        projected.push({
          x: cx + x1 * perspective,
          y: cy + y2 * perspective,
          depth: perspective,
          size: n.size * perspective,
          accent: n.accent,
        });
      }

      // Draw crisp neural constellation edges between nearby 3D projected nodes
      const maxDist = 118 * scaleFactor;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const strength = (1 - dist / maxDist) * Math.min(a.depth, b.depth);
            const isCyanEdge = a.accent && b.accent;
            ctx.strokeStyle = isCyanEdge
              ? `rgba(14, 165, 233, ${(strength * 0.42).toFixed(3)})`
              : `rgba(11, 12, 14, ${(strength * 0.19).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw constellation nodes
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.accent
          ? `rgba(14, 165, 233, ${(0.55 * pt.depth).toFixed(3)})`
          : `rgba(11, 12, 14, ${(0.48 * pt.depth).toFixed(3)})`;
        ctx.fill();
      }

      // Central luminous contact spark
      const sparkPulse = 0.82 + Math.sin(t * 2.4) * 0.18;
      const sparkGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24 * sparkPulse);
      sparkGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      sparkGrad.addColorStop(0.35, "rgba(56, 189, 248, 0.55)");
      sparkGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = sparkGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * sparkPulse, 0, Math.PI * 2);
      ctx.fill();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
    };

    resize();
    drawConstellation(0);

    if (reducedMotion) {
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    const tick = () => {
      if (isVisible && !document.hidden) {
        time += 0.016;
        drawConstellation(time);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F7F7F8] px-4 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-12"
    >
      {/* Subtle Architectural Backdrop Grid + Ambient Cool Glow */}
      <div
        aria-hidden="true"
        className="mf-hairline-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_36%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        data-hero-glow
        className="pointer-events-none absolute top-[44%] left-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(226,232,240,0.28)_42%,transparent_72%)] blur-2xl"
      />

      {/* Top Split Editorial Headline */}
      <div className="relative z-20 mx-auto w-full max-w-[1400px] pt-2 sm:pt-3">
        <div
          data-hero-eyebrow
          className="mf-gpu mb-4 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-[#6B7280] uppercase"
        >
          <span className="mf-font-mono flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0B0C0E]" />
            </span>
            MF // 01 — COGNITIVE TACTILE SYSTEMS
          </span>
          <span className="mf-font-mono hidden items-center gap-2 sm:inline-flex">
            <span className="h-1 w-1 rounded-full bg-[#0B0C0E]/40" />
            47.3769° N · 8.5417° E
          </span>
        </div>

        <h1 className="select-none">
          <span className="block overflow-hidden pb-1">
            <span
              data-hero-line-left
              className="mf-gpu block text-[clamp(3rem,8.8vw,8.25rem)] leading-[0.9] font-semibold tracking-[-0.055em] text-[#0B0C0E]"
            >
              {brandName}
            </span>
          </span>
          <span className="mt-1.5 block overflow-hidden pb-1 text-right sm:mt-2">
            <span
              data-hero-line-right
              className="mf-gpu block text-[clamp(2.2rem,6.4vw,6rem)] leading-[0.96] font-medium tracking-[-0.048em] text-[#0B0C0E]"
            >
              Intelligence{" "}
              <span className="bg-gradient-to-r from-[#4B5563] via-[#0B0C0E] to-[#6B7280] bg-clip-text font-normal text-transparent">
                that feels
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* Center Interactive Stage: Studio Human Hand <-> 3D Neural Constellation <-> Studio Robotic Hand */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] items-center justify-between py-2 sm:py-4">
        {/* Live 3D Neural Constellation Canvas Spanning the Convergence Zone */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 mx-auto h-[260px] w-full max-w-[920px] -translate-y-1/2 sm:h-[340px]">
          <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
        </div>

        {/* Central Synaptic Target Reticle & Telemetry Pill (Scales up on scroll) */}
        <div
          data-hero-synapse-core
          className="mf-gpu pointer-events-none absolute top-1/2 left-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        >
          <div className="h-12 w-12 rounded-full border border-sky-500/30 bg-white/30 shadow-[0_0_32px_rgba(14,165,233,0.28)] backdrop-blur-[2px] sm:h-16 sm:w-16" />
          <div className="mf-glass-pill mf-font-mono mt-14 hidden items-center gap-2 rounded-full px-3 py-1 text-[10px] tracking-[0.12em] text-[#0B0C0E] uppercase sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            <span>TACTILE SYNC · 0.04 MM</span>
          </div>
        </div>

        {/* LEFT VISUAL: Sculptural Human Hand Studio Render
            VIDEO / 3D R3F DROP-IN POINT:
            Replace <img> with <video autoPlay muted loop playsInline src="/media/human-hand.webm" />
            or a Three.js / React Three Fiber <HumanHandScene />. */}
        <div
          data-hero-hand-left
          className="mf-gpu relative z-10 -ml-6 w-[51%] max-w-[600px] sm:-ml-10 md:w-[47%]"
        >
          <div data-hero-float-left className="mf-gpu">
            <Image
              src={
                theme === "dark"
                  ? "/images/hero-human-hand-dark.png"
                  : "/images/hero-human-hand.jpg"
              }
              alt="Sculptural human hand reaching inward"
              width={1344}
              height={756}
              priority
              sizes="(max-width: 768px) 52vw, 47vw"
              className={`pointer-events-none h-auto w-full select-none ${theme === "light" ? "mix-blend-multiply" : ""} [mask-image:radial-gradient(ellipse_90%_84%_at_44%_50%,black_58%,transparent_98%)]`}
            />
          </div>
        </div>

        {/* RIGHT VISUAL: Articulated Robotic Hand Studio Render
            VIDEO / 3D R3F DROP-IN POINT:
            Replace <Image> with <video autoPlay muted loop playsInline src="/media/robotic-hand.webm" />
            or a Three.js / React Three Fiber <RoboticHandScene />. */}
        <div
          data-hero-hand-right
          className="mf-gpu relative z-10 -mr-6 w-[51%] max-w-[600px] translate-y-2 sm:-mr-10 md:w-[47%]"
        >
          <div data-hero-float-right className="mf-gpu">
            <Image
              src={
                theme === "dark"
                  ? "/images/hero-robot-hand-dark.png"
                  : "/images/hero-robot-hand.jpg"
              }
              alt="Articulated ceramic and titanium robotic hand reaching inward"
              width={1344}
              height={756}
              priority
              sizes="(max-width: 768px) 52vw, 47vw"
              className={`pointer-events-none h-auto w-full select-none ${theme === "light" ? "mix-blend-multiply" : ""} [mask-image:radial-gradient(ellipse_90%_84%_at_56%_50%,black_58%,transparent_98%)]`}
            />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Bar: Mission Copy + Scroll Cue + Category Pills */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-5 border-t border-[#0B0C0E]/[0.08] pt-5 sm:flex-row sm:items-end">
        <p className="max-w-md text-[14px] leading-[1.55] font-normal tracking-[-0.01em] text-[#6B7280] sm:text-[15.5px]">
          Bridging the gap between humanity and robotics for a safer, more connected future.
        </p>

        {/* Subtle Animated Scroll Cue */}
        <button
          type="button"
          onClick={() => onNavigate("#tech")}
          className="group mf-font-mono hidden cursor-pointer items-center gap-2 text-[10.5px] tracking-[0.14em] text-[#6B7280] uppercase transition-colors hover:text-[#0B0C0E] lg:inline-flex"
        >
          <span>Scroll to engage</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B0C0E]/12 bg-white transition-transform duration-300 group-hover:translate-y-0.5">
            <ArrowDown className="h-3 w-3" />
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {HERO_PILLS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => onNavigate(pill.target)}
              className="mf-glass-pill cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-medium tracking-[-0.01em] text-[#0B0C0E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B0C0E] hover:text-white active:scale-95"
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
