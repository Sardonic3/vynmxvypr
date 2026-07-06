import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";
import { CATEGORIES, type Category } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "The full VYNMXVYPR catalog — tops, outerwear, headwear, and accessories.",
};

function isCategory(v: string | undefined): v is Category {
  return !!v && CATEGORIES.some((c) => c.id === v);
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: { c?: string };
}) {
  const initial = isCategory(searchParams.c) ? searchParams.c : "all";

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-8">
      <header className="mb-12">
        <p className="font-mono text-[11px] tracking-brand text-ultra">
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

      <ShopGrid initial={initial} />
    </div>
  );
}
