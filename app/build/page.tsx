import type { Metadata } from "next";
import { Builder } from "@/components/builder/Builder";

export const metadata: Metadata = {
  title: "Build",
  description:
    "Build your own VYNMXVYPR piece — pick a garment, drop curated preset art, and place it. A signal you assemble yourself.",
};

export default function BuildPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-8">
      <header className="mb-12">
        <p className="font-mono text-[11px] tracking-brand text-accent">THE STUDIO</p>
        <h1 className="mt-2 font-display text-5xl font-bold text-bone md:text-7xl">
          BUILD YOUR OWN
        </h1>
        <p className="mt-4 max-w-[52ch] font-mono text-xs leading-relaxed text-fog">
          Assemble a one-off from our range. Choose a garment, drop a piece of
          curated art, and move it until it&rsquo;s yours. No uploads — every glyph
          is drawn from the archive. What you build, we screen.
        </p>
      </header>

      <Builder />
    </div>
  );
}
