"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const single = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? product.sizes[0] : null);
  const [pulse, setPulse] = useState(false);

  const disabled = product.soldOut;

  function handleAdd() {
    if (disabled) return;
    if (!size) return;
    add(product.id, size);
    setPulse(true);
    setTimeout(() => setPulse(false), 600);
  }

  return (
    <div>
      {!single && (
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-widest text-fog">
              SIZE
            </span>
            {!size && (
              <span className="font-mono text-[10px] tracking-widest text-accent">
                SELECT ↓
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`min-w-[3rem] border px-3 py-2 font-mono text-[11px] tracking-widest transition-colors ${
                  size === s
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-smoke/50 text-bone hover:border-bone"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAdd}
        disabled={disabled}
        className={`w-full px-6 py-4 font-mono text-xs font-semibold tracking-widest transition-all ${
          disabled
            ? "cursor-not-allowed border border-smoke/50 text-fog/40"
            : pulse
              ? "bg-acid text-pitch"
              : "bg-bone text-pitch hover:bg-accent"
        }`}
      >
        {disabled
          ? "SIGNAL LOST — SOLD OUT"
          : pulse
            ? "ADDED ✓"
            : size
              ? "ADD TO CART ▸"
              : "SELECT A SIZE"}
      </button>
    </div>
  );
}
