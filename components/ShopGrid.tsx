"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "./ProductCard";
import { useBrand } from "@/lib/brand";
import {
  CATEGORIES,
  RANGES,
  byBrand,
  type Category,
  type Range,
} from "@/lib/products";

type CatFilter = Category | "all";
type RangeFilter = Range | "all";

function isCategory(v: string | null): v is Category {
  return !!v && CATEGORIES.some((c) => c.id === v);
}
function isRange(v: string | null): v is Range {
  return !!v && RANGES.some((r) => r.id === v);
}

export function ShopGrid() {
  const { config } = useBrand();
  // Read initial filters from the URL (?c=tops&r=rebel) on the client, so the
  // shop page itself can be statically prerendered.
  const params = useSearchParams();
  const [cat, setCat] = useState<CatFilter>(
    isCategory(params.get("c")) ? (params.get("c") as Category) : "all"
  );
  const [range, setRange] = useState<RangeFilter>(
    isRange(params.get("r")) ? (params.get("r") as Range) : "all"
  );

  const products = byBrand(config.id).filter(
    (p) =>
      (range === "all" || p.range === range) &&
      (cat === "all" || p.category === cat)
  );

  const rangeTabs: { id: RangeFilter; label: string }[] = [
    { id: "all", label: "ALL RANGES" },
    ...RANGES.map((r) => ({ id: r.id as RangeFilter, label: r.label })),
  ];
  const catTabs: { id: CatFilter; label: string }[] = [
    { id: "all", label: "ALL" },
    ...CATEGORIES.map((c) => ({ id: c.id as CatFilter, label: c.label.toUpperCase() })),
  ];

  return (
    <div>
      {/* Range tabs — the drop architecture (primary filter) */}
      <div className="mb-4 flex flex-wrap gap-2">
        {rangeTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setRange(tab.id)}
            className={`border px-4 py-2 font-mono text-[11px] tracking-widest transition-colors ${
              range === tab.id
                ? "border-accent bg-accent/10 text-accent"
                : "border-smoke/50 text-fog hover:border-bone hover:text-bone"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category tabs (secondary) */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-smoke/40 pb-4">
        {catTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCat(tab.id)}
            className={`border px-3 py-1.5 font-mono text-[10px] tracking-widest transition-colors ${
              cat === tab.id
                ? "border-bone/70 text-bone"
                : "border-smoke/40 text-fog/70 hover:border-bone hover:text-bone"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="mb-6 font-mono text-[10px] tracking-widest text-fog/50">
        {config.label} / {products.length} PRODUCT
        {products.length === 1 ? "" : "S"} ON FREQUENCY
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
