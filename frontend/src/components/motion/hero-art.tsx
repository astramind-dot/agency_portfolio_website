"use client";

import { useEffect, useRef } from "react";

export function HeroArt() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const orbitOneRef = useRef<HTMLDivElement>(null);
  const orbitTwoRef = useRef<HTMLDivElement>(null);
  const orbitThreeRef = useRef<HTMLDivElement>(null);
  const starOneRef = useRef<HTMLDivElement>(null);
  const starTwoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let time = 0;
    let targetNx = 0;
    let targetNy = 0;
    let nx = 0;
    let ny = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const span = Math.max(window.innerWidth * 0.45, 320);
      targetNx = Math.max(-1.2, Math.min(1.2, (e.clientX - cx) / span));
      targetNy = Math.max(-1.2, Math.min(1.2, (e.clientY - cy) / span));
    };

    const onMouseLeave = () => {
      targetNx = 0;
      targetNy = 0;
    };

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      time += dt;

      nx += (targetNx - nx) * 0.075;
      ny += (targetNy - ny) * 0.075;

      // Keep all text (.hero-core, .hero-art-note) completely still; move rings, orbits & stars
      if (ringRef.current) {
        const px = nx * 8;
        const py = ny * 8;
        const rot = time * 6;
        ringRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rot}deg)`;
      }

      if (orbitOneRef.current) {
        const rot = -34 + time * 9 + nx * 12;
        const px = nx * 10;
        const py = ny * 10;
        orbitOneRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rot}deg)`;
      }

      if (orbitTwoRef.current) {
        const rot = 34 - time * 7 + ny * 12;
        const px = -nx * 9;
        const py = ny * 9;
        orbitTwoRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rot}deg)`;
      }

      if (orbitThreeRef.current) {
        const rot = 90 + time * 5.5 + (nx - ny) * 9;
        const px = nx * 7;
        const py = -ny * 7;
        orbitThreeRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rot}deg)`;
      }

      if (starOneRef.current) {
        const sx = Math.sin(time * 1.1) * 5 + nx * 18;
        const sy = Math.cos(time * 0.9) * 5 + ny * 18;
        const srot = time * 26 + nx * 35;
        const sscale = 1 + Math.sin(time * 2.1) * 0.08 + Math.hypot(nx, ny) * 0.08;
        starOneRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) rotate(${srot}deg) scale(${sscale})`;
      }

      if (starTwoRef.current) {
        const sx = Math.cos(time * 0.95) * 5 - nx * 16;
        const sy = Math.sin(time * 1.15) * 5 - ny * 16;
        const srot = -time * 22 + ny * 35;
        const sscale = 1 + Math.cos(time * 1.9) * 0.08 + Math.hypot(nx, ny) * 0.08;
        starTwoRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) rotate(${srot}deg) scale(${sscale})`;
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-art" aria-label="Abstract orbit illustration">
      <div ref={ringRef} className="hero-art-ring" aria-hidden="true">
        <span className="hero-ring-bead" />
      </div>
      <div ref={starOneRef} className="hero-art-star star-one" aria-hidden="true">
        ✳
      </div>
      <div ref={orbitOneRef} className="hero-orbit orbit-one" aria-hidden="true">
        <span className="hero-orbit-dot dot-coral" />
      </div>
      <div ref={orbitTwoRef} className="hero-orbit orbit-two" aria-hidden="true">
        <span className="hero-orbit-dot dot-ink" />
      </div>
      <div ref={orbitThreeRef} className="hero-orbit orbit-three" aria-hidden="true">
        <span className="hero-orbit-dot dot-lime" />
      </div>
      <div className="hero-core">
        <span>ASTRA</span>
        <b>∞</b>
        <small>DIGITAL STUDIO</small>
      </div>
      <div className="hero-art-note note-one">
        A clearer
        <br />
        way forward
      </div>
      <div className="hero-art-note note-two">
        Curiosity
        <br />
        in motion
      </div>
      <span ref={starTwoRef} className="hero-art-star star-two" aria-hidden="true">
        ✳
      </span>
    </div>
  );
}
