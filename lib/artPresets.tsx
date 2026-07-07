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

// ---- Reference-directed drops (dark ink / graffiti tee direction) ----------
// Translated from the brand's reference board: skull-octopus ink art, snake &
// dagger tattoo work, scrawled-slogan lettering, the radiating-eye tee, and
// the scribble-head figure. All currentColor, multitone via opacity.

ART_PRESETS.push(
  {
    id: "kraken",
    name: "KRAKEN SKULL",
    node: (
      <>
        {/* cracked skull dome */}
        <path
          d="M32 34C32 16 68 16 68 34C68 42 66 47 63 50L60 44L55 52L50 45L45 52L40 44L37 50C34 47 32 42 32 34Z"
          fill="currentColor"
        />
        <path d="M50 18L48 26L52 30L49 34" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
        {/* hollow eyes (punched out with background-toned overlay not possible — use outline) */}
        <ellipse cx="42" cy="35" rx="5" ry="6" fill="currentColor" opacity="0.25" />
        <ellipse cx="58" cy="35" rx="5" ry="6" fill="currentColor" opacity="0.25" />
        {/* tentacles radiating down */}
        <path d="M36 50C28 62 16 64 8 58C16 70 30 72 38 62Z" fill="currentColor" opacity="0.85" />
        <path d="M64 50C72 62 84 64 92 58C84 70 70 72 62 62Z" fill="currentColor" opacity="0.85" />
        <path d="M42 54C38 70 28 80 16 82C30 88 44 76 47 60Z" fill="currentColor" />
        <path d="M58 54C62 70 72 80 84 82C70 88 56 76 53 60Z" fill="currentColor" />
        <path d="M48 58L44 92L50 84L56 92L52 58Z" fill="currentColor" />
        {/* suckers */}
        <circle cx="22" cy="74" r="1.8" fill="currentColor" opacity="0.5" />
        <circle cx="30" cy="68" r="1.8" fill="currentColor" opacity="0.5" />
        <circle cx="78" cy="74" r="1.8" fill="currentColor" opacity="0.5" />
        <circle cx="70" cy="68" r="1.8" fill="currentColor" opacity="0.5" />
        <circle cx="48" cy="80" r="1.6" fill="currentColor" opacity="0.5" />
      </>
    ),
  },
  {
    id: "serpent-dagger",
    name: "SERPENT DAGGER",
    node: (
      <>
        {/* dagger */}
        <path d="M50 6L54 14L54 60L50 70L46 60L46 14Z" fill="currentColor" opacity="0.9" />
        <rect x="38" y="16" width="24" height="4" rx="1" fill="currentColor" />
        <rect x="47" y="8" width="6" height="10" fill="currentColor" opacity="0.6" />
        <path d="M50 70L50 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        {/* serpent coiling in S-curves */}
        <path
          d="M26 26C36 22 44 28 44 36C44 44 34 46 30 42M56 32C68 28 78 36 72 46C66 54 54 50 54 44M32 58C24 66 30 78 42 78C54 78 58 70 54 62"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* head + tongue */}
        <path d="M42 76C46 80 52 82 58 80L66 84L60 88C50 92 40 88 36 80Z" fill="currentColor" />
        <path d="M66 84L74 84M74 84L78 81M74 84L78 87" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
        <circle cx="52" cy="82" r="1.5" fill="currentColor" opacity="0.4" />
      </>
    ),
  },
  {
    id: "scrawl",
    name: "SEEK STATIC",
    node: (
      <>
        <text
          x="50"
          y="42"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="22"
          fontWeight="800"
          letterSpacing="-1"
          fill="currentColor"
          transform="rotate(-4 50 42)"
        >
          SEEK
        </text>
        <text
          x="50"
          y="66"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.5"
          fill="currentColor"
          transform="rotate(2 50 66)"
        >
          STATIC
        </text>
        {/* jagged underline slashes, like marker strokes */}
        <path d="M22 74L36 71L32 76L48 72L44 78L62 73L58 78L78 74" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" opacity="0.8" />
        <path d="M70 30L76 22M74 30L80 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M20 26L26 34M26 26L20 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </>
    ),
  },
  {
    id: "real-eyes",
    name: "REAL EYES",
    node: (
      <>
        {/* radiating burst */}
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i / 20) * Math.PI * 2 + 0.15;
          const r1 = 24 + (i % 3) * 3;
          const r2 = 42 + (i % 4) * 4;
          return (
            <path
              key={i}
              d={`M${50 + Math.cos(a) * r1} ${50 + Math.sin(a) * r1}L${50 + Math.cos(a) * r2} ${50 + Math.sin(a) * r2}`}
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.45"
            />
          );
        })}
        {/* arched text */}
        <defs>
          <path id="vx-arc-top" d="M18 52 A32 32 0 0 1 82 52" fill="none" />
          <path id="vx-arc-bot" d="M20 56 A30 30 0 0 0 80 56" fill="none" />
        </defs>
        <text fontFamily="var(--font-mono), monospace" fontSize="9.5" fontWeight="700" letterSpacing="1" fill="currentColor">
          <textPath href="#vx-arc-top" startOffset="50%" textAnchor="middle">
            REAL EYES REALIZE
          </textPath>
        </text>
        <text fontFamily="var(--font-mono), monospace" fontSize="9.5" fontWeight="700" letterSpacing="1.5" fill="currentColor">
          <textPath href="#vx-arc-bot" startOffset="50%" textAnchor="middle">
            REAL LIES
          </textPath>
        </text>
        {/* the eye */}
        <path d="M32 50C32 50 39 42 50 42C61 42 68 50 68 50C68 50 61 58 50 58C39 58 32 50 32 50Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="5.5" fill="currentColor" opacity="0.85" />
        <circle cx="48" cy="48" r="1.4" fill="currentColor" opacity="0.3" />
      </>
    ),
  },
  {
    id: "scribble-head",
    name: "SCRIBBLE HEAD",
    node: (
      <>
        {/* neck + jaw line-art */}
        <path
          d="M38 92C40 82 38 74 40 66C42 58 46 54 50 54C56 54 62 60 62 70C62 80 58 86 60 92"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          opacity="0.8"
        />
        <path d="M46 66C48 68 52 68 54 66" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
        {/* scribble storm over the eyes */}
        <path
          d="M28 34C36 22 52 18 60 26C70 18 82 28 74 36C84 40 78 52 66 48C70 58 54 60 48 52C40 60 26 54 32 44C22 44 20 36 28 34Z
             M34 32C42 26 54 26 58 32M40 40C48 34 62 36 66 42M36 46C44 40 58 42 62 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.6"
        />
        {/* bold word punched through */}
        <text
          x="50"
          y="42"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="17"
          fontWeight="800"
          letterSpacing="0.5"
          fill="currentColor"
        >
          NOISE
        </text>
      </>
    ),
  },
  {
    id: "barcode",
    name: "DEAD STOCK",
    node: (
      <>
        {[8, 13, 16, 22, 27, 30, 36, 40, 46, 49, 55, 60, 63, 69, 74, 78, 84, 88].map((x, i) => (
          <rect key={x} x={x} y="26" width={i % 3 === 0 ? 3.4 : 1.6} height="40" fill="currentColor" opacity={i % 4 === 3 ? 0.55 : 1} />
        ))}
        <text x="50" y="78" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="8" letterSpacing="4" fill="currentColor" opacity="0.8">
          0000-VX-404
        </text>
      </>
    ),
  },
  {
    id: "antenna",
    name: "LAST BROADCAST",
    node: (
      <>
        {/* mast */}
        <path d="M50 12L38 88M50 12L62 88M42 64L58 64M44 48L56 48M46 32L54 32M38 88L62 88" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M38 88L50 64L62 88" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        {/* dying broadcast arcs */}
        <path d="M34 20C42 12 58 12 66 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
        <path d="M28 14C40 3 60 3 72 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 5" opacity="0.55" />
        <circle cx="50" cy="12" r="2.5" fill="currentColor" />
      </>
    ),
  },
  {
    id: "flatline",
    name: "FLATLINE",
    node: (
      <>
        <path
          d="M4 54H24L30 40L38 66L46 30L52 54H62L66 46L70 54H96"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M70 54H96" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        <text x="78" y="44" fontFamily="var(--font-mono), monospace" fontSize="8" letterSpacing="1" fill="currentColor" opacity="0.7">
          0BPM
        </text>
      </>
    ),
  },
  {
    id: "moth",
    name: "VOID MOTH",
    node: (
      <>
        {/* wings */}
        <path d="M48 46C34 30 12 28 8 42C4 56 26 62 44 56Z" fill="currentColor" opacity="0.85" />
        <path d="M52 46C66 30 88 28 92 42C96 56 74 62 56 56Z" fill="currentColor" opacity="0.85" />
        <path d="M46 56C34 60 24 74 30 80C38 86 46 72 48 62Z" fill="currentColor" opacity="0.6" />
        <path d="M54 56C66 60 76 74 70 80C62 86 54 72 52 62Z" fill="currentColor" opacity="0.6" />
        {/* eyespots */}
        <circle cx="26" cy="44" r="4" fill="currentColor" opacity="0.25" />
        <circle cx="74" cy="44" r="4" fill="currentColor" opacity="0.25" />
        {/* body + skull hint */}
        <ellipse cx="50" cy="56" rx="5" ry="14" fill="currentColor" />
        <circle cx="50" cy="42" r="5" fill="currentColor" />
        <path d="M46 30L50 38L54 30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="48" cy="41" r="1.2" fill="currentColor" opacity="0.3" />
        <circle cx="52" cy="41" r="1.2" fill="currentColor" opacity="0.3" />
      </>
    ),
  },
  {
    id: "vx-mono",
    name: "VX MONOGRAM",
    node: (
      <>
        <rect x="14" y="14" width="72" height="72" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="20" y="20" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        {/* interlocked V + X */}
        <path d="M28 30L42 68L50 46" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M52 30L72 70M72 30L52 70" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <circle cx="50" cy="78" r="1.8" fill="currentColor" opacity="0.6" />
      </>
    ),
  }
);

