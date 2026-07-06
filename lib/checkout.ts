import type { EnrichedLine } from "./cart";

/**
 * Checkout seam.
 *
 * Right now this simulates a successful order so the storefront is fully
 * clickable without a payment backend. When you're ready to take real money,
 * replace the body of `startCheckout` with a Stripe Checkout Session call or a
 * Shopify cart handoff — the UI calling this function does not change.
 *
 * Example (Stripe, later):
 *   const res = await fetch("/api/checkout", { method: "POST", body: ... });
 *   const { url } = await res.json();
 *   window.location.href = url; // hosted Stripe Checkout
 */

export interface CheckoutResult {
  ok: boolean;
  orderId: string;
  total: number;
}

function orderId(): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `VX-${stamp}-${rand}`;
}

export async function startCheckout(
  lines: EnrichedLine[],
  subtotal: number
): Promise<CheckoutResult> {
  // Simulated network/settlement latency.
  await new Promise((r) => setTimeout(r, 1400));
  return {
    ok: lines.length > 0,
    orderId: orderId(),
    total: subtotal,
  };
}
