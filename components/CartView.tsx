"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useCurrency, SHIPPING } from "@/lib/currency";
import { ProductTile } from "./ProductTile";
import { BuildPreview } from "./BuildPreview";
import { startCheckout, type CheckoutResult } from "@/lib/checkout";

export function CartView() {
  const { lines, subtotal, subtotalLabel, remove, setQty, clear, count } = useCart();
  const { currency, format } = useCurrency();
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState<CheckoutResult | null>(null);

  const rules = SHIPPING[currency];
  const shipping = subtotal >= rules.freeOver || subtotal === 0 ? 0 : rules.fee;
  const total = subtotal + shipping;

  async function handleCheckout() {
    setProcessing(true);
    const result = await startCheckout(lines, total);
    setProcessing(false);
    if (result.ok) {
      setOrder(result);
      clear();
    }
  }

  if (order) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <div className="mb-6 font-mono text-[11px] tracking-brand text-acid">
          TRANSMISSION RECEIVED
        </div>
        <h1 className="font-display text-4xl font-bold text-bone md:text-5xl">
          ORDER CONFIRMED
        </h1>
        <p className="mt-6 font-mono text-xs leading-relaxed text-fog">
          Your broadcast is scheduled. A confirmation will be sent to the void.
        </p>
        <div className="mx-auto mt-8 max-w-xs border border-smoke/40 bg-pitch p-6">
          <div className="flex justify-between font-mono text-[11px] tracking-widest">
            <span className="text-fog">ORDER</span>
            <span className="text-bone">{order.orderId}</span>
          </div>
          <div className="mt-3 flex justify-between font-mono text-[11px] tracking-widest">
            <span className="text-fog">TOTAL</span>
            <span className="text-bone">{format(order.total)}</span>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-[40ch] font-mono text-[10px] leading-relaxed text-fog/50">
          This is a demo checkout — no payment was taken and no order was placed.
          Wire in Stripe or Shopify to go live.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block border border-smoke px-8 py-4 font-mono text-xs tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
        >
          KEEP LISTENING ▸
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl py-24 text-center">
        <h1 className="font-display text-4xl font-bold text-bone md:text-6xl">
          DEAD AIR
        </h1>
        <p className="mt-6 font-mono text-xs text-fog">
          Your cart is transmitting nothing.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block bg-bone px-8 py-4 font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-accent"
        >
          ENTER SHOP ▸
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
      {/* Lines */}
      <div>
        <div className="mb-6 flex items-center justify-between border-b border-smoke/40 pb-4">
          <span className="font-mono text-[11px] tracking-widest text-fog">
            {count} ITEM{count === 1 ? "" : "S"}
          </span>
          <button
            onClick={clear}
            className="font-mono text-[10px] tracking-widest text-fog transition-colors hover:text-blood"
          >
            CLEAR ALL
          </button>
        </div>

        <ul className="space-y-6">
          {lines.map((l) => (
            <li key={l.id} className="flex gap-4 border-b border-smoke/20 pb-6">
              {l.kind === "custom" && l.custom ? (
                <div className="w-24 flex-shrink-0 overflow-hidden border border-smoke/40 bg-pitch">
                  <BuildPreview
                    garmentId={l.custom.garmentId}
                    colorway={l.custom.colorway}
                    artId={l.custom.artId}
                    artColor={l.custom.artColor}
                    x={l.custom.x}
                    y={l.custom.y}
                    scale={l.custom.scale}
                    rotation={l.custom.rotation}
                    className="w-full"
                  />
                </div>
              ) : (
                <Link
                  href={`/shop/${l.product!.handle}`}
                  className="relative h-28 w-24 flex-shrink-0 overflow-hidden border border-smoke/40"
                >
                  <ProductTile product={l.product!} className="h-full w-full" />
                </Link>
              )}
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {l.kind === "custom" ? (
                      <span className="font-mono text-xs tracking-widest text-bone">
                        {l.name}
                      </span>
                    ) : (
                      <Link
                        href={`/shop/${l.product!.handle}`}
                        className="font-mono text-xs tracking-widest text-bone transition-colors hover:text-accent"
                      >
                        {l.name}
                      </Link>
                    )}
                    <p className="mt-1 font-mono text-[10px] text-fog">
                      {l.kind === "custom" ? "CUSTOM BUILD · " : ""}SIZE {l.size}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-bone">
                    {format(l.lineTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-smoke/50">
                    <button
                      onClick={() => setQty(l.id, l.qty - 1)}
                      className="px-3 py-1 font-mono text-xs text-fog transition-colors hover:text-accent"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono text-[11px] text-bone">
                      {l.qty}
                    </span>
                    <button
                      onClick={() => setQty(l.id, l.qty + 1)}
                      className="px-3 py-1 font-mono text-xs text-fog transition-colors hover:text-accent"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(l.id)}
                    className="font-mono text-[10px] tracking-widest text-fog transition-colors hover:text-blood"
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-smoke/40 bg-pitch p-6">
          <h2 className="font-mono text-[11px] tracking-brand text-bone">
            SUMMARY
          </h2>
          <dl className="mt-6 space-y-3 font-mono text-[11px] tracking-widest">
            <div className="flex justify-between">
              <dt className="text-fog">SUBTOTAL</dt>
              <dd className="text-bone">{subtotalLabel}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-fog">SHIPPING</dt>
              <dd className="text-bone">
                {shipping === 0 ? "FREE" : format(shipping)}
              </dd>
            </div>
            {shipping > 0 && (
              <p className="font-mono text-[9px] leading-relaxed text-fog/50">
                FREE SHIPPING OVER {format(rules.freeOver)}
              </p>
            )}
            <div className="flex justify-between border-t border-smoke/30 pt-3 text-sm">
              <dt className="text-bone">TOTAL</dt>
              <dd className="text-accent">{format(total)}</dd>
            </div>
          </dl>

          <button
            onClick={handleCheckout}
            disabled={processing}
            className={`mt-6 w-full px-6 py-4 font-mono text-xs font-semibold tracking-widest transition-all ${
              processing
                ? "cursor-wait bg-smoke text-fog"
                : "bg-accent text-pitch hover:bg-acid"
            }`}
          >
            {processing ? "TRANSMITTING…" : "CHECKOUT ▸"}
          </button>
          <p className="mt-3 text-center font-mono text-[9px] leading-relaxed text-fog/50">
            DEMO CHECKOUT — NO PAYMENT IS TAKEN
          </p>
        </div>
      </aside>
    </div>
  );
}
