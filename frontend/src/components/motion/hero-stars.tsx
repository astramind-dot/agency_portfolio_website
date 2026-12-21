"use client";

import { useEffect, useRef } from "react";

type AmbientKind = "dot" | "cross" | "spark4";

interface AmbientStar {
  nx: number;
  ny: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  driftRadius: number;
  driftSpeed: number;
  depth: number;
  kind: AmbientKind;
  tint: "ink" | "coral" | "olive";
}

interface ConstellationNode {
  rx: number;
  ry: number;
  radius: number;
  style: "dot" | "ring" | "spark4" | "spark8";
  phase: number;
}

const BIG_DIPPER_NODES: ConstellationNode[] = [
  { rx: 0.095, ry: 0.195, radius: 3.2, style: "spark4", phase: 0.2 },
  { rx: 0.118, ry: 0.15, radius: 2.2, style: "dot", phase: 1.1 },
  { rx: 0.145, ry: 0.172, radius: 3.4, style: "spark4", phase: 2.0 },
  { rx: 0.168, ry: 0.215, radius: 2.5, style: "ring", phase: 2.8 },
  { rx: 0.196, ry: 0.198, radius: 2.4, style: "dot", phase: 3.5 },
  { rx: 0.206, ry: 0.135, radius: 6.8, style: "spark8", phase: 4.3 },
  { rx: 0.174, ry: 0.154, radius: 2.6, style: "ring", phase: 5.1 },
  // Lower branch tail visible in reference
  { rx: 0.098, ry: 0.295, radius: 2.8, style: "spark4", phase: 1.7 },
  { rx: 0.132, ry: 0.34, radius: 2.1, style: "dot", phase: 2.5 },
  { rx: 0.162, ry: 0.312, radius: 3.2, style: "spark4", phase: 3.9 },
];

const BIG_DIPPER_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 3],
  [0, 7],
  [7, 8],
  [8, 9],
  [2, 7],
];

const UPPER_RIGHT_NODES: ConstellationNode[] = [
  { rx: 0.87, ry: 0.105, radius: 3.0, style: "spark4", phase: 0.4 },
  { rx: 0.892, ry: 0.148, radius: 2.1, style: "dot", phase: 1.6 },
  { rx: 0.908, ry: 0.128, radius: 2.3, style: "ring", phase: 2.4 },
  { rx: 0.901, ry: 0.225, radius: 4.2, style: "spark4", phase: 3.3 },
  { rx: 0.892, ry: 0.285, radius: 2.1, style: "dot", phase: 4.4 },
];

