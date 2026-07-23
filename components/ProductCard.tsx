import Link from "next/link";
import { ProductTile } from "./ProductTile";
import { Price } from "./Price";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.handle}`}
      className="group relative block border border-smoke/40 bg-pitch/40 transition-colors duration-300 hover:border-accent"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ProductTile
          product={product}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* hover chromatic split veil */}
        <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-40"
          style={{
            background:
              "linear-gradient(90deg, rgba(168,85,247,0.4), transparent 30%, transparent 70%, rgba(34,211,238,0.4))",
          }}
        />
        {product.soldOut && (
          <div className="absolute right-2 top-2 border border-blood/70 bg-pitch/80 px-2 py-1 font-mono text-[10px] tracking-widest text-blood">
            SOLD OUT
          </div>
        )}
        {/* quick view hint */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-void/90 px-4 py-3 font-mono text-[10px] tracking-widest text-fog transition-transform duration-300 group-hover:translate-y-0">
          VIEW ▸
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 p-4">
        <div>
          <h3 className="font-mono text-xs font-semibold tracking-widest text-bone transition-colors group-hover:text-accent">
            {product.name}
          </h3>
          <p className="mt-1 font-mono text-[10px] tracking-wide text-fog">
            {product.tagline}
          </p>
        </div>
        <Price
          product={product}
          className="whitespace-nowrap font-mono text-xs text-bone"
        />
      </div>
    </Link>
  );
}
