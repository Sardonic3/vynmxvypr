import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your VYNMXVYPR cart.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-8">
      <header className="mb-12">
        <p className="font-mono text-[11px] tracking-brand text-accent">
          CHECKOUT
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold text-bone md:text-7xl">
          CART
        </h1>
      </header>
      <CartView />
    </div>
  );
}
