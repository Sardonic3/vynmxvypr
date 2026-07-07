"use client";

import { useCurrency } from "@/lib/currency";
import type { Product } from "@/lib/products";

/**
 * Client leaf that renders a product's price in the visitor's currency, so
 * server components (cards, product pages) stay server-rendered while the
 * number itself follows region pricing.
 */
export function Price({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { productPrice } = useCurrency();
  return <span className={className}>{productPrice(product)}</span>;
}
