"use client";

import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { ProductTile } from "./ProductTile";
import { useBrand } from "@/lib/brand";
import { PRODUCTS, featured, type Product } from "@/lib/products";

/**
 * Brand-scoped homepage rails. Both re-scope live when the VYPR↔VYNM toggle
 * flips: the featured grid shows the active label's latest pieces, and the
 * trending rail is an infinite auto-scroll carousel of that label's three
 * rotating slots (pause on hover) — per the handoff brief.
 */

export function FeaturedRail() {
  const { config } = useBrand();
  const drops = featured(4, config.id);

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-brand text-accent">
            {config.label} / {config.epithet}
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold text-bone md:text-6xl">
            LATEST BROADCAST
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden font-mono text-[11px] tracking-widest text-fog transition-colors hover:text-accent md:block"
        >
          ALL {config.label} ▸
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {drops.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Link
        href="/shop"
        className="mt-8 block text-center font-mono text-[11px] tracking-widest text-fog md:hidden"
      >
        ALL {config.label} ▸
      </Link>
    </section>
  );
}

export function TrendingRail() {
  const { config } = useBrand();
  const slots = config.trending
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);
  if (slots.length === 0) return null;

  // Duplicate the set so the marquee loop is seamless.
  const loop = [...slots, ...slots, ...slots];

  return (
    <section className="border-y border-smoke/40 bg-pitch/60 py-10">
      <p className="mx-auto mb-6 max-w-[1400px] px-5 font-mono text-[11px] tracking-brand text-accent md:px-8">
        TRENDING ON {config.label}
      </p>
      <div className="group relative overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 pl-4 group-hover:[animation-play-state:paused]">
          {loop.map((p, i) => (
            <Link
              key={`${p.id}-${i}`}
              href={`/shop/${p.handle}`}
              className="w-56 flex-shrink-0 border border-smoke/40 bg-void transition-colors hover:border-accent"
            >
              <div className="pointer-events-none">
                <ProductCardLite product={p} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Slim tile for the rail (no nested <a> — the rail item itself is the link). */
function ProductCardLite({ product }: { product: Product }) {
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden">
        <ProductTile product={product} className="h-full w-full" />
      </div>
      <div className="p-3">
        <p className="font-mono text-[11px] font-semibold tracking-widest text-bone">
          {product.name}
        </p>
        <p className="mt-1 font-mono text-[9px] tracking-widest text-fog/60">
          {product.series} · {product.method.toUpperCase()}
        </p>
      </div>
    </div>
  );
}
