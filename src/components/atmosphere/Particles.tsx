"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

interface ParticlesProps {
  /** Particle colour. */
  color?: string;
  /** Density tier. "auto" scales to viewport; "off" renders nothing. */
  density?: "auto" | "high" | "low" | "off";
  /** Drift style: floating motes or rising embers. */
  mode?: "motes" | "embers";
  className?: string;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

/**
 * Canvas particle field. Light-weight (no WebGL), capped particle count,
 * pauses when the tab is hidden, and disabled entirely under
 * prefers-reduced-motion. Subtle parallax follows the pointer.
 */
export function Particles({
  color = "195, 164, 106",
  density = "auto",
  mode = "motes",
  className = "",
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || density === "off") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const base =
      density === "high" ? 90 : density === "low" ? 24 : Math.round((w * h) / 26000);
    const count = Math.max(14, Math.min(base, 110));

    const pointer = { x: w / 2, y: h / 2 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    window.addEventListener("pointermove", onMove);

    const spawn = (): Mote => {
      const maxLife = 180 + Math.random() * 260;
      return {
        x: Math.random() * w,
        y: mode === "embers" ? h + Math.random() * 40 : Math.random() * h,
        r: 0.6 + Math.random() * (mode === "embers" ? 2.2 : 1.6),
        vx: (Math.random() - 0.5) * 0.25,
        vy:
          mode === "embers"
            ? -(0.3 + Math.random() * 0.7)
            : (Math.random() - 0.5) * 0.18,
        life: Math.random() * maxLife,
        maxLife,
      };
    };

    const motes: Mote[] = Array.from({ length: count }, spawn);

    let raf = 0;
    let running = true;
    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        // gentle parallax toward/away from pointer
        const dx = pointer.x - m.x;
        const dy = pointer.y - m.y;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = mode === "embers" ? 0 : 0.0006;
        m.vx += (dx / dist) * pull;
        m.vy += (dy / dist) * pull;

        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const t = m.life / m.maxLife;
        const alpha =
          (mode === "embers" ? 1 - t : Math.sin(t * Math.PI)) * 0.7;

        ctx.beginPath();
        ctx.fillStyle = `rgba(${color}, ${Math.max(0, alpha)})`;
        ctx.shadowBlur = mode === "embers" ? 8 : 4;
        ctx.shadowColor = `rgba(${color}, 0.6)`;
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();

        if (
          m.life >= m.maxLife ||
          m.y < -20 ||
          m.y > h + 40 ||
          m.x < -20 ||
          m.x > w + 20
        ) {
          motes[i] = spawn();
          if (mode !== "embers") motes[i].life = 0;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onVisibility = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [color, density, mode, reduced]);

  if (reduced || density === "off") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