const UPPER_RIGHT_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 4],
];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  rotation: number,
  { fill, stroke, lineWidth = 0.8 }: { fill?: string; stroke?: string; lineWidth?: number },
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 4) * i;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rotation: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.85;

  // Main 4 long rays
  ctx.beginPath();
  ctx.moveTo(0, -outerR);
  ctx.lineTo(0, outerR);
  ctx.moveTo(-outerR, 0);
  ctx.lineTo(outerR, 0);
  ctx.stroke();

  // Secondary 4 diagonal rays
  const diag = outerR * 0.56;
  ctx.beginPath();
  ctx.moveTo(-diag, -diag);
  ctx.lineTo(diag, diag);
  ctx.moveTo(diag, -diag);
  ctx.lineTo(-diag, diag);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.3, outerR * 0.18), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCompassRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  time: number,
  mouseTilt: number,
  proximityBoost: number,
) {
  const orbitScale = 1 + proximityBoost * 0.06;
  ctx.save();
  ctx.translate(cx, cy);

  // Outer subtle guide circle
  ctx.save();
  ctx.rotate(time * 0.1 + mouseTilt * 0.2);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.18 * orbitScale, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(23, 26, 22, ${0.12 + proximityBoost * 0.1})`;
  ctx.lineWidth = 0.8;
  ctx.setLineDash([3, 5]);
  ctx.stroke();
  ctx.restore();

  // Tilted elliptical orbital ring 1
  const rx1 = radius * 1.68 * orbitScale;
  const ry1 = radius * 0.62 * orbitScale;
  const tilt1 = -0.5 + Math.sin(time * 0.22) * 0.05 + mouseTilt * 0.15;

  ctx.save();
  ctx.rotate(tilt1);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx1, ry1, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(23, 26, 22, ${0.28 + proximityBoost * 0.2})`;
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Orbiting planet dots on ring 1
  const p1Angle = time * 0.45 + 0.7;
  const p1x = Math.cos(p1Angle) * rx1;
  const p1y = Math.sin(p1Angle) * ry1;
  ctx.beginPath();
  ctx.arc(p1x, p1y, 3.3, 0, Math.PI * 2);
  ctx.fillStyle = "#f2f1eb";
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 26, 22, 0.55)";
  ctx.lineWidth = 0.9;
  ctx.stroke();

  const p2Angle = time * 0.45 + 3.6;
  ctx.beginPath();
  ctx.arc(Math.cos(p2Angle) * rx1, Math.sin(p2Angle) * ry1, 2.0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(23, 26, 22, 0.55)";
  ctx.fill();
  ctx.restore();

  // Tilted elliptical orbital ring 2
  const rx2 = radius * 1.54 * orbitScale;
  const ry2 = radius * 0.56 * orbitScale;
  const tilt2 = 0.48 + Math.cos(time * 0.18) * 0.05 - mouseTilt * 0.12;

  ctx.save();
  ctx.rotate(tilt2);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx2, ry2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(23, 26, 22, ${0.24 + proximityBoost * 0.18})`;
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Bright 8-point star orbiting ring 2
  const sAngle = -time * 0.34 - 0.55;
  const sx = Math.cos(sAngle) * rx2;
  const sy = Math.sin(sAngle) * ry2;
  drawEightPointStar(
    ctx,
    sx,
    sy,
    7.5 + proximityBoost * 2.5,
    time * 0.4,
    `rgba(23, 26, 22, ${0.55 + proximityBoost * 0.3})`,
  );
  ctx.restore();

  // Central faceted 8-point compass star
  const starRot = Math.sin(time * 0.35) * 0.08 + mouseTilt * 0.25;
  ctx.save();
  ctx.rotate(starRot);

  // Minor diagonal rays
  const minorOuter = radius * 0.52;
  const minorWidth = radius * 0.1;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(Math.PI / 4 + (i * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(0, -minorOuter);
    ctx.lineTo(minorWidth, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = "rgba(23, 26, 22, 0.32)";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -minorOuter);
    ctx.lineTo(-minorWidth, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = "#f2f1eb";
    ctx.fill();
    ctx.strokeStyle = "rgba(23, 26, 22, 0.55)";
    ctx.lineWidth = 0.75;
    ctx.stroke();
    ctx.restore();
  }

  // Major cardinal rays (faceted engraving style)
  const majorOuter = radius * 0.98;
  const majorWidth = radius * 0.16;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);

    // Dark shaded right half
    ctx.beginPath();
    ctx.moveTo(0, -majorOuter);
    ctx.lineTo(majorWidth, -majorWidth);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = `rgba(23, 26, 22, ${0.58 + proximityBoost * 0.22})`;
    ctx.fill();

    // Light left half with crisp border
    ctx.beginPath();
    ctx.moveTo(0, -majorOuter);
    ctx.lineTo(-majorWidth, -majorWidth);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = "#f4f3ed";
    ctx.fill();
    ctx.strokeStyle = `rgba(23, 26, 22, ${0.65 + proximityBoost * 0.25})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
}

