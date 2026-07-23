import Link from "next/link";
import { GlitchText } from "@/components/GlitchText";
import { Sigil } from "@/components/Wordmark";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-5 text-center">
      <Sigil className="mb-8 h-16 w-16 animate-flicker text-blood" />
      <p className="font-mono text-[11px] tracking-brand text-blood">
        SIGNAL LOST
      </p>
      <h1 className="mt-4 font-display text-6xl font-bold text-bone md:text-8xl">
        <GlitchText text="404" scramble />
      </h1>
      <p className="mt-4 max-w-[36ch] font-mono text-xs leading-relaxed text-fog">
        This frequency has gone dark. There is nothing broadcasting here.
      </p>
      <Link
        href="/"
        className="mt-8 border border-smoke px-8 py-4 font-mono text-xs tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
      >
        RETURN TO SIGNAL ▸
      </Link>
    </div>
  );
}
