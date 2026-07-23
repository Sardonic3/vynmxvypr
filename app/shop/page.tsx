import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description: "The full VYNMXVYPR catalog — tops, outerwear, headwear, and accessories.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-8">
      <header className="mb-12">
        <p className="font-mono text-[11px] tracking-brand text-accent">
          THE ARCHIVE
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold text-bone md:text-7xl">
          SHOP ALL
        </h1>
        <p className="mt-4 max-w-[46ch] font-mono text-xs leading-relaxed text-fog">
          Every piece is a limited broadcast. Once a frequency goes dark, it does
          not return.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="font-mono text-[10px] tracking-widest text-fog/50">
            TUNING…
          </p>
        }
      >
        <ShopGrid />
      </Suspense>
    </div>
  );
}
