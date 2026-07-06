"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { CATEGORIES, byCategory, type Category } from "@/lib/products";

type Filter = Category | "all";

export function ShopGrid({ initial = "all" }: { initial?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const products = byCategory(filter);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "ALL" },
    ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.label.toUpperCase() })),
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 border-b border-smoke/40 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`border px-4 py-2 font-mono text-[11px] tracking-widest transition-colors ${
              filter === tab.id
                ? "border-ultra bg-ultra/10 text-ultra"
                : "border-smoke/50 text-fog hover:border-bone hover:text-bone"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="mb-6 font-mono text-[10px] tracking-widest text-fog/50">
        {products.length} PRODUCT{products.length === 1 ? "" : "S"} ON FREQUENCY
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
