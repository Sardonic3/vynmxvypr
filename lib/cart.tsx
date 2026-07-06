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
import { PRODUCTS, formatPrice, type Product } from "./products";

export interface CartLine {
  id: string; // productId + size, unique per variant
  productId: string;
  size: string;
  qty: number;
}

interface CartState {
  lines: CartLine[];
}

type Action =
  | { type: "add"; productId: string; size: string; qty?: number }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; qty: number }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] };

const STORAGE_KEY = "vynmxvypr.cart.v1";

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

export interface EnrichedLine extends CartLine {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  lines: EnrichedLine[];
  count: number;
  subtotal: number;
  subtotalLabel: string;
  add: (productId: string, size: string, qty?: number) => void;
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
      .map((l) => {
        const product = PRODUCTS.find((p) => p.id === l.productId);
        if (!product) return null;
        return { ...l, product, lineTotal: product.price * l.qty };
      })
      .filter((l): l is EnrichedLine => l !== null);

    const subtotal = enriched.reduce((sum, l) => sum + l.lineTotal, 0);
    const count = enriched.reduce((sum, l) => sum + l.qty, 0);

    return {
      lines: enriched,
      count,
      subtotal,
      subtotalLabel: formatPrice(subtotal),
      add: (productId, size, qty) => {
        dispatch({ type: "add", productId, size, qty });
        setOpen(true);
      },
      remove: (id) => dispatch({ type: "remove", id }),
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      setOpen,
    };
  }, [state.lines, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
