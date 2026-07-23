"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A custom cursor: a small ring that lags slightly behind a hard dot, warping
 * larger over interactive elements, with a splash ripple on every click.
 * Disabled on touch / coarse pointers and when the user prefers reduced
 * motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const splashLayer = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      const el = e.target as HTMLElement;
      setHot(!!el.closest("a, button, [data-cursor-hot]"));
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    // Splash: expanding rings burst from the click point, then clean up.
    const splash = (e: MouseEvent) => {
      const layer = splashLayer.current;
      if (!layer) return;
      for (let i = 0; i < 3; i++) {
        const r = document.createElement("div");
        r.className = "cursor-splash";
        r.style.left = `${e.clientX}px`;
        r.style.top = `${e.clientY}px`;
        r.style.animationDelay = `${i * 70}ms`;
        layer.appendChild(r);
        setTimeout(() => r.remove(), 700 + i * 70);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", splash);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", splash);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border transition-[width,height,border-color,opacity] duration-200 ${
          hot
            ? "h-10 w-10 border-accent opacity-100"
            : "h-7 w-7 border-fog opacity-70"
        }`}
        style={{ mixBlendMode: "difference" }}
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-acid"
      />
      <div
        ref={splashLayer}
        className="pointer-events-none fixed inset-0 z-[9999]"
        aria-hidden="true"
      />
    </>
  );
}