// ---- QUIET SIGNALS — minimal type drop --------------------------------------
// Premium, typography-only pieces: one or two words, wide tracking, hairline
// rules, lots of air. Set in the display face (Space Grotesk) for a cleaner,
// classier read than the mono glyphs above.

const DISPLAY = "var(--font-display), system-ui, sans-serif";

ART_PRESETS.push(
  {
    id: "type-dead-air",
    name: "DEAD AIR",
    node: (
      <>
        <path d="M22 38H78" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <text x="50" y="55" textAnchor="middle" fontFamily={DISPLAY} fontSize="13" fontWeight="500" letterSpacing="7" fill="currentColor">
          DEAD AIR
        </text>
        <path d="M22 62H78" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      </>
    ),
  },
  {
    id: "type-void",
    name: "VOID.",
    node: (
      <text x="50" y="57" textAnchor="middle" fontFamily={DISPLAY} fontSize="22" fontWeight="600" letterSpacing="4" fill="currentColor">
        VOID.
      </text>
    ),
  },
  {
    id: "type-ghost",
    name: "GHOST",
    node: (
      <>
        <text x="47" y="54" textAnchor="middle" fontFamily={DISPLAY} fontSize="18" fontWeight="600" letterSpacing="5" fill="currentColor" opacity="0.18">
          GHOST
        </text>
        <text x="53" y="56" textAnchor="middle" fontFamily={DISPLAY} fontSize="18" fontWeight="600" letterSpacing="5" fill="currentColor" opacity="0.38">
          GHOST
        </text>
        <text x="50" y="55" textAnchor="middle" fontFamily={DISPLAY} fontSize="18" fontWeight="600" letterSpacing="5" fill="currentColor">
          GHOST
        </text>
      </>
    ),
  },
  {
    id: "type-static",
    name: "STATIC",
    node: (
      <>
        <text x="48" y="55" textAnchor="middle" fontFamily={DISPLAY} fontSize="13" fontWeight="500" letterSpacing="9" fill="currentColor">
          STATIC
        </text>
        <rect x="80" y="48" width="3.5" height="3.5" fill="currentColor" />
      </>
    ),
  },
  {
    id: "type-0000",
    name: "00:00",
    node: (
      <>
        <text x="50" y="52" textAnchor="middle" fontFamily={DISPLAY} fontSize="24" fontWeight="600" letterSpacing="2" fill="currentColor">
          00:00
        </text>
        <text x="50" y="66" textAnchor="middle" fontFamily={DISPLAY} fontSize="6" fontWeight="500" letterSpacing="4" fill="currentColor" opacity="0.6">
          AFTER MIDNIGHT
        </text>
      </>
    ),
  },
  {
    id: "type-unseen",
    name: "UNSEEN",
    node: (
      <>
        <text x="50" y="55" textAnchor="middle" fontFamily={DISPLAY} fontSize="15" fontWeight="500" letterSpacing="6" fill="currentColor">
          UNSEEN
        </text>
        <path d="M20 51H80" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
      </>
    ),
  }
);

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
