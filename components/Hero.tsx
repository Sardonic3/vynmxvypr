"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlitchText } from "./GlitchText";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* animated psychedelic background field */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-1/4 top-0 h-[80vh] w-[80vh] animate-drift rounded-full opacity-40 blur-[120px]"
          style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 70%)" }}
        />
        <div
          className="absolute -right-1/4 bottom-0 h-[70vh] w-[70vh] animate-drift rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 70%)", animationDelay: "-8s" }}
        />
        <div
          className="absolute left-1/3 top-1/2 h-[50vh] w-[50vh] animate-drift rounded-full opacity-20 blur-[100px]"
          style={{ background: "radial-gradient(circle, #7cff5a 0%, transparent 70%)", animationDelay: "-16s" }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 font-mono text-[11px] tracking-brand text-ultra"
        >
          DROP 00 / GHOST FREQUENCY — LIVE NOW
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,13vw,11rem)] font-bold leading-[0.85] text-bone">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05 }}
            className="block"
          >
            <GlitchText text="APPAREL" scramble className="animate-flicker" />
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="block text-fog/80"
          >
            FOR THE
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="block"
          >
            <GlitchText text="SIGNAL-LOST" className="text-ultra" />
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-[38ch] font-mono text-xs leading-relaxed text-fog">
            A dark, tech-forward apparel label. Hand-screened, limited, and
            broadcast on frequencies that were never meant to be found.
          </p>
          <div className="flex gap-3">
            <Link
              href="/shop"
              className="group relative overflow-hidden border border-bone bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-transparent hover:text-bone"
            >
              ENTER SHOP ▸
            </Link>
            <Link
              href="/about"
              className="border border-smoke px-8 py-4 font-mono text-xs tracking-widest text-bone transition-colors hover:border-ultra hover:text-ultra"
            >
              THE TRANSMISSION
            </Link>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-fog/50">
        <span className="animate-pulse-glow">▼ SCROLL</span>
      </div>
    </section>
  );
}
