import type { Metadata } from "next";
import Link from "next/link";
import { Sigil } from "@/components/Wordmark";
import { GlitchText } from "@/components/GlitchText";
import { Marquee } from "@/components/Marquee";

export const metadata: Metadata = {
  title: "The Transmission",
  description:
    "The VYNMXVYPR manifesto — a dark, tech-forward apparel label broadcasting on lost frequencies.",
};

const TENETS = [
  {
    n: "01",
    title: "SIGNAL OVER NOISE",
    body: "Every piece starts as a technical problem, not a trend. Fabric weight, seam, and print are engineered before they're styled.",
  },
  {
    n: "02",
    title: "LIMITED BROADCAST",
    body: "Drops are released once, in finite runs, and never restocked. Scarcity isn't a tactic — it's the format.",
  },
  {
    n: "03",
    title: "BEAUTY IN THE EERIE",
    body: "We chase the uncanny — the print that shifts under UV, the figure that never resolves, the color that only wakes in the dark.",
  },
  {
    n: "04",
    title: "MADE BY HAND",
    body: "Screened, cut, and finished in small batches. Every dropout and misregistration is a fingerprint, not a defect.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-40">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[60vh] w-[60vh] -translate-x-1/2 animate-drift rounded-full opacity-25 blur-[120px]"
            style={{ background: "radial-gradient(circle, rgb(var(--accent)) 0%, transparent 70%)" }}
          />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 pb-16 text-center md:px-8">
          <Sigil className="mx-auto mb-8 h-16 w-16 animate-pulse-glow text-accent" />
          <p className="font-mono text-[11px] tracking-brand text-accent">
            THE TRANSMISSION
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-none text-bone md:text-8xl">
            <GlitchText text="WE BROADCAST" scramble />
            <span className="mt-2 block text-fog/70">FROM THE DARK</span>
          </h1>
        </div>
      </section>

      <Marquee
        items={["EST. IN STATIC", "GHOST FREQUENCY", "NO CARRIER", "SIGNAL-LOST"]}
      />

      {/* Manifesto body */}
      <section className="mx-auto max-w-3xl px-5 py-24 md:px-8">
        <div className="space-y-8 font-mono text-sm leading-loose text-fog">
          <p>
            <span className="text-bone">VYNMXVYPR</span> began as a dead channel —
            the static you find at the far end of the dial, long after the
            broadcasts have stopped. We started making clothing for the people who
            were still listening.
          </p>
          <p>
            This is apparel for the version of you that only exists after
            midnight. The one tuned to the channels everyone else stopped
            watching. Dark technical wear, built to disappear into the night and
            resurface under the wrong kind of light.
          </p>
          <p className="text-bone">
            Not just clothing. Outerwear, headwear, hardware — a full system for
            moving through the world unseen, then remembered.
          </p>
        </div>
      </section>

      {/* Tenets */}
      <section className="border-t border-smoke/40 bg-pitch">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
          <h2 className="mb-12 font-display text-3xl font-bold text-bone md:text-5xl">
            FOUR FREQUENCIES
          </h2>
          <div className="grid gap-px overflow-hidden border border-smoke/40 bg-smoke/40 md:grid-cols-2">
            {TENETS.map((t) => (
              <div key={t.n} className="bg-void p-8 md:p-10">
                <span className="font-mono text-[11px] tracking-brand text-accent">
                  {t.n}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-bone">
                  {t.title}
                </h3>
                <p className="mt-3 max-w-[40ch] font-mono text-xs leading-relaxed text-fog">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28 text-center">
        <div className="relative mx-auto max-w-2xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold text-bone md:text-5xl">
            TUNE IN
          </h2>
          <p className="mx-auto mt-4 max-w-[40ch] font-mono text-xs leading-relaxed text-fog">
            Drop 00 — Ghost Frequency — is live. Once it goes dark, it does not
            return.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-accent"
          >
            ENTER SHOP ▸
          </Link>
        </div>
      </section>
    </>
  );
}
