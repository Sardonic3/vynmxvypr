"use client";

import { Reveal } from "./Reveal";
import { SignalField } from "./SignalField";
import { GlitchText } from "./GlitchText";
import { useBrand } from "@/lib/brand";

/**
 * THE TRANSMISSION LOG — scroll-driven storytelling. Three chapters over a
 * live generated signal field; each entry reveals as it enters the viewport.
 */
const CHAPTERS = [
  {
    n: "01",
    title: "FIRST CONTACT",
    body: "A dead channel that wasn't quite dead. Something kept broadcasting after everyone stopped listening — a frequency wearing static like a second skin. We started transcribing.",
  },
  {
    n: "02",
    title: "THE MOLT",
    body: "Every drop is a shed skin: drawn in ink, cut in cloth, gone when it's gone. The serpent doesn't apologize for what it leaves behind, and neither do we. No restocks. No reruns.",
  },
  {
    n: "03",
    title: "WEAR THE STATIC",
    body: "Two labels, one house. VYPR strikes; VYNM lures. You pick the garment, the glyph, the placement — we screen it and send it into the noise. What you build, no one else will ever wear.",
  },
];

export function Story() {
  const { config } = useBrand();
  return (
    <section className="relative overflow-hidden border-t border-smoke/40">
      {/* generated visual backdrop */}
      <SignalField className="absolute inset-0 h-full w-full opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-28 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-brand text-accent">
            THE TRANSMISSION LOG
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold text-bone md:text-6xl">
            <GlitchText text="STORY OF THE SIGNAL" />
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 md:space-y-28">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.n} delay={0.08 * i}>
              <div
                className={`grid items-start gap-6 md:grid-cols-12 ${
                  i % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`md:col-span-3 ${
                    i % 2 === 1 ? "md:order-2 md:col-start-10" : ""
                  }`}
                >
                  <span className="font-display text-6xl font-bold text-accent/40 md:text-8xl">
                    {c.n}
                  </span>
                </div>
                <div
                  className={`md:col-span-6 ${
                    i % 2 === 1 ? "md:order-1 md:col-start-3" : "md:col-start-4"
                  }`}
                >
                  <h3 className="font-display text-2xl font-bold text-bone md:text-4xl">
                    {c.title}
                  </h3>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-fog md:text-sm">
                    {c.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-20 text-center font-mono text-[10px] tracking-brand text-fog/50">
            CURRENTLY RECEIVING / {config.label} — {config.epithet}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
