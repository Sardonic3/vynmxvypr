"use client";

import { useEffect, useState } from "react";

/**
 * GlitchText renders text with layered chromatic-aberration ghosts and an
 * occasional character-scramble flicker. Purely decorative; the real text
 * stays in the DOM for accessibility.
 */
const SCRAMBLE = "!<>-_\\/[]{}—=+*^?#________01";

export function GlitchText({
  text,
  className = "",
  as: Tag = "span",
  scramble = false,
}: {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  scramble?: boolean;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!scramble) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    let frame = 0;
    const settle = text.length * 3;

    const tick = () => {
      frame++;
      const out = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (frame > settle) return ch;
          if (i * 3 < frame) return ch;
          return SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        })
        .join("");
      setDisplay(out);
      if (frame <= settle) raf = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, scramble]);

  return (
    <Tag className={`relative inline-block ${className}`} data-text={text}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 translate-x-[1px] text-accent opacity-70 mix-blend-screen select-none">
        {display}
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-[1px] text-cyan opacity-70 mix-blend-screen select-none">
        {display}
      </span>
      <span className="relative">{display}</span>
    </Tag>
  );
}
