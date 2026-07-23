import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { ProductTile } from "@/components/ProductTile";
import { GlitchText } from "@/components/GlitchText";
import { Price } from "@/components/Price";
import { PRODUCTS, getProduct, byCategory } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.handle }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: `${product.tagline} — ${product.description.slice(0, 120)}`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = byCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-28 md:px-8">
      <Link
        href="/shop"
        className="mb-8 inline-block font-mono text-[11px] tracking-widest text-fog transition-colors hover:text-accent"
      >
        ◂ BACK TO SHOP
      </Link>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        {/* Gallery */}
        <div className="grid gap-4">
          <div className="aspect-[4/5] overflow-hidden border border-smoke/40">
            <ProductTile product={product} large className="h-full w-full" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="aspect-square overflow-hidden border border-smoke/40 opacity-70"
              >
                <ProductTile product={product} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="md:sticky md:top-28 md:self-start">
          <p className="font-mono text-[11px] tracking-brand text-accent">
            {product.drop}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-none text-bone md:text-6xl">
            <GlitchText text={product.name} />
          </h1>
          <p className="mt-3 font-mono text-sm text-fog">{product.tagline}</p>

          <div className="mt-6 flex items-center gap-4">
            <Price product={product} className="font-mono text-2xl text-bone" />
            <span className="font-mono text-[10px] tracking-widest text-fog/50">
              {product.category.toUpperCase()}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              product.brand.toUpperCase(),
              `RANGE ${product.range.toUpperCase()}`,
              `SERIES ${product.series}`,
              product.method.toUpperCase(),
            ].map((badge) => (
              <span
                key={badge}
                className="border border-smoke/50 px-2 py-1 font-mono text-[9px] tracking-widest text-fog"
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="mt-8 max-w-[46ch] font-mono text-xs leading-relaxed text-fog">
            {product.description}
          </p>

          <div className="mt-10">
            <AddToCart product={product} />
          </div>

          <ul className="mt-10 space-y-2 border-t border-smoke/30 pt-6 font-mono text-[10px] tracking-widest text-fog/60">
            <li>▸ HAND-SCREENED · LIMITED BROADCAST</li>
            <li>▸ SHIPS IN 3–5 DAYS · WORLDWIDE</li>
            <li>▸ NO RESTOCK ONCE THE FREQUENCY GOES DARK</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="mb-8 font-display text-2xl font-bold text-bone md:text-4xl">
            ON THE SAME FREQUENCY
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
