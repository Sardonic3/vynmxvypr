/**
 * The curated preset art / graffiti library for the BUILD studio.
 *
 * This is a *curated* customizer — customers pick from these presets and place
 * them; they cannot upload their own images. Each preset is pure inline SVG
 * drawn in a 100×100 box with `currentColor`, so it recolors to any accent and
 * needs no image asset (same approach as `components/Wordmark.tsx`).
 *
 * Presets are referenced everywhere by their string `id` and re-rendered from
 * this registry — a design never stores JSX — so builds serialize cleanly into
 * `localStorage` and the cart. This registry is also the seam where a future
 * "describe it and we generate it" AI layer would drop generated art in beside
 * these fixed presets.
 */

import type { ReactNode } from "react";

export interface ArtPreset {
  id: string;
  name: string;
  /** SVG children rendered inside a `0 0 100 100` viewBox using currentColor. */
  node: ReactNode;
}

export const ART_PRESETS: ArtPreset[] = [
  {
    id: "sigil",
    name: "LOST SIGNAL",
    node: (
      <>
        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.5" />
        <path
          d="M17 50C17 50 31 31 50 31C69 31 83 50 83 50C83 50 69 69 50 69C31 69 17 50 17 50Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="50" cy="50" r="9" fill="currentColor" />
        <path
          d="M4 50H29L37 38L50 62L62 42L70 50H96"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    id: "waveform",
    name: "DECAY WAVE",
    node: (
      <path
        d="M2 50H14L20 26L28 74L36 34L44 62L50 20L58 80L66 44L74 56L82 38L88 50H98"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    id: "redacted",
    name: "REDACTED",
    node: (
      <>
        <rect x="8" y="20" width="60" height="9" fill="currentColor" opacity="0.35" />
        <rect x="8" y="36" width="84" height="14" fill="currentColor" />
        <rect x="8" y="57" width="44" height="9" fill="currentColor" opacity="0.35" />
        <rect x="8" y="73" width="70" height="9" fill="currentColor" opacity="0.35" />
      </>
    ),
  },
  {
    id: "no-signal",
    name: "NO SIGNAL",
    node: (
      <>
        <rect x="6" y="24" width="88" height="52" fill="none" stroke="currentColor" strokeWidth="3" />
        <text
          x="50"
          y="46"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="15"
          fontWeight="700"
          letterSpacing="1"
          fill="currentColor"
        >
          NO
        </text>
        <text
          x="50"
          y="66"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="15"
          fontWeight="700"
          letterSpacing="1"
          fill="currentColor"
        >
          SIGNAL
        </text>
      </>
    ),
  },
  {
    id: "static-burst",
    name: "STATIC BURST",
    node: (
      <>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r1 = 16 + (i % 3) * 4;
          const r2 = 40 + (i % 4) * 6;
          return (
            <line
              key={i}
              x1={50 + Math.cos(a) * r1}
              y1={50 + Math.sin(a) * r1}
              x2={50 + Math.cos(a) * r2}
              y2={50 + Math.sin(a) * r2}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="50" cy="50" r="8" fill="currentColor" />
      </>
    ),
  },
  {
    id: "hex-glyph",
    name: "HEX GLYPH",
    node: (
      <>
        <path
          d="M50 8L86 29V71L50 92L14 71V29Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path d="M35 40H65M35 52H65M42 64H58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="30" r="3" fill="currentColor" />
      </>
    ),
  },
  {
    id: "scan-eye",
    name: "SCAN EYE",
    node: (
      <>
        <path
          d="M6 50C6 50 24 28 50 28C76 28 94 50 94 50C94 50 76 72 50 72C24 72 6 50 6 50Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="50" cy="50" r="13" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="50" r="5" fill="currentColor" />
        <path d="M18 44H82M20 56H80" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      </>
    ),
  },
  {
    id: "reticle",
    name: "RETICLE",
    node: (
      <>
        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="50" r="3" fill="currentColor" />
        <path
          d="M50 8V28M50 72V92M8 50H28M72 50H92"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    id: "glitch-blocks",
    name: "GLITCH BLOCKS",
    node: (
      <>
        <rect x="14" y="16" width="30" height="30" fill="currentColor" />
        <rect x="52" y="26" width="34" height="18" fill="currentColor" opacity="0.55" />
        <rect x="24" y="54" width="20" height="30" fill="currentColor" opacity="0.7" />
        <rect x="52" y="56" width="34" height="28" fill="none" stroke="currentColor" strokeWidth="3" />
      </>
    ),
  },
  {
    id: "revenant",
    name: "REVENANT",
    node: (
      <>
        <path
          d="M28 44C28 28 40 18 50 18C60 18 72 28 72 44V86L64 78L56 86L50 78L44 86L36 78L28 86Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="41" cy="44" r="4" fill="currentColor" />
        <circle cx="59" cy="44" r="4" fill="currentColor" />
        <path d="M42 60C46 64 54 64 58 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
];

export function getArtPreset(id: string): ArtPreset | undefined {
  return ART_PRESETS.find((a) => a.id === id);
}

/** Accent colors selectable for placed art (brand palette). */
export const ART_COLORS = [
  "#e8e8e6", // bone
  "#a855f7", // ultra
  "#7cff5a", // acid
  "#22d3ee", // cyan
  "#8b1a1a", // blood
  "#0a0a0b", // void
];
