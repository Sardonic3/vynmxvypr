"use client";

import { useEffect, useRef } from "react";

/**
 * Generated visuals: an animated flow-field of drifting signal traces,
 * procedurally generated on-device in the label's accent color — every visit
 * renders a field that has never existed before. (True text-to-image AI
 * visuals need a backend/image API; this is the static-site-safe generative
 * layer, and the seam for that upgrade.)
 *
 * Respects prefers-reduced-motion (renders one static frame) and pauses
 * whenever the canvas is offscreen.
 */
export function SignalField({
  className = "",
  density = 42,
  opacity = 0.5,
}: {
  className?: string;
  density?: number;
  opacity?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = false;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // seeded per-mount so each visit draws a different field
    const seed = Math.random() * 1000;

    interface P {
      x: number;
      y: number;
      life: number;
    }
    let particles: P[] = [];

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() ||
      "168 85 247";

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(r.width));
      h = Math.max(1, Math.floor(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "rgba(5,5,6,1)";
      ctx.fillRect(0, 0, w, h);
      particles = Array.from({ length: density }, () => spawn());
    };

    const spawn = (): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      life: 60 + Math.random() * 160,
    });

    // cheap pseudo-noise flow angle
    const angle = (x: number, y: number, t: number) =>
      Math.sin(x * 0.006 + seed + t * 0.00022) +
      Math.cos(y * 0.007 - seed + t * 0.00017) +
      Math.sin((x + y) * 0.002 + t * 0.0001);

    const step = (t: number) => {
      // slow fade of previous frame → trails
      ctx.fillStyle = "rgba(5,5,6,0.045)";
      ctx.fillRect(0, 0, w, h);
      const col = accent();
      for (const p of particles) {
        const a = angle(p.x, p.y, t) * Math.PI;
        const nx = p.x + Math.cos(a) * 1.4;
        const ny = p.y + Math.sin(a) * 1.4;
        ctx.strokeStyle = `rgb(${col} / ${opacity * 0.5})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        p.x = nx;
        p.y = ny;
        p.life -= 1;
        if (p.life <= 0 || p.x < -8 || p.x > w + 8 || p.y < -8 || p.y > h + 8) {
          Object.assign(p, spawn());
        }
      }
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      running = true;
      if (reduced) {
        // static frame: draw many short strokes once
        const col = accent();
        for (let i = 0; i < density * 40; i++) {
          const x = Math.random() * w;
          const y = Math.random() * h;
          const a = angle(x, y, 0) * Math.PI;
          ctx.strokeStyle = `rgb(${col} / ${opacity * 0.35})`;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10);
          ctx.stroke();
        }
        return;
      }
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.05 }
    );
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [density, opacity]);

  return (
    <canvas
      ref={ref}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
