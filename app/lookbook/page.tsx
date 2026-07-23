import type { Metadata } from "next";
import Link from "next/link";
import { ProductTile } from "@/components/ProductTile";
import { GlitchText } from "@/components/GlitchText";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "DROP 00 / Ghost Frequency — the VYNMXVYPR editorial.",
};

// An asymmetric editorial grid. Spans are hand-tuned to feel composed rather
// than uniform; real photography drops into each ProductTile slot later.
const LAYOUT = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
];

export default function LookbookPage() {
  return (
    <div className="pt-32">
      <header className="mx-auto max-w-[1400px] px-5 pb-12 md:px-8">
        <p className="font-mono text-[11px] tracking-brand text-accent">
          EDITORIAL
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold leading-none text-bone md:text-8xl">
          <GlitchText text="LOOKBOOK" />
        </h1>
        <p className="mt-4 max-w-[46ch] font-mono text-xs leading-relaxed text-fog">
          DROP 00 / GHOST FREQUENCY. Shot on a channel that no longer exists.
        </p>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-8">
        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Link
              key={p.id}
              href={`/shop/${p.handle}`}
              className={`group relative overflow-hidden border border-smoke/40 ${LAYOUT[i % LAYOUT.length]}`}
            >
              <ProductTile
                product={p}
                large
                className="h-full w-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-void/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-bone">
                    {p.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-widest text-accent">
                    VIEW ▸
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <section className="border-t border-smoke/40 bg-pitch py-24 text-center">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold text-bone md:text-5xl">
            SHOP THE DROP
          </h2>
          <Link
            href="/shop"
            className="mt-8 inline-block bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-accent"
          >
            ENTER SHOP ▸
          </Link>
        </div>
      </section>
    </div>
  );
}
