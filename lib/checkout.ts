import type { EnrichedLine } from "./cart";

/**
 * Checkout seam.
 *
 * WIRE POINT (per the handoff brief): this simulates a successful order so
 * the storefront is fully clickable without a payment backend. Gateway is
 * leaning Razorpay (custom site + manual/CSV order export to the printer) but
 * is formally UNDECIDED — when it lands, replace the body of `startCheckout`
 * with the Razorpay order/checkout call (or Stripe/Shopify equivalent); the
 * UI calling this function does not change. Order export for the daily
 * printer handoff hangs off the same seam.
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