export function HeroStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const limeGlowRef = useRef<HTMLDivElement>(null);
  const coralGlowRef = useRef<HTMLDivElement>(null);
  const warmGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let time = 0;

    const mouse = {
      x: null as number | null,
      y: null as number | null,
      smoothX: 0,
      smoothY: 0,
      normX: 0,
      normY: 0,
      targetNormX: 0,
      targetNormY: 0,
      radius: 175,
    };

    const createAmbientStars = (count: number): AmbientStar[] => {
      const list: AmbientStar[] = [];
      for (let i = 0; i < count; i++) {
        const nx = Math.random();
        const ny = Math.random();
        const rKind = Math.random();
        const kind: AmbientKind = rKind > 0.72 ? (rKind > 0.86 ? "spark4" : "cross") : "dot";
        const rTint = Math.random();
        const tint = rTint > 0.9 ? "coral" : rTint > 0.8 ? "olive" : "ink";
        list.push({
          nx,
          ny,
          x: nx * width,
          y: ny * height,
          vx: 0,
          vy: 0,
          size: kind === "dot" ? Math.random() * 1.4 + 0.8 : Math.random() * 2.2 + 1.5,
          baseAlpha: Math.random() * 0.32 + 0.16,
          twinkleSpeed: Math.random() * 1.5 + 0.8,
          phase: Math.random() * Math.PI * 2,
          driftRadius: Math.random() * 10 + 4,
          driftSpeed: Math.random() * 0.45 + 0.2,
          depth: Math.random() * 18 + 6,
          kind,
          tint,
        });
      }
      return list;
    };

    let ambientStars: AmbientStar[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 760 ? 38 : 68;
      ambientStars = createAmbientStars(count);
    };

    const displacePoint = (bx: number, by: number, depth: number) => {
      let x = bx + mouse.normX * depth;
      let y = by + mouse.normY * depth;
      let boost = 0;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = x - mouse.smoothX;
        const dy = y - mouse.smoothY;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0.001) {
          const force = (1 - dist / mouse.radius) ** 1.4;
          x += (dx / dist) * force * 20;
          y += (dy / dist) * force * 20;
          boost = force;
        }
      }
      return { x, y, boost };
    };

    const drawConstellation = (
      nodes: ConstellationNode[],
      edges: Array<[number, number]>,
      depth: number,
      t: number,
      alphaScale: number,
    ) => {
      const pts = nodes.map((node) => {
        const floatX = Math.sin(t * 0.55 + node.phase) * 3.5;
        const floatY = Math.cos(t * 0.48 + node.phase * 1.3) * 3.5;
        const bx = node.rx * width + floatX;
        const by = node.ry * height + floatY;
        return {
          ...node,
          ...displacePoint(bx, by, depth),
        };
      });

      // Edges
      ctx.save();
      for (const [a, b] of edges) {
        const pa = pts[a];
        const pb = pts[b];
        const edgeBoost = Math.max(pa.boost, pb.boost);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(23, 26, 22, ${(0.34 + edgeBoost * 0.32) * alphaScale})`;
        ctx.lineWidth = 0.75 + edgeBoost * 0.4;
        ctx.stroke();
      }
      ctx.restore();

      // Star vertices
      for (const pt of pts) {
        const twinkle = 0.75 + Math.sin(t * 1.6 + pt.phase) * 0.25;
        const alpha = Math.min(0.92, (0.55 * twinkle + pt.boost * 0.35) * alphaScale);
        const r = pt.radius * (1 + pt.boost * 0.28);

        if (pt.style === "spark8") {
          drawEightPointStar(ctx, pt.x, pt.y, r, t * 0.25 + pt.phase, `rgba(23, 26, 22, ${alpha})`);
        } else if (pt.style === "spark4") {
          drawFourPointStar(ctx, pt.x, pt.y, r * 1.8, r * 0.45, t * 0.15 + pt.phase * 0.2, {
            fill: `rgba(23, 26, 22, ${alpha})`,
          });
        } else if (pt.style === "ring") {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fillStyle = "#f2f1eb";
          ctx.fill();
          ctx.strokeStyle = `rgba(23, 26, 22, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(23, 26, 22, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const drawTopLeftArcs = (t: number) => {
      const originX = -width * 0.02 + mouse.normX * 14;
      const originY = -height * 0.08 + mouse.normY * 14;
      const baseRadius = Math.min(width * 0.24, 340);
      const radii = [baseRadius * 0.84, baseRadius, baseRadius * 1.15];

      ctx.save();
      radii.forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(originX, originY, r, -0.08, Math.PI * 0.56);
        ctx.setLineDash(idx === 1 ? [3, 5] : [2, 6]);
        ctx.lineDashOffset = -t * (idx % 2 === 0 ? 12 : -9);
        ctx.strokeStyle = `rgba(23, 26, 22, ${idx === 1 ? 0.19 : 0.12})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Orbiting beads along top-left arcs
      const bead1Angle = 0.35 + ((t * 0.08) % 0.95);
      const bx1 = originX + Math.cos(bead1Angle) * radii[1];
      const by1 = originY + Math.sin(bead1Angle) * radii[1];
      drawFourPointStar(ctx, bx1, by1, 4.5, 1.3, t * 0.5, {
        fill: "rgba(250, 114, 89, 0.55)",
      });

      const bead2Angle = 0.95 - ((t * 0.055) % 0.78);
      const bx2 = originX + Math.cos(bead2Angle) * radii[2];
      const by2 = originY + Math.sin(bead2Angle) * radii[2];
      ctx.beginPath();
      ctx.arc(bx2, by2, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(23, 26, 22, 0.35)";
      ctx.fill();

      // Upper-left standalone 4-point star
      const sLeft = displacePoint(width * 0.046, height * 0.088, 16);
      drawFourPointStar(
        ctx,
        sLeft.x,
        sLeft.y,
        6.5 + sLeft.boost * 2.5,
        1.8,
        Math.sin(t * 0.4) * 0.12,
        {
          fill: "#f2f1eb",
          stroke: `rgba(23, 26, 22, ${0.42 + sLeft.boost * 0.35})`,
          lineWidth: 0.85,
        },
      );
      ctx.restore();
    };

    const drawSparkleTrails = (t: number) => {
      const isCompact = width < 760;

      // Upper-center subtle arc trail (between "Good work" and orbit)
      if (!isCompact) {
        const cx = width * 0.535 + mouse.normX * 15;
        const cy = height * 0.19 + mouse.normY * 15;
        const arcR = Math.min(width * 0.09, 130);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, Math.PI * 1.15, Math.PI * 1.72);
        ctx.setLineDash([1.5, 5]);
        ctx.lineDashOffset = -t * 7;
        ctx.strokeStyle = "rgba(23, 26, 22, 0.16)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.setLineDash([]);

        [Math.PI * 1.24, Math.PI * 1.43, Math.PI * 1.62].forEach((a, idx) => {
          const sx = cx + Math.cos(a + Math.sin(t * 0.3 + idx) * 0.03) * arcR;
          const sy = cy + Math.sin(a + Math.sin(t * 0.3 + idx) * 0.03) * arcR;
          const pt = displacePoint(sx, sy, 8);
          drawFourPointStar(
            ctx,
            pt.x,
            pt.y,
            (idx === 1 ? 6.5 : 4.5) + pt.boost * 2,
            1.5,
            t * 0.25,
            {
              fill: "#f2f1eb",
              stroke: `rgba(23, 26, 22, ${0.38 + pt.boost * 0.35})`,
              lineWidth: 0.75,
            },
          );
        });
        ctx.restore();
      }

      // Lower-left hollow 4-point star
      const leftStarPos = displacePoint(
        width * (isCompact ? 0.09 : 0.205),
        height * (isCompact ? 0.44 : 0.565),
        18,
      );
      drawFourPointStar(
        ctx,
        leftStarPos.x + Math.sin(t * 0.6) * 2.5,
        leftStarPos.y + Math.cos(t * 0.5) * 2.5,
        9 + leftStarPos.boost * 3,
        2.5,
        t * 0.18,
        {
          fill: "#f2f1eb",
          stroke: `rgba(23, 26, 22, ${0.36 + leftStarPos.boost * 0.38})`,
          lineWidth: 0.85,
        },
      );

      // Under-CTA curved sparkle cluster
      if (!isCompact) {
        const ctaX = width * 0.42 + mouse.normX * 16;
        const ctaY = height * 0.695 + mouse.normY * 16;
        ctx.save();
        ctx.beginPath();
        ctx.arc(ctaX, ctaY - 46, 52, Math.PI * 0.28, Math.PI * 0.78);
        ctx.setLineDash([1.5, 4.5]);
        ctx.lineDashOffset = t * 6;
        ctx.strokeStyle = "rgba(23, 26, 22, 0.15)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
        ctx.setLineDash([]);

        const s1 = displacePoint(ctaX - 18, ctaY - 4, 14);
        drawFourPointStar(ctx, s1.x, s1.y, 7 + s1.boost * 2.5, 2, -t * 0.2, {
          fill: "#f2f1eb",
          stroke: `rgba(23, 26, 22, ${0.36 + s1.boost * 0.35})`,
          lineWidth: 0.8,
        });
        const s2 = displacePoint(ctaX + 26, ctaY - 22, 12);
        drawFourPointStar(ctx, s2.x, s2.y, 4.5 + s2.boost * 1.5, 1.3, t * 0.35, {
          fill: `rgba(23, 26, 22, ${0.32 + s2.boost * 0.3})`,
        });
        ctx.restore();
      }
    };

    const renderFrame = (dt: number) => {
      time += dt;

      // Smoothly interpolate mouse state
      mouse.normX += (mouse.targetNormX - mouse.normX) * 0.08;
      mouse.normY += (mouse.targetNormY - mouse.normY) * 0.08;
      if (mouse.x !== null && mouse.y !== null) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.16;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.16;
      }

      // Move ambient radial glows continuously + react to mouse
      if (limeGlowRef.current) {
        const lx = Math.sin(time * 0.28) * 18 + mouse.normX * 32;
        const ly = Math.cos(time * 0.22) * 14 + mouse.normY * 26;
        const ls = 1 + Math.sin(time * 0.35) * 0.04;
        limeGlowRef.current.style.transform = `translate3d(${lx}px, ${ly}px, 0) scale(${ls})`;
      }
      if (coralGlowRef.current) {
        const cx = Math.cos(time * 0.24) * 16 - mouse.normX * 26;
        const cy = Math.sin(time * 0.3) * 18 - mouse.normY * 22;
        const cs = 1 + Math.cos(time * 0.3) * 0.05;
        coralGlowRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${cs})`;
      }
      if (warmGlowRef.current) {
        const wx = Math.sin(time * 0.2) * 14 + mouse.normX * 18;
        const wy = Math.cos(time * 0.26) * 12 + mouse.normY * 18;
        warmGlowRef.current.style.transform = `translate3d(${wx}px, ${wy}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Ambient scattered stars + subtle cursor connections
      for (const star of ambientStars) {
        const baseX =
          star.nx * width + Math.sin(time * star.driftSpeed + star.phase) * star.driftRadius;
        const baseY =
          star.ny * height +
          Math.cos(time * star.driftSpeed * 0.85 + star.phase) * star.driftRadius;
        let tx = baseX + mouse.normX * star.depth;
        let ty = baseY + mouse.normY * star.depth;
        let boost = 0;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = tx - mouse.smoothX;
          const dy = ty - mouse.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 0.001) {
            const force = (1 - dist / mouse.radius) ** 1.4;
            tx += (dx / dist) * force * 26;
            ty += (dy / dist) * force * 26;
            boost = force;
          }
        }

        star.x += (tx - star.x) * 0.14;
        star.y += (ty - star.y) * 0.14;

        const twinkle = Math.sin(time * star.twinkleSpeed + star.phase) * 0.18;
        const alpha = Math.max(0.08, Math.min(0.9, star.baseAlpha + twinkle + boost * 0.45));

        const color =
          star.tint === "coral"
            ? `rgba(250, 114, 89, ${alpha})`
            : star.tint === "olive"
              ? `rgba(126, 146, 84, ${alpha})`
              : `rgba(23, 26, 22, ${alpha})`;

        if (star.kind === "cross") {
          const r = star.size * (2.3 + boost * 0.8);
          ctx.save();
          ctx.translate(star.x, star.y);
          ctx.rotate(time * 0.25 + star.phase);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(0, r);
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.65;
          ctx.stroke();
          ctx.restore();
        } else if (star.kind === "spark4") {
          drawFourPointStar(
            ctx,
            star.x,
            star.y,
            star.size * (2.3 + boost * 0.9),
            star.size * 0.65,
            time * 0.2 + star.phase,
            { fill: color },
          );
        } else {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * (0.7 + boost * 0.4), 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }

      // Gossamer lines between close ambient stars near cursor
      if (mouse.x !== null && mouse.y !== null) {
        ctx.save();
        for (let i = 0; i < ambientStars.length; i++) {
          const a = ambientStars[i];
          const dMouse = Math.hypot(a.x - mouse.smoothX, a.y - mouse.smoothY);
          if (dMouse > mouse.radius * 1.15) continue;

          for (let j = i + 1; j < ambientStars.length; j++) {
            const b = ambientStars[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 115) {
              const alpha = (1 - dist / 115) * (1 - dMouse / (mouse.radius * 1.15)) * 0.22;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(23, 26, 22, ${alpha})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // 2. Top-left arcs + Big Dipper constellation
      drawTopLeftArcs(time);
      const dipperScale = width < 760 ? 0.55 : 0.92;
      drawConstellation(BIG_DIPPER_NODES, BIG_DIPPER_EDGES, 16, time, dipperScale);

      // 3. Upper-right constellation
      const rightConstScale = width < 760 ? 0.55 : 0.9;
      drawConstellation(UPPER_RIGHT_NODES, UPPER_RIGHT_EDGES, 20, time, rightConstScale);

      // 4. Sparkle trails & hollow accent stars
      drawSparkleTrails(time);

      // 5. Lower-right Compass Rose & Tilted Orbital Rings
      const isCompact = width < 760;
      const compassBaseX = isCompact ? width * 0.84 : width * 0.805;
      const compassBaseY = isCompact ? height * 0.86 : height * 0.72;
      const compassPt = displacePoint(compassBaseX, compassBaseY, 24);
      const compassRadius = isCompact ? 34 : Math.min(Math.max(width * 0.036, 42), 54);
      const mouseTilt = mouse.normX * 0.35 + mouse.normY * 0.2;
      drawCompassRose(
        ctx,
        compassPt.x + Math.sin(time * 0.45) * 3,
        compassPt.y + Math.cos(time * 0.38) * 3,
        compassRadius,
        time,
        mouseTilt,
        compassPt.boost,
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      if (mouse.x === null) {
        mouse.smoothX = localX;
        mouse.smoothY = localY;
      }
      mouse.x = localX;
      mouse.y = localY;

      const nx = Math.max(-1, Math.min(1, (localX / Math.max(1, rect.width) - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (localY / Math.max(1, rect.height) - 0.5) * 2));
      mouse.targetNormX = nx;
      mouse.targetNormY = ny;
    };

    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
      mouse.targetNormX = 0;
      mouse.targetNormY = 0;
    };

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      renderFrame(dt);
      raf = window.requestAnimationFrame(tick);
    };

    resize();

    if (reducedMotion) {
      const onReducedResize = () => {
        resize();
        renderFrame(0);
      };
      renderFrame(0);
      window.addEventListener("resize", onReducedResize);
      return () => {
        window.removeEventListener("resize", onReducedResize);
      };
    }

    raf = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div className="hero-ambient" aria-hidden="true">
      <div ref={limeGlowRef} className="hero-glow hero-glow-lime" />
      <div ref={coralGlowRef} className="hero-glow hero-glow-coral" />
      <div ref={warmGlowRef} className="hero-glow hero-glow-warm" />
      <canvas ref={canvasRef} className="hero-stars-canvas" />
    </div>
  );
}
