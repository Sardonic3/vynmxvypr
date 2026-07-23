"use client";

import Link from "next/link";
import { ArtGraphic } from "./ArtGraphic";
import { ART_PRESETS } from "@/lib/artPresets";

/**
 * Infinite reverse-scrolling rail of the entire art archive — every glyph a
 * customer can place in the BUILD studio. Counter-rotates against the word
 * marquee and the trending rail for depth; pauses on hover.
 */
export function ArchiveRail() {
  const loop = [...ART_PRESETS, ...ART_PRESETS];
  return (
    <section className="border-y border-smoke/40 bg-void py-8">
      <div className="mx-auto mb-5 flex max-w-[1400px] items-baseline justify-between px-5 md:px-8">
        <p className="font-mono text-[11px] tracking-brand text-accent">
          THE ARCHIVE / {ART_PRESETS.length} GLYPHS
        </p>
        <Link
          href="/build"
          className="font-mono text-[10px] tracking-widest text-fog transition-colors hover:text-accent"
        >
          PLACE ONE IN THE STUDIO ▸
        </Link>
      </div>
      <div className="group relative overflow-hidden">
        <div className="flex w-max animate-marquee-reverse gap-3 pl-3 group-hover:[animation-play-state:paused]">
          {loop.map((a, i) => (
            <Link
              key={`${a.id}-${i}`}
              href="/build"
              title={a.name}
              className="flex h-24 w-24 flex-shrink-0 items-center justify-center border border-smoke/40 bg-pitch p-4 transition-colors hover:border-accent"
            >
              <ArtGraphic artId={a.id} color="#e8e8e6" className="h-full w-full" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
