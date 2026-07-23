"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { ProductTile } from "./ProductTile";
import { BuildPreview } from "./BuildPreview";

export function CartDrawer() {
  const { isOpen, setOpen, lines, subtotalLabel, remove, setQty, count } = useCart();
  const { format } = useCurrency();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[10000] bg-void/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[10001] flex h-full w-full max-w-md flex-col border-l border-smoke/50 bg-pitch"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
          >
            <header className="flex items-center justify-between border-b border-smoke/50 px-5 py-4">
              <span className="font-mono text-xs tracking-brand text-bone">
                CART [{count}]
              </span>
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-xs tracking-widest text-fog transition-colors hover:text-accent"
              >
                CLOSE ✕
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <p className="font-mono text-xs tracking-widest text-fog">
                  DEAD AIR.
                </p>
                <p className="max-w-[22ch] font-mono text-[11px] leading-relaxed text-fog/60">
                  Your cart is transmitting nothing.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setOpen(false)}
                  className="mt-2 border border-smoke px-4 py-2 font-mono text-[11px] tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
                >
                  ENTER SHOP ▸
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <ul className="space-y-4">
                  {lines.map((l) => (
                    <li key={l.id} className="flex gap-3 border-b border-smoke/30 pb-4">
                      <div className="w-16 flex-shrink-0 overflow-hidden border border-smoke/40 bg-pitch">
                        {l.kind === "custom" && l.custom ? (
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
                        ) : (
                          l.product && (
                            <ProductTile product={l.product} className="h-20 w-full" />
                          )
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-mono text-[11px] tracking-widest text-bone">
                              {l.name}
                            </p>
                            <p className="font-mono text-[10px] text-fog">
                              {l.kind === "custom" ? "CUSTOM BUILD · " : ""}SIZE {l.size}
                            </p>
                          </div>
                          <button
                            onClick={() => remove(l.id)}
                            className="font-mono text-[10px] text-fog transition-colors hover:text-blood"
                            aria-label={`Remove ${l.name}`}
                          >
                            ✕
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-smoke/50">
                            <button
                              onClick={() => setQty(l.id, l.qty - 1)}
                              className="px-2 py-1 font-mono text-xs text-fog transition-colors hover:text-accent"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="w-6 text-center font-mono text-[11px] text-bone">
                              {l.qty}
                            </span>
                            <button
                              onClick={() => setQty(l.id, l.qty + 1)}
                              className="px-2 py-1 font-mono text-xs text-fog transition-colors hover:text-accent"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-[11px] text-bone">
                            {format(l.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lines.length > 0 && (
              <footer className="border-t border-smoke/50 px-5 py-4">
                <div className="mb-4 flex items-center justify-between font-mono text-xs tracking-widest">
                  <span className="text-fog">SUBTOTAL</span>
                  <span className="text-bone">{subtotalLabel}</span>
                </div>
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="block bg-accent px-4 py-3 text-center font-mono text-xs font-semibold tracking-widest text-pitch transition-colors hover:bg-acid"
                >
                  CHECKOUT ▸
                </Link>
                <p className="mt-2 text-center font-mono text-[9px] tracking-widest text-fog/50">
                  SHIPPING + TAX CALCULATED AT NEXT STEP
                </p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
