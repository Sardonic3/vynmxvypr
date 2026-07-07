"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, type Product } from "./products";
import { getGarment, type GarmentShape } from "./garments";
import {
  useCurrency,
  productPriceMinor,
  garmentBaseMinor,
  printSurchargeMinor,
  formatMinor,
} from "./currency";

/**
 * A one-off custom build created in the `/build` studio. Everything here is
 * plain, serializable data (art is referenced by string `artId`, never JSX), so
 * a build round-trips cleanly through localStorage. The garment + art are
 * re-rendered from their registries at display time.
 */
export interface CustomBuild {
  garmentId: string;
  garmentName: string;
  shape: GarmentShape;
  colorway: string;
  artId: string | null;
  artName: string | null;
  artColor: string;
  /** placement within the print zone (0–1 fractions) + transform */
  x: number;
  y: number;
  scale: number;
  rotation: number;
  /** computed unit price in minor units (cents) */
  price: number;
}

export interface CartLine {
  id: string; // unique per variant (catalog: productId+size; custom: design signature)
  productId?: string; // present for catalog items
  custom?: CustomBuild; // present for studio builds
  size: string;
  qty: number;
}

interface CartState {
  lines: CartLine[];
}

type Action =
  | { type: "add"; productId: string; size: string; qty?: number }
  | { type: "addCustom"; build: CustomBuild; size: string; qty?: number }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; qty: number }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] };

const STORAGE_KEY = "vynmxvypr.cart.v1";

/** Stable signature so identical builds stack instead of piling up as dupes. */
function customSignature(b: CustomBuild, size: string): string {
  return [
    "custom",
    b.garmentId,
    b.colorway,
    b.artId ?? "none",
    b.artColor,
    b.x.toFixed(2),
    b.y.toFixed(2),
    b.scale.toFixed(2),
    Math.round(b.rotation),
    size,
  ].join(":");
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "add": {
      const id = `${action.productId}::${action.size}`;
      const existing = state.lines.find((l) => l.id === id);
      const qty = action.qty ?? 1;
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.id === id ? { ...l, qty: l.qty + qty } : l
          ),
        };
      }
      return {
        lines: [...state.lines, { id, productId: action.productId, size: action.size, qty }],
      };
    }
    case "addCustom": {
      const id = customSignature(action.build, action.size);
      const existing = state.lines.find((l) => l.id === id);
      const qty = action.qty ?? 1;
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.id === id ? { ...l, qty: l.qty + qty } : l
          ),
        };
      }
      return {
        lines: [
          ...state.lines,
          { id, custom: action.build, size: action.size, qty },
        ],
      };
    }
    case "remove":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "setQty":
      return {
        lines: state.lines
          .map((l) => (l.id === action.id ? { ...l, qty: Math.max(0, action.qty) } : l))
          .filter((l) => l.qty > 0),
      };
    case "clear":
      return { lines: [] };
    case "hydrate":
      return { lines: action.lines };
    default:
      return state;
  }
}

/**
 * A cart line resolved for display. Catalog lines carry `product`; studio
 * builds carry `custom`. Common fields (`name`, `unitPrice`, `lineTotal`) let
 * the cart UI render totals without caring which kind it is.
 */
export interface EnrichedLine {
  id: string;
  size: string;
  qty: number;
  kind: "catalog" | "custom";
  name: string;
  unitPrice: number;
  lineTotal: number;
  product?: Product;
  custom?: CustomBuild;
}

interface CartContextValue {
  lines: EnrichedLine[];
  count: number;
  subtotal: number;
  subtotalLabel: string;
  add: (productId: string, size: string, qty?: number) => void;
  addCustom: (build: CustomBuild, size: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { currency } = useCurrency();

  // Load from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) dispatch({ type: "hydrate", lines: parsed });
      }
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true);
  }, []);

  // Persist on change (after initial hydration).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
    } catch {
      /* storage may be unavailable */
    }
  }, [state.lines, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const enriched: EnrichedLine[] = state.lines
      .map((l): EnrichedLine | null => {
        if (l.custom) {
          const name = l.custom.artName
            ? `${l.custom.garmentName} × ${l.custom.artName}`
            : `${l.custom.garmentName} — BLANK`;
          // Reprice from the garment registry in the active currency; the
          // stored USD price is only a fallback for retired garments.
          const garment = getGarment(l.custom.garmentId);
          const unitPrice = garment
            ? garmentBaseMinor(garment, currency) +
              (l.custom.artId ? printSurchargeMinor(currency) : 0)
            : l.custom.price;
          return {
            id: l.id,
            size: l.size,
            qty: l.qty,
            kind: "custom",
            name,
            unitPrice,
            lineTotal: unitPrice * l.qty,
            custom: l.custom,
          };
        }
        const product = PRODUCTS.find((p) => p.id === l.productId);
        if (!product) return null;
        const unitPrice = productPriceMinor(product, currency);
        return {
          id: l.id,
          size: l.size,
          qty: l.qty,
          kind: "catalog",
          name: product.name,
          unitPrice,
          lineTotal: unitPrice * l.qty,
          product,
        };
      })
      .filter((l): l is EnrichedLine => l !== null);

    const subtotal = enriched.reduce((sum, l) => sum + l.lineTotal, 0);
    const count = enriched.reduce((sum, l) => sum + l.qty, 0);

    return {
      lines: enriched,
      count,
      subtotal,
      subtotalLabel: formatMinor(subtotal, currency),
      add: (productId, size, qty) => {
        dispatch({ type: "add", productId, size, qty });
        setOpen(true);
      },
      addCustom: (build, size, qty) => {
        dispatch({ type: "addCustom", build, size, qty });
        setOpen(true);
      },
      remove: (id) => dispatch({ type: "remove", id }),
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      setOpen,
    };
  }, [state.lines, isOpen, currency]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
