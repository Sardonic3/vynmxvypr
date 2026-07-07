"use client";

/**
 * Region-based pricing.
 *
 * The storefront is fully static, so region detection happens client-side:
 * visitors whose device timezone/locale says India see market-tuned ₹ prices;
 * everyone else sees the USD list. The two price lists are independent on
 * purpose — Indian street pricing is set for that market, not FX-converted —
 * and neither audience is shown the other's numbers.
 *
 * All money math everywhere stays in MINOR UNITS of the active currency
 * (cents / paise). USD prices live on the products/garments themselves;
 * INR prices live in the tables below, keyed by id — edit them here.
 *
 * Testing/preview: append `?cur=inr` or `?cur=usd` to any URL to force a
 * currency for the browsing session (persisted in sessionStorage).
 */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "./products";
import type { Garment } from "./garments";
import { CUSTOM_PRINT_SURCHARGE } from "./garments";

export type Currency = "USD" | "INR";

// ---- INR price lists (paise). Market-tuned, not FX conversions. ----

const PRODUCT_INR: Record<string, number> = {
  // DROP 02 / QUIET SIGNALS
  "vx-101": 179900, // DEAD AIR TEE — ₹1,799
  "vx-102": 169900, // VOID. TEE — ₹1,699
  "vx-103": 179900, // GHOST TEE — ₹1,799
  "vx-104": 169900, // STATIC TEE — ₹1,699
  "vx-105": 189900, // 00:00 TEE — ₹1,899
  "vx-106": 174900, // UNSEEN TEE — ₹1,749
  // DROP 00/01 archive
  "vx-001": 159900, // NULL SIGNAL TEE — ₹1,599
  "vx-002": 349900, // STATIC HOOD — ₹3,499
  "vx-003": 199900, // REVENANT LONGSLEEVE — ₹1,999
  "vx-004": 799900, // DEAD CHANNEL SHELL — ₹7,999
  "vx-005": 549900, // INTERFERENCE VEST — ₹5,499
  "vx-006": 129900, // WRAITH BALACLAVA — ₹1,299
  "vx-007": 119900, // LOST FREQUENCY CAP — ₹1,199
  "vx-008": 99900, // PHANTOM BEANIE — ₹999
  "vx-009": 229900, // CARRIER CROSSBODY — ₹2,299
  "vx-010": 59900, // HEX PATCH SET — ₹599
  "vx-011": 99900, // DEADZONE PHONE CASE — ₹999
  "vx-012": 179900, // SEVERANCE SCARF — ₹1,799
};

const GARMENT_INR: Record<string, number> = {
  "blank-tee": 129900, // ₹1,299
  "blank-longsleeve": 169900, // ₹1,699
  "blank-hoodie": 319900, // ₹3,199
  "blank-shell": 749900, // ₹7,499
  "blank-vest": 499900, // ₹4,999
  "blank-cap": 109900, // ₹1,099
  "blank-beanie": 94900, // ₹949
  "blank-tank": 114900, // ₹1,149
  "blank-bucket": 124900, // ₹1,249
  "blank-tote": 79900, // ₹799
};

/** Custom-print surcharge in the studio, per currency. */
const PRINT_SURCHARGE: Record<Currency, number> = {
  USD: CUSTOM_PRINT_SURCHARGE, // $10
  INR: 24900, // ₹249
};

/** Cart shipping rules per currency (minor units). */
export const SHIPPING: Record<Currency, { freeOver: number; fee: number }> = {
  USD: { freeOver: 15000, fee: 1200 }, // free over $150, else $12
  INR: { freeOver: 299900, fee: 14900 }, // free over ₹2,999, else ₹149
};

/** Safety net for an id missing from the INR tables: ~₹/$ then a ₹_99 point. */
function fallbackINR(usdMinor: number): number {
  const rupees = Math.max(99, Math.ceil((usdMinor * 0.88) / 100) * 100 - 1);
  return rupees * 100;
}

export function productPriceMinor(product: Product, currency: Currency): number {
  if (currency === "USD") return product.price;
  return PRODUCT_INR[product.id] ?? fallbackINR(product.price);
}

export function garmentBaseMinor(garment: Garment, currency: Currency): number {
  if (currency === "USD") return garment.basePrice;
  return GARMENT_INR[garment.id] ?? fallbackINR(garment.basePrice);
}

export function printSurchargeMinor(currency: Currency): number {
  return PRINT_SURCHARGE[currency];
}

export function formatMinor(minor: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(minor / 100);
}

// ---- Detection + context ----

const OVERRIDE_KEY = "vynmxvypr.cur";

function detectCurrency(): Currency {
  try {
    // 1. Explicit override (?cur=inr|usd), persisted for the session.
    const q = new URLSearchParams(window.location.search).get("cur");
    if (q === "inr" || q === "usd") {
      sessionStorage.setItem(OVERRIDE_KEY, q);
      return q === "inr" ? "INR" : "USD";
    }
    const saved = sessionStorage.getItem(OVERRIDE_KEY);
    if (saved === "inr") return "INR";
    if (saved === "usd") return "USD";

    // 2. Device signals: India timezone or an Indian locale.
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
    const langs = navigator.languages ?? [navigator.language];
    if (langs.some((l) => /-IN$/i.test(l ?? ""))) return "INR";
  } catch {
    /* SSR / privacy modes — fall through to USD */
  }
  return "USD";
}

interface CurrencyContextValue {
  currency: Currency;
  /** format an amount already in the active currency's minor units */
  format: (minor: number) => string;
  /** a product's unit price in the active currency, formatted */
  productPrice: (product: Product) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  // Render USD on the server/first paint, then settle after detection so the
  // static HTML never leaks region pricing to the wrong audience.
  const [currency, setCurrency] = useState<Currency>("USD");

  useEffect(() => {
    setCurrency(detectCurrency());
  }, []);

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      format: (minor) => formatMinor(minor, currency),
      productPrice: (product) =>
        formatMinor(productPriceMinor(product, currency), currency),
    }),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
